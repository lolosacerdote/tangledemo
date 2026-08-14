"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Plus, Users, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/lib/stores/uiStore";

const items = [
  { href: "/home", label: "Home", icon: Home },
  { href: "#", label: "Buscar", icon: Search, placeholder: true },
  { href: "#create", label: "Crear", icon: Plus, isCreate: true },
  { href: "/home", label: "Grupos", icon: Users },
  { href: "/profile", label: "Perfil", icon: User },
];

export function BottomNavigation() {
  const pathname = usePathname();
  const setCreateDialogOpen = useUiStore((s) => s.setCreateDialogOpen);

  return (
    <>
      {/* Mobile bottom bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[var(--divider)] bg-[var(--surface)] py-2 md:hidden">
        {items.map((item) => {
          const Icon = item.icon;
          const active = !item.isCreate && !item.placeholder && pathname === item.href;

          if (item.isCreate) {
            return (
              <button
                key={item.label}
                aria-label="Crear"
                onClick={() => setCreateDialogOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-contrast)] shadow-md transition-transform duration-[120ms] active:scale-95"
              >
                <Icon size={24} strokeWidth={1.75} />
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.placeholder ? "#" : item.href}
              aria-label={item.label}
              className={cn(
                "flex h-11 w-11 flex-col items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)]",
                active && "text-[var(--primary)]"
              )}
            >
              <Icon size={24} strokeWidth={1.75} />
            </Link>
          );
        })}
      </nav>

      {/* Desktop side dock */}
      <nav className="fixed left-0 top-0 z-40 hidden h-full w-20 flex-col items-center gap-6 border-r border-[var(--divider)] bg-[var(--surface)] py-8 md:flex">
        {items.map((item) => {
          const Icon = item.icon;
          const active = !item.isCreate && !item.placeholder && pathname === item.href;

          if (item.isCreate) {
            return (
              <button
                key={item.label}
                aria-label="Crear"
                onClick={() => setCreateDialogOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-contrast)] shadow-md transition-transform duration-[120ms] active:scale-95"
              >
                <Icon size={24} strokeWidth={1.75} />
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.placeholder ? "#" : item.href}
              aria-label={item.label}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:bg-[var(--divider)]",
                active && "text-[var(--primary)] bg-[var(--divider)]"
              )}
            >
              <Icon size={24} strokeWidth={1.75} />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
