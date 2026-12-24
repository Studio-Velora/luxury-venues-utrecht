# Luxury Venues Utrecht

Website van Luxury Venues Utrecht, trouw- en evenementenlocatie: zalen, gelegenheden, evenementenplanner, klantportaal en beheerpagina's.

| | |
|---|---|
| Soort | Klantsite |
| Gebouwd met | Lovable, daarna afgewerkt in code |
| Stack | TanStack Start (React 19, Vite), Tailwind CSS, shadcn/ui |
| Backend | Supabase (inloggen, boekingen, contracten). Schema: `supabase/schema.sql` |
| Hosting | www.luxuryvenues.nl draait nog op Vercel, wordt Cloudflare Workers (taak 01 in `systeem-team-taken`). `vite.config.ts` kiest zelf: op Vercel bouwt hij voor Vercel, overal anders voor Cloudflare. |
| Package manager | bun |

## Lokaal draaien

Zet `VITE_SUPABASE_URL` en `VITE_SUPABASE_ANON_KEY` in `.env.local` (staat in `.gitignore`). Zonder die twee start de site niet, en slagen de tests ook niet. Bij de hosting horen ze bij de variabelen van de **build**, want Vite bakt ze in de bestanden.

```bash
bun install
bun run dev
```

Bouwen: `bun run build`. Testen: `bun run test`.

## Waar staat wat

- `src/routes/`: de pagina's, één bestand per route (`account.*` is het klantportaal, `admin.*` het beheer)
- `src/content/`: teksten en gegevens van zalen, gelegenheden en reviews
- `src/lib/planner.ts`: regels van de planner, getest in `src/test/`
- `src/components/site/`: eigen componenten (`src/components/ui/` zijn standaard shadcn-componenten)
- `src/assets/`: foto's en lettertypes
- `vercel.json`: de beveiligingsheaders. Vercel leest ze daar, de Cloudflare-build neemt ze over via `vite.config.ts`. Laadt de site iets nieuws van een ander domein? Zet dat domein dan ook in de `Content-Security-Policy`, anders blokkeert de browser het.

Handboek voor het hele bouwproces: repo `Studio-Velora/systeem-website-bouw`. Openstaande teamtaken: `Studio-Velora/systeem-team-taken`.
