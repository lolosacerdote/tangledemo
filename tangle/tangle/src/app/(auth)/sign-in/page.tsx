"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { useToastStore, COPY } from "@/lib/stores/toastStore";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const push = useToastStore((s) => s.push);

  async function handleSignIn() {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/callback`,
        },
      });
      if (error) throw error;
      setSent(true);
    } catch {
      push(COPY.error, "error");
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6">
      <h1 className="text-[26px] font-bold text-[var(--text)]">🧶 Tangle</h1>
      <Card className="flex w-full max-w-sm flex-col gap-4">
        {sent ? (
          <p className="text-center text-[16px] text-[var(--text)]">
            Te mandamos un link a {email}. Revisá tu correo.
          </p>
        ) : (
          <>
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button variant="primary" onClick={handleSignIn} disabled={!email}>
              Entrar
            </Button>
          </>
        )}
      </Card>
    </main>
  );
}
