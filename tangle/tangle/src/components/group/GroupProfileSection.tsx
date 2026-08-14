"use client";

import { MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface GroupProfileSectionProps {
  name: string;
  description: string;
  imageUrl?: string;
  isAdmin: boolean;
  onPublish: () => void;
  onCreateEvent: () => void;
  onEditOrDelete: () => void;
}

export function GroupProfileSection({
  name,
  description,
  imageUrl,
  isAdmin,
  onPublish,
  onCreateEvent,
  onEditOrDelete,
}: GroupProfileSectionProps) {
  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center">
      <Avatar src={imageUrl} fallback={name} size={96} />
      <h1 className="text-[22px] font-bold text-[var(--text)]">{name}</h1>
      {description && (
        <p className="max-w-sm text-[14px] text-[var(--text-muted)]">{description}</p>
      )}

      <div className="mt-2 flex items-center gap-2">
        <Button size="sm" onClick={onPublish}>
          Publicar
        </Button>
        {isAdmin && (
          <>
            <Button size="sm" variant="secondary" onClick={onCreateEvent}>
              Crear evento
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Más opciones"
              onClick={onEditOrDelete}
            >
              <MoreHorizontal size={20} strokeWidth={1.75} />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
