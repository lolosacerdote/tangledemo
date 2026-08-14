import { Avatar } from "@/components/ui/avatar";

export interface MemberListItem {
  user_id: string;
  full_name: string;
  avatar_url?: string;
  role: "admin" | "member";
}

export function MemberList({ members }: { members: MemberListItem[] }) {
  const sorted = [...members].sort((a, b) => (a.role === "admin" ? -1 : 1) - (b.role === "admin" ? -1 : 1));

  return (
    <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
      {sorted.map((m) => (
        <div key={m.user_id} className="flex flex-col items-center gap-1.5 text-center">
          <Avatar src={m.avatar_url} fallback={m.full_name} size={56} />
          <span className="w-full truncate text-[14px] font-medium text-[var(--text)]">{m.full_name}</span>
          <span className="text-[12px] text-[var(--text-muted)]">
            {m.role === "admin" ? "Admin" : "Miembro"}
          </span>
        </div>
      ))}
    </div>
  );
}
