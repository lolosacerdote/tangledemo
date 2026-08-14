"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useActiveGroupStore } from "@/lib/stores/activeGroupStore";
import { useToastStore, COPY } from "@/lib/stores/toastStore";
import { validateEventTitle, validateEventDate } from "@/lib/utils/validators";
import type { Group } from "@/types/db";

export default function CreateEventPage() {
  const router = useRouter();
  const push = useToastStore((s) => s.push);
  const activeGroupId = useActiveGroupStore((s) => s.groupId);

  const [groups, setGroups] = useState<Group[]>([]);
  const [groupId, setGroupId] = useState<string | null>(activeGroupId);
  const [locked, setLocked] = useState(Boolean(activeGroupId));

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{ title?: string; date?: string; group?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchGroups() {
      try {
        const supabase = createClient();
        const { data: userRes } = await supabase.auth.getUser();
        if (!userRes.user) return;
        const { data } = await supabase
          .from("members")
          .select("groups(*)")
          .eq("user_id", userRes.user.id);
        const fetched = (data ?? []).map((r) => r.groups as unknown as Group).filter(Boolean);
        setGroups(fetched);
      } catch {
        // sin conexión configurada
      }
    }
    fetchGroups();
  }, []);

  async function handleSubmit() {
    const titleError = validateEventTitle(title);
    const dateError = date ? validateEventDate(date) : "La fecha es obligatoria.";
    const groupError = groupId ? null : "Elegí un grupo.";

    if (titleError || dateError || groupError) {
      setErrors({ title: titleError ?? undefined, date: dateError ?? undefined, group: groupError ?? undefined });
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data: userRes } = await supabase.auth.getUser();
      if (!userRes.user) {
        router.replace("/sign-in");
        return;
      }

      const { data: event, error } = await supabase
        .from("events")
        .insert({
          group_id: groupId,
          title: title.trim(),
          description: description.trim(),
          date,
          time: time || null,
          location: location || null,
          created_by: userRes.user.id,
        })
        .select()
        .single();

      if (error) throw error;

      push(COPY.success);
      router.push(`/groups/${event.group_id}?tab=eventos`);
    } catch {
      push(COPY.error, "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6 pb-24">
      <h1 className="mb-4 text-[22px] font-semibold text-[var(--text)]">Crear evento</h1>
      <Card className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="event-group">
            Grupo
          </label>
          {locked && groupId ? (
            <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--divider)] px-3 py-2">
              <span className="text-[16px] text-[var(--text)]">
                {groups.find((g) => g.id === groupId)?.name ?? "Grupo activo"}
              </span>
              <button
                type="button"
                className="text-[14px] font-medium text-[var(--primary)]"
                onClick={() => setLocked(false)}
              >
                Cambiar
              </button>
            </div>
          ) : (
            <select
              id="event-group"
              value={groupId ?? ""}
              onChange={(e) => setGroupId(e.target.value)}
              className="h-11 rounded-[var(--radius-sm)] border border-[var(--divider)] bg-[var(--surface)] px-3 text-[16px] text-[var(--text)]"
            >
              <option value="" disabled>
                Elegí un grupo
              </option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          )}
          {errors.group && <span className="text-[13px] text-[var(--error)]">{errors.group}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="event-title">
            Título
          </label>
          <Input id="event-title" value={title} onChange={(e) => setTitle(e.target.value)} />
          {errors.title && <span className="text-[13px] text-[var(--error)]">{errors.title}</span>}
        </div>

        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="event-date">
              Fecha
            </label>
            <Input id="event-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="event-time">
              Hora (opcional)
            </label>
            <Input id="event-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
        </div>
        {errors.date && <span className="text-[13px] text-[var(--error)]">{errors.date}</span>}

        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="event-location">
            Ubicación
          </label>
          <Input id="event-location" value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="event-desc">
            Descripción
          </label>
          <Textarea id="event-desc" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <Button variant="primary" onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Guardando..." : "Guardar"}
        </Button>
      </Card>
    </main>
  );
}
