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
- Light (cream) sections use the `section-light` utility, which re-scopes semantic tokens (cream/foreground → ink, surface/card → white, gold → deeper gold) so children keep using `text-cream`, `text-muted-foreground`, `bg-card` etc. Why: one class flips a whole section like a local theme; never hardcode ink colours per element inside it. Pages without a photo hero keep a dark title block on top so the transparent header stays readable.
