# 📝 Feedback Board

A tiny, focused full-stack demo built to explore the **modern Next.js App Router**. Submit a note, see it appear on the board instantly — no reload, no API routes, no client-side fetching waterfalls.

Built with **Next.js 16**, **Supabase**, and **Vercel**.

> 📸 _Live: https://feedback-board-pearl-omega.vercel.app/_

---

## ✨ What it does

- 📋 Lists all feedback notes stored in Supabase (server-rendered on every request).
- ✍️ Accepts new notes via a form — no page reload.
- ⚡ Updates the board instantly using **Server Actions** + **`revalidatePath`**.
- 🎨 Clean card UI with Tailwind CSS.
- 🛡️ Hardened Supabase client that **fails loudly** if environment config is missing.

---

## 🧠 What this project demonstrates

This is not just "a form". It's a deliberate tour of **the Next.js App Router mental model**:

### 1. React Server Components (the default)
The main page (`src/app/page.tsx`) is an `async` Server Component. It talks to Supabase **directly on the server** — no `useEffect`, no `fetch('/api/...')` round-trip, no loading spinner on first paint. The HTML arrives fully populated.

### 2. Client Components (`'use client'`)
The form is a Client Component — because it needs **interactivity** (`useFormStatus`, the pending state, `action={...}` on a form). Only the interactive leaf is client-side; the rest of the page stays on the server.

### 3. Server Actions for data mutations
Instead of building an API route (`/api/submit`) and calling it with `fetch`, the form posts **directly to a server function** exported from `src/app/actions.ts` (marked `'use server'`). The client never touches Supabase. Secrets stay server-only.

### 4. Cache revalidation
After a successful insert, the action calls `revalidatePath('/')`. That single line is what makes the new note appear instantly without a manual refresh — the pattern for turning a static-feeling page into a live one.

### 5. The server / client boundary — learned the hard way
The initial implementation tried to define `'use server'` inline inside a `'use client'` file and imported `next/cache` (a server-only API) into a client module. Both are **hard build errors** in Next.js 16. The fix — extracting the action into its own file — is the canonical pattern, and probably the most valuable lesson in the whole project.

### 6. App Router file conventions
- `layout.tsx` — root layout (required)
- `page.tsx` — the home route
- `actions.ts` — shared server-side mutation logic
- Route segments map 1:1 to folders

### 7. Full-stack config hygiene
- Environment variables validated at module load (fail fast with a real message, not a cryptic Supabase error).
- Same variables consumed by **Vercel** (Production + Preview + Development).
- `.env.local` git-ignored; **only** the public `NEXT_PUBLIC_*` vars reach the browser.

### 8. Row Level Security as a real security boundary
Supabase RLS is enabled on the `feedback` table with narrow policies (`SELECT` + `INSERT` for `anon`, nothing else). The `anon` key is safe to ship to the browser **because** of RLS — the database — not the client — enforces what's allowed.

---

## 🗂 Project structure

```text
feedback-board/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Server Component — fetches & renders notes
│   │   ├── actions.ts              # 'use server' — insert + revalidate
│   │   ├── globals.css             # Tailwind + theme tokens
│   │   └── components/
│   │       └── FeedbackForm.tsx    # 'use client' — form + pending state
│   ├── lib/
│   │   └── supabase.ts             # Hardened Supabase client
│   └── ...
└── ...
```

---

## 🧱 Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16 (App Router)** | Modern RSC-first data flow |
| Language | **TypeScript** | Type-safe data shape |
| Styling | **Tailwind CSS** | Fast, consistent UI |
| Database | **Supabase (Postgres)** | Real relational DB + Auth-ready |
| Deploy | **Vercel** | Zero-config Next.js CI/CD |

---

## 🎓 What I learned

- **RSC is not "just SSR"** — the mental shift is *where code runs*, not just *where rendering happens*. Server Components have no client bundle cost, no `useEffect` fetching, no prop-drilling loading states.
- **`'use server'` is a module-level directive.** It can't be sprinkled inside a function that lives in a client file. Moving the action into `actions.ts` isn't a workaround — it's the pattern.
- **Server-only APIs (`next/cache`) must not cross into the client graph.** The error message is precise once you know what it means; the build boundary is real and enforced.
- **Environment variable ergonomics matter.** Windows will happily save `.env.local.txt` as a valid filename. Next.js will silently ignore it. A tiny `if (!url) throw` guard saves an hour of confusion.
- **Supabase is more than a client library.** RLS turns "the key is public" from a red flag into a designed feature.
- **`revalidatePath` is the glue** that makes a Server-Component-rendered page feel interactive after a mutation.
