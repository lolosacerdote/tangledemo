"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useActiveGroupStore } from "@/lib/stores/activeGroupStore";
import { useToastStore, COPY } from "@/lib/stores/toastStore";
import type { User, Group } from "@/types/db";

export default function ProfilePage() {
  const router = useRouter();
  const push = useToastStore((s) => s.push);
  const setActiveGroupId = useActiveGroupStore((s) => s.setGroupId);

  const [profile, setProfile] = useState<User | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const [username, setUsername] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function fetchProfile() {
      try {
        const supabase = createClient();
        const { data: userRes } = await supabase.auth.getUser();
        if (!userRes.user) {
          router.replace("/sign-in");
          return;
        }

        const { data: userProfile } = await supabase
          .from("users")
          .select("*")
          .eq("id", userRes.user.id)
          .single();

        const { data: memberRows } = await supabase
          .from("members")
          .select("groups(*)")
          .eq("user_id", userRes.user.id);

        if (!mounted) return;

        setProfile(userProfile as User);
        setUsername((userProfile as User)?.username ?? "");
        setGroups((memberRows ?? []).map((r) => r.groups as unknown as Group).filter(Boolean));
      } catch {
        // sin conexión a Supabase configurada
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProfile();
    return () => {
      mounted = false;
    };
  }, [router]);

  async function handleSaveUsername() {
    if (!profile) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("users")
        .update({ username: username.trim() })
        .eq("id", profile.id);
      if (error) throw error;
      push(COPY.success);
      setEditing(false);
    } catch {
      push(COPY.error, "error");
    } finally {
      setSaving(false);
    }
  }

  function handleOpenGroup(id: string) {
    setActiveGroupId(id);
    router.push(`/groups/${id}`);
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-md px-4 py-6">
        <div className="h-40 animate-pulse rounded-[var(--radius-lg)] bg-[var(--divider)]" />
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="mx-auto max-w-md px-4 py-10 text-center text-[var(--text-muted)]">
        No se pudo cargar el perfil.
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6 pb-24">
      <div className="flex flex-col items-center gap-2 py-4">
        <Avatar src={profile.avatar_url} fallback={profile.full_name} size={96} />
        <h1 className="text-[22px] font-bold text-[var(--text)]">{profile.full_name}</h1>

        {editing ? (
          <div className="flex w-full max-w-xs items-center gap-2">
            <Input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@username"
            />
            <Button size="sm" onClick={handleSaveUsername} disabled={saving}>
              {saving ? "..." : "Guardar"}
            </Button>
          </div>
        ) : (
          <button
            className="text-[14px] text-[var(--text-muted)] hover:text-[var(--primary)]"
            onClick={() => setEditing(true)}
          >
            @{profile.username ?? "elegir username"}
          </button>
        )}
      </div>

      <h2 className="mb-2 mt-6 text-[16px] font-semibold text-[var(--text)]">Tus grupos</h2>
      <div className="flex flex-col gap-2">
        {groups.map((g) => (
          <Card
            key={g.id}
            className="flex cursor-pointer items-center gap-3 py-3"
            onClick={() => handleOpenGroup(g.id)}
          >
            <Avatar src={g.image_url} fallback={g.name} size={36} />
            <span className="text-[15px] font-medium text-[var(--text)]">{g.name}</span>
          </Card>
        ))}
      </div>
    </main>
  );
}
