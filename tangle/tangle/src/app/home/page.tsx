"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GroupCard } from "@/components/group/GroupCard";
import { FloatingCreateButton } from "@/components/common/FloatingCreateButton";
import { createClient } from "@/lib/supabase/client";
import { useActiveGroupStore } from "@/lib/stores/activeGroupStore";
import { COPY } from "@/lib/stores/toastStore";
import type { Group } from "@/types/db";

export default function HomePage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const setGroupId = useActiveGroupStore((s) => s.setGroupId);

  useEffect(() => {
    let mounted = true;

    async function fetchGroups() {
      try {
        const supabase = createClient();
        const { data: userRes } = await supabase.auth.getUser();
        if (!userRes.user) {
          router.replace("/sign-in");
          return;
        }

        const { data, error } = await supabase
          .from("members")
          .select("groups(*)")
          .eq("user_id", userRes.user.id);

        if (error) throw error;

        const fetchedGroups = (data ?? [])
          .map((row) => row.groups as unknown as Group)
          .filter(Boolean);

        if (mounted) {
          setGroups(fetchedGroups);
          if (fetchedGroups.length === 0) {
            router.replace("/create/group");
          }
        }
      } catch {
        // Sin conexión a Supabase configurada; mostramos estado vacío.
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchGroups();
    return () => {
      mounted = false;
    };
  }, [router]);

  function handleOpenGroup(id: string) {
    setGroupId(id);
    router.push(`/groups/${id}`);
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-6">
        <div className="flex flex-col gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-[var(--radius-lg)] bg-[var(--divider)]"
            />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 pb-24">
      <h1 className="mb-4 text-[26px] font-bold text-[var(--text)]">Tus grupos</h1>

      {groups.length === 0 ? (
        <p className="py-10 text-center text-[16px] text-[var(--text-muted)]">
          {COPY.emptyHome}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {groups.map((g) => (
            <GroupCard
              key={g.id}
              id={g.id}
              name={g.name}
              imageUrl={g.image_url}
              lastActivity={g.created_at}
              onClick={handleOpenGroup}
            />
          ))}
        </div>
      )}

      <FloatingCreateButton />
    </main>
  );
}
