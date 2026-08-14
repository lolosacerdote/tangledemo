import { EventCard, type EventCardProps } from "@/components/common/EventCard";
import { COPY } from "@/lib/stores/toastStore";

export function EventList({ events }: { events: EventCardProps[] }) {
  if (events.length === 0) {
    return (
      <p className="py-8 text-center text-[14px] text-[var(--text-muted)]">
        {COPY.emptyEvents}
      </p>
    );
  }

  const sorted = [...events].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return (a.time ?? "").localeCompare(b.time ?? "");
  });

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((event) => (
        <EventCard key={event.id} {...event} />
      ))}
    </div>
  );
}
