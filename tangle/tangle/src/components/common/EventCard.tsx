import Link from "next/link";
import { Card } from "@/components/ui/card";
import { formatEventDayMonth, formatTime } from "@/lib/utils/format";

export interface EventCardProps {
  id: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  groupId: string;
}

export function EventCard({ id, title, date, time, location, groupId }: EventCardProps) {
  const { day, month } = formatEventDayMonth(date);

  return (
    <Card className="flex items-center gap-4">
      <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[var(--radius-md)] bg-[var(--primary)] text-[var(--primary-contrast)]">
        <span className="text-[18px] font-bold leading-none">{day}</span>
        <span className="text-[11px] font-medium leading-none">{month}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[16px] font-medium text-[var(--text)]">{title}</span>
        <span className="truncate text-[14px] text-[var(--text-muted)]">
          {[formatTime(time), location].filter(Boolean).join(" · ")}
        </span>
      </div>

      <Link
        href={`/groups/${groupId}?tab=eventos&event=${id}`}
        className="shrink-0 rounded-[var(--radius-sm)] px-3 py-1.5 text-[14px] font-medium text-[var(--primary)] hover:bg-[var(--divider)]"
      >
        Ver
      </Link>
    </Card>
  );
}
