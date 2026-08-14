import type { Metadata } from "next";
import "./globals.css";
import { BottomNavigation } from "@/components/nav/BottomNavigation";
import { CreateDialog } from "@/components/common/CreateDialog";
import { Toaster } from "@/components/common/Toaster";

export const metadata: Metadata = {
  title: "Tangle",
  description: "Grupos cerrados de amigos: feed, eventos y memoria compartida.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full bg-[var(--bg)] text-[var(--text)] font-sans md:pl-20">
        {children}
        <BottomNavigation />
        <CreateDialog />
        <Toaster />
      </body>
    </html>
  );
}
