# 🧶 Tangle

App social minimalista para grupos cerrados de amigos: cada grupo es un
micro-mundo con feed, eventos y memoria compartida. Sin seguidores ni
algoritmos de popularidad.

Construido siguiendo al pie de la letra el documento de especificación
"Tangle — PROMPT DEFINITIVO Y ESPECIFICACIÓN EXACTA (v1.0)".

## Stack

- Next.js 16 (App Router, RSC)
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui-style components (Radix primitives)
- Zustand (authStore, activeGroupStore, uiStore, toastStore)
- Supabase (Auth + Postgres + Storage), RLS activo
- Vercel para deploy

## Setup

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Crear un proyecto en supabase.com y copiar `.env.local.example` a
   `.env.local`, completando:
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   ```

3. Correr las migraciones SQL en el SQL Editor de Supabase, en este orden:
   - `supabase/schema.sql` — tablas (users, groups, members, posts, events, comments)
   - `supabase/rls.sql` — políticas de Row Level Security
   - `supabase/seed.sql` — datos de prueba (opcional, solo dev)

4. Crear los buckets de Storage en Supabase: `users`, `groups`, `posts`
   (públicos, límite 2MB por archivo).

5. Habilitar el proveedor de Auth por Email (Magic Link) en Supabase.

6. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Estructura

Ver `src/app`, `src/components`, `src/lib` — organizados exactamente
según la sección 4 del documento de especificación.

## Alcance v1 (no-objetivos)

- Sin chat en tiempo real
- Sin stories efímeras, reels, filtros, live
- Sin ads / monetización
- Sin video > 30s (solo imágenes)
- Sin push nativo (solo toasts in-app)

Ver roadmap v2 en la sección 22 del documento fuente para lo que queda
feature-flagged a futuro (comentarios, Spotify, "momento del día",
push, export a Calendar).
