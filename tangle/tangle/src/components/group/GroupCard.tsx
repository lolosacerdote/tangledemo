"use client";

import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { formatRelativeDate } from "@/lib/utils/format";

export interface GroupCardProps {
  id: string;
  name: string;
  imageUrl?: string;
  lastActivity?: string;
  onClick: (id: string) => void;
}

export function GroupCard({ id, name, imageUrl, lastActivity, onClick }: GroupCardProps) {
  return (
    <Card
      onClick={() => onClick(id)}
      className="flex cursor-pointer items-center gap-3 transition-transform duration-[120ms] hover:scale-[1.02] active:scale-[0.98]"
    >
      <Avatar src={imageUrl} fallback={name} size={48} />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[16px] font-medium text-[var(--text)]">{name}</span>
        {lastActivity && (
          <span className="truncate text-[14px] text-[var(--text-muted)]">
            {formatRelativeDate(lastActivity)}
          </span>
        )}
      </div>
      <ChevronRight size={20} strokeWidth={1.75} className="shrink-0 text-[var(--text-muted)]" />
    </Card>
  );
}
