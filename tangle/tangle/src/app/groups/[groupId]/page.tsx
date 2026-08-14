"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { GroupProfileSection } from "@/components/group/GroupProfileSection";
import { GroupFeed } from "@/components/group/GroupFeed";
import { EventList } from "@/components/group/EventList";
import { MemberList, type MemberListItem } from "@/components/group/MemberList";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useActiveGroupStore } from "@/lib/stores/activeGroupStore";
import { useToastStore, COPY } from "@/lib/stores/toastStore";
import { validatePostContent } from "@/lib/utils/validators";
import type { Group, PostWithAuthor, Event as TangleEvent } from "@/types/db";
import type { PostCardProps } from "@/components/common/PostCard";
import type { EventCardProps } from "@/components/common/EventCard";

const PAGE_SIZE = 20;

export default function GroupPage() {
  const params = useParams<{ groupId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const setActiveGroupId = useActiveGroupStore((s) => s.setGroupId);
  const push = useToastStore((s) => s.push);

  const [group, setGroup] = useState<Group | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [posts, setPosts] = useState<PostCardProps[]>([]);
  const [events, setEvents] = useState<EventCardProps[]>([]);
  const [members, setMembers] = useState<MemberListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [postDialogOpen, setPostDialogOpen] = useState(false);
  const [postContent, setPostContent] = useState("");
  const [postError, setPostError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  const tab = searchParams.get("tab") ?? "feed";

  useEffect(() => {
    setActiveGroupId(params.groupId);
  }, [params.groupId, setActiveGroupId]);

  useEffect(() => {
    let mounted = true;

    async function fetchAll() {
      try {
        const supabase = createClient();
        const { data: userRes } = await supabase.auth.getUser();
        if (!userRes.user) {
          router.replace("/sign-in");
          return;
        }

        const { data: groupData, error: groupError } = await supabase
          .from("groups")
          .select("*")
          .eq("id", params.groupId)
          .single();
        if (groupError) throw groupError;

        const { data: memberRows } = await supabase
          .from("members")
          .select("user_id, role, users(id, full_name, avatar_url)")
          .eq("group_id", params.groupId);

        const { data: postRows } = await supabase
          .from("posts")
          .select("*, users!posts_author_id_fkey(id, full_name, avatar_url)")
          .eq("group_id", params.groupId)
          .order("created_at", { ascending: false })
          .range(0, PAGE_SIZE - 1);

        const today = new Date().toISOString().slice(0, 10);
        const { data: eventRows } = await supabase
          .from("events")
          .select("*")
          .eq("group_id", params.groupId)
          .gte("date", today)
          .order("date", { ascending: true })
          .order("time", { ascending: true, nullsFirst: false });

        if (!mounted) return;

        setGroup(groupData as Group);

        const currentMember = (memberRows ?? []).find((m) => m.user_id === userRes.user!.id);
        setIsAdmin(currentMember?.role === "admin");

        setMembers(
          (memberRows ?? []).map((m) => ({
            user_id: m.user_id,
            role: m.role as "admin" | "member",
            full_name: (m.users as unknown as { full_name: string })?.full_name ?? "",
            avatar_url: (m.users as unknown as { avatar_url?: string })?.avatar_url,
          }))
        );

        setPosts(
          ((postRows ?? []) as unknown as PostWithAuthor[]).map((p) => ({
            id: p.id,
            content: p.content,
            imageUrl: p.image_url,
            author: {
              id: p.users.id,
              name: p.users.full_name,
              avatar: p.users.avatar_url,
            },
            createdAt: p.created_at,
            groupId: p.group_id,
          }))
        );

        setEvents(
          ((eventRows ?? []) as TangleEvent[]).map((e) => ({
            id: e.id,
            title: e.title,
            date: e.date,
            time: e.time,
            location: e.location,
            groupId: e.group_id,
          }))
        );
      } catch {
        // sin conexión a Supabase configurada
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchAll();
    return () => {
      mounted = false;
    };
  }, [params.groupId, router]);

  const loadMorePosts = useCallback(
    async (from: number, to: number): Promise<PostCardProps[]> => {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("posts")
          .select("*, users!posts_author_id_fkey(id, full_name, avatar_url)")
          .eq("group_id", params.groupId)
          .order("created_at", { ascending: false })
          .range(from, to);

        return ((data ?? []) as unknown as PostWithAuthor[]).map((p) => ({
          id: p.id,
          content: p.content,
          imageUrl: p.image_url,
          author: { id: p.users.id, name: p.users.full_name, avatar: p.users.avatar_url },
          createdAt: p.created_at,
          groupId: p.group_id,
        }));
      } catch {
        return [];
      }
    },
    [params.groupId]
  );

  function setTab(next: string) {
    router.push(`/groups/${params.groupId}?tab=${next}`);
  }

  async function handlePublish() {
    const error = validatePostContent(postContent);
    if (error) {
      setPostError(error);
      return;
    }
    setPublishing(true);
    try {
      const supabase = createClient();
      const { data: userRes } = await supabase.auth.getUser();
      if (!userRes.user) return;

      const { data: newPost, error: insertError } = await supabase
        .from("posts")
        .insert({
          group_id: params.groupId,
          author_id: userRes.user.id,
          content: postContent.trim(),
        })
        .select("*, users!posts_author_id_fkey(id, full_name, avatar_url)")
        .single();

      if (insertError) throw insertError;

      const p = newPost as unknown as PostWithAuthor;
      setPosts((prev) => [
        {
          id: p.id,
          content: p.content,
          imageUrl: p.image_url,
          author: { id: p.users.id, name: p.users.full_name, avatar: p.users.avatar_url },
          createdAt: p.created_at,
          groupId: p.group_id,
        },
        ...prev,
      ]);

      push(COPY.success);
      setPostContent("");
      setPostDialogOpen(false);
    } catch {
      push(COPY.error, "error");
    } finally {
      setPublishing(false);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-6">
        <div className="h-40 animate-pulse rounded-[var(--radius-lg)] bg-[var(--divider)]" />
      </main>
    );
  }

  if (!group) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10 text-center text-[var(--text-muted)]">
        No se encontró el grupo.
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 pb-24">
      <GroupProfileSection
        name={group.name}
        description={group.description}
        imageUrl={group.image_url}
        isAdmin={isAdmin}
        onPublish={() => setPostDialogOpen(true)}
        onCreateEvent={() => router.push("/create/event")}
        onEditOrDelete={() => push(COPY.confirmDelete, "error")}
      />

      <Tabs value={tab} onValueChange={setTab} className="flex flex-col items-center">
        <TabsList>
          <TabsTrigger value="feed">Feed</TabsTrigger>
          <TabsTrigger value="eventos">Eventos</TabsTrigger>
          <TabsTrigger value="miembros">Miembros</TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="w-full">
          <GroupFeed
            groupId={params.groupId}
            initialPosts={posts}
            loadMore={loadMorePosts}
            onPublish={() => setPostDialogOpen(true)}
          />
        </TabsContent>

        <TabsContent value="eventos" className="w-full">
          <EventList events={events} />
        </TabsContent>

        <TabsContent value="miembros" className="w-full">
          <MemberList members={members} />
        </TabsContent>
      </Tabs>

      <Dialog open={postDialogOpen} onOpenChange={setPostDialogOpen}>
        <DialogContent>
          <DialogTitle>Publicar</DialogTitle>
          <div className="mt-4 flex flex-col gap-3">
            <Textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="¿Qué querés compartir?"
              maxLength={1000}
            />
            {postError && <span className="text-[13px] text-[var(--error)]">{postError}</span>}
            <Button variant="primary" onClick={handlePublish} disabled={publishing}>
              {publishing ? "Publicando..." : "Publicar"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
