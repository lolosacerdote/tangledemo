"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useActiveGroupStore } from "@/lib/stores/activeGroupStore";
import { useToastStore, COPY } from "@/lib/stores/toastStore";
import {
  validateGroupName,
  validateGroupDescription,
  validateImageFile,
} from "@/lib/utils/validators";

export default function CreateGroupPage() {
  const router = useRouter();
  const setGroupId = useActiveGroupStore((s) => s.setGroupId);
  const push = useToastStore((s) => s.push);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; description?: string; image?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const error = validateImageFile(file);
    if (error) {
      setErrors((prev) => ({ ...prev, image: error }));
      return;
    }
    setErrors((prev) => ({ ...prev, image: undefined }));
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit() {
    const nameError = validateGroupName(name);
    const descError = validateGroupDescription(description);

    if (nameError || descError) {
      setErrors({ name: nameError ?? undefined, description: descError ?? undefined });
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

      let imageUrl: string | undefined;
      if (image) {
        const path = `${userRes.user.id}/${Date.now()}-${image.name}`;
        const { error: uploadError } = await supabase.storage
          .from("groups")
          .upload(path, image);
        if (uploadError) throw uploadError;
        const { data: publicUrl } = supabase.storage.from("groups").getPublicUrl(path);
        imageUrl = publicUrl.publicUrl;
      }

      const { data: group, error } = await supabase
        .from("groups")
        .insert({
          name: name.trim(),
          description: description.trim(),
          image_url: imageUrl,
          creator_id: userRes.user.id,
        })
        .select()
        .single();

      if (error) throw error;

      await supabase.from("members").insert({
        user_id: userRes.user.id,
        group_id: group.id,
        role: "admin",
      });

      push(COPY.success);
      setGroupId(group.id);
      router.push(`/groups/${group.id}`);
    } catch {
      push(COPY.error, "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6 pb-24">
      <h1 className="mb-4 text-[22px] font-semibold text-[var(--text)]">Crear grupo</h1>
      <Card className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="group-name">
            Nombre
          </label>
          <Input
            id="group-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="La Banda"
          />
          {errors.name && <span className="text-[13px] text-[var(--error)]">{errors.name}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="group-desc">
            Descripción
          </label>
          <Textarea
            id="group-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="El grupito de siempre"
          />
          {errors.description && (
            <span className="text-[13px] text-[var(--error)]">{errors.description}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[14px] font-medium text-[var(--text)]" htmlFor="group-image">
            Imagen (opcional)
          </label>
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt=""
              className="h-32 w-32 self-center rounded-full object-cover"
            />
          )}
          <input
            id="group-image"
            type="file"
            accept="image/png,image/jpeg"
            onChange={handleImageChange}
            className="text-[14px] text-[var(--text-muted)]"
          />
          {errors.image && <span className="text-[13px] text-[var(--error)]">{errors.image}</span>}
        </div>

        <Button variant="primary" onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Creando..." : "Crear grupo"}
        </Button>
      </Card>
    </main>
  );
}
