<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Backend is the user's own external Supabase project, hand-wired in `src/lib/supabase.ts` via a lazy `getSupabase()` (publishable anon key only); do not enable Lovable Cloud or import `@/integrations/supabase/*`. Why: the user supplied this project explicitly.
- Schema changes go in `supabase/schema.sql` (idempotent) for the user to run in their SQL editor; the agent cannot run migrations on this project.
- `/account/*` is protected by `beforeLoad` + `ssr: false` in `src/routes/account.tsx`; data is read client-side under RLS. Why: session lives in localStorage.
- Page copy/data lives in `src/content/*`; hall/occasion detail pages are single dynamic routes (`zalen.$slug`, `gelegenheden.$slug`) driven by that data.
- Business rules (hall capacity, hall suggestion, booking payload) live in `src/content/halls.ts` and `src/lib/planner.ts` and are covered by `src/test/business-rules.test.ts`.
- All styling uses tokens/utilities from `src/styles.css` and Button variants (`gold`, `goldOutline`, `quiet`); no raw colour classes.
- The site has a single light theme (no dark mode): sections alternate `bg-background` and `bg-cream`, cards are `bg-card`, text uses `text-foreground`/`text-muted-foreground`, and text placed on photographs uses `text-on-image` over `bg-veil`. Why: one palette defined in `src/styles.css` drives every page, including the portal and planner. Heroes are split (copy left, photo right starting below the header) so the transparent header always sits on a light background.
