import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      return NextResponse.redirect(`${origin}/sign-in`);
    }

    const cookieStore: { name: string; value: string; options?: Record<string, unknown> }[] = [];
    const supabase = createServerClient(url, anonKey, {
      cookies: {
        getAll: () => [],
        setAll: (cookies) => {
          cookieStore.push(...cookies);
        },
      },
    });

    const { error } = await supabase.auth.exchangeCodeForSession(code);
    const response = NextResponse.redirect(`${origin}/home`);

    if (!error) {
      cookieStore.forEach(({ name, value, options }) => {
        response.cookies.set(name, value, options);
      });
    }

    return response;
  }

  return NextResponse.redirect(`${origin}/sign-in`);
}
