# Luxury Venues Utrecht

Build a complete, production-ready luxury event venue website for **Luxury Venues Utrecht** — a premium Dutch wedding and events venue. The site must be entirely in **Dutch**, ultra-luxury in design, and fully functional with Supabase authentication and a client portal.

---

## SUPABASE CONFIGURATION
- URL: `https://xqizhrzjwqoxlxnjufrh.supabase.co`
- Anon key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxaXpocnpqd3FveGx4bmp1ZnJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4MjcwODksImV4cCI6MjEwOTQwMzA4OX0.BK-iGvoX-9-ZgMhnKi8N2hIoaIYV7G5CTIpmZ9zir9I`

Connect this Supabase project. Create the following database tables with RLS enabled:

```sql
-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  company text,
  created_at timestamptz default now()
);

-- Boekingen
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade,
  event_type text not null,
  event_date date not null,
  hall text not null,
  guest_count integer,
  catering boolean default false,
  decoration boolean default false,
  av_equipment boolean default false,
  notes text,
  status text default 'aanvraag',
  created_at timestamptz default now()
);

-- Contracten
create table public.contracts (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings on delete cascade,
  user_id uuid references auth.users on delete cascade,
  title text not null,
  pdf_url text,
  signed boolean default false,
  created_at timestamptz default now()
);
```

RLS policies: users can only read/update their own rows.

---

## BRAND & DESIGN

**Colors:**
- Background: `#0D0D0D` (near black)
- Surface: `#141414`
- Cream: `#F5F0E8`
- Gold: `#C9A96E`
- Gold light: `#E8D5A3`
- Text primary: `#F5F0E8`
- Text muted: `#8A8A8A`

**Typography:**
- Headings: `Cormorant Garamond` (Google Fonts) — elegant serif, large and airy
- Body: `Inter` (Google Fonts) — clean sans-serif
- Import both from Google Fonts

**Style principles:**
- Ultra-luxury, minimal, high whitespace
- Gold accents on borders, dividers, hover states, buttons
- Subtle Framer Motion animations: fade-in on scroll, smooth page transitions
- NO emoji anywhere
- Mobile-first responsive
- Glass morphism cards where appropriate (dark glass with gold border)

**Navigation:**
- Sticky transparent nav that becomes dark on scroll
- Logo: "Luxury Venues" in Cormorant Garamond, with thin gold divider line
- Nav links: Zalen, Gelegenheden (dropdown), Catering, Decoratie, Over Ons, Contact
- Right side: "Mijn Account" icon link + gold CTA button "Afspraak Maken"
- Mobile: hamburger menu

**Footer:**
- Dark background, gold logo
- 4 columns: Zalen, Gelegenheden, Informatie, Contact
- Bottom bar: © 2025 Luxury Venues Utrecht | links to Privacyverklaring, Algemene Voorwaarden, Toegankelijkheid

---

## ALL PAGES & ROUTES

### 1. Homepage `/`
- **Hero section**: Full viewport, dark overlay on background image of ballroom. Headline: "Waar Uw Droom Werkelijkheid Wordt" in large Cormorant Garamond. Subline: "Luxury Venues Utrecht — specialist in bruiloften en exclusieve evenementen sinds 2000". Two CTA buttons: "Ontdek Onze Zalen" (outlined) + "Plan Uw Evenement" (gold filled).
- **Intro strip**: "Al meer dan 25 jaar de specialist in onvergetelijke momenten" with 3 stat tiles (750 Gasten Capaciteit / 25+ Jaar Ervaring / 1000+ Evenementen)
- **Zalen preview**: 3 cards for Diamond, Silver, Luxury Ballroom with image, name, capacity, short description, "Meer Informatie" link
- **Gelegenheden section**: Grid of 5 tiles: Bruiloften, Congressen, Feesten, Lezingen, Beurzen — each with icon and short text
- **Quote / CEO**: Full-width dark section with gold quote marks: "We think for you, we think with you, we think of you." — Arie Omar, CEO Luxury Venues
- **Reviews section**: 6 handmatige review cards (5-star gold stars, naam, beoordeling tekst — gebruik placeholder namen en Nederlandse tekst). Grid layout.
- **Planner CTA section**: Dark section with gold border. "Start uw planningsproces" headline. Button: "Open de Evenementenplanner"
- **Google Maps section**: "Onze Locatie" with embedded Google Maps iframe for Utrecht coordinates 52.125633, 5.0874222

### 2. Zalen overzicht `/zalen`
- Hero with title "Onze Zalen"
- 3 large showcase cards with detailed specs table (Capaciteit, Oppervlakte, Plafoondhoogte, Lichtinval, Eigen ingang)

### 3. Diamond Ballroom `/zalen/diamond-ballroom`
Full dedicated page:
- Large hero image
- Tagline: "Tijdloze elegantie voor uw meest bijzondere moment"
- Description: "De Diamond Ballroom straalt een ingetogen elegantie uit die uw gasten onmiddellijk betovert. Geïnspireerd op de tijdloze schoonheid en schittering van een diamant. Capaciteit: tot 300 gasten."
- Features list (catering mogelijk, eigen decoratie, AV-installatie, kleedkamers, etc.)
- Capaciteitsopstelling tabel (Cabaret, Diner, Theater, Receptie)
- CTA: "Beschikbaarheid Controleren" → /planner

### 4. Silver Ballroom `/zalen/silver-ballroom`
Same structure as Diamond:
- Tagline: "Een speelse verfijning voor intieme bijeenkomsten"
- Description about Silver Ballroom, 300 gasten

### 5. Luxury Ballroom `/zalen/luxury-ballroom`
- Tagline: "Grandeur en elegantie in perfecte harmonie"
- Description: "De combinatie van Diamond en Silver Ballrooms vormt de weergaloze Luxury Ballroom voor maximaal 750 gasten."

### 6. Gelegenheden `/gelegenheden`
Overview page with 5 large illustrated sections

### 7. Bruiloften `/gelegenheden/bruiloften`
Rich page:
- Hero
- Intro: "Luxury Venues is al jaren dé specialist in bruiloften. Wij hebben al duizenden bruiloften mogen hosten en begrijpen als geen ander wat uw speciale dag uniek maakt."
- Services included list
- Packages section (3 pakketten: Basis, Comfort, Premium — with features and "Neem Contact Op" CTA)
- Testimonial
- FAQ accordion (5 vragen over bruiloften)

### 8. Congressen `/gelegenheden/congressen`
Similar structure, professional tone

### 9. Feesten `/gelegenheden/feesten`
Similar structure

### 10. Lezingen `/gelegenheden/lezingen`
Similar structure

### 11. Catering `/catering`
- Hero
- Intro over culinaire ervaring
- 3 cateringopties: Buffet, Diner, Borrel/Receptie
- Dieetwensen sectie (halal, vegetarisch, glutenvrij)
- CTA naar planner

### 12. Decoratie `/decoratie`
- Hero
- 3 decoratiestijlen: Classic, Modern, Floral
- Eigen decoratie meebrengen ook mogelijk
- CTA naar contact

### 13. Over Ons `/over-ons`
- Hero
- Geschiedenis: "Opgericht in 2000 met één droom: mensen een onvergetelijke dag bezorgen"
- CEO sectie: Arie Omar, CEO — grote quote, beschrijving visie
- Waarden (3 pillars): Kwaliteit, Service, Passie
- Team sectie (placeholder cards voor teamleden)

### 14. Evenementenplanner `/planner`
Multi-step wizard with progress bar:

**Stap 1 — Type evenement** (radio cards with icons):
- Bruiloft
- Congres / Zakelijk
- Feest / Verjaardag
- Lezing
- Anders

**Stap 2 — Datum & Tijd**:
- Kalender datepicker
- Dagdeel: Ochtend / Middag / Avond / Gehele dag

**Stap 3 — Zaal & Gasten**:
- Aantal gasten (number input)
- Based on count, suggest hall automatically
- Manual hall selection: Diamond (max 300), Silver (max 300), Luxury (max 750)

**Stap 4 — Extra diensten** (checkboxes):
- Catering
- Decoratie
- AV-apparatuur
- Parkeerplaatsen
- Fotograaf aanbeveling

**Stap 5 — Uw gegevens**:
- Naam, Telefoonnummer, E-mailadres, Eventuele opmerkingen
- reCAPTCHA v3 placeholder (add `VITE_RECAPTCHA_SITE_KEY` env var reference)
- Submit button: "Verstuur Aanvraag"

On submit: save to `bookings` table if logged in, else show success message with invitation to create account.

### 15. Reviews `/reviews`
- 12 review cards (handmatig, Nederlandse namen en teksten, 5 sterren)
- Average rating display: "4.9 / 5 gebaseerd op 200+ beoordelingen"
- Google Maps embed onderaan

### 16. Vacatures `/vacatures`
- Current openings (placeholder: Eventcoördinator, Gastheer/Gastvrouw, Keukenhulp)
- Each with function, hours, description
- Application form

### 17. Duurzaamheid `/duurzaamheid`
- "Luxury Sustainability" page
- 4 pijlers: Lokale Inkoop, Energiebesparing, Afvalreductie, Gemeenschap
- Certificeringen sectie

### 18. Veelgestelde Vragen `/veelgestelde-vragen`
- FAQ accordion, 15+ vragen gegroepeerd in categorieën: Algemeen, Bruiloften, Zalen, Catering, Annulering

### 19. Klachtencommissie `/klachtencommissie`
- Procedure uitleg
- Contactformulier specifiek voor klachten
- Reactietijd: binnen 5 werkdagen

### 20. Contact `/contact`
- Contactgegevens: info@luxuryvenues.nl
- Locatie: Utrecht
- Google Maps embed
- Contactformulier: Naam, E-mail, Telefoon, Onderwerp (dropdown), Bericht
- reCAPTCHA v3 placeholder
- Note: "Wij reageren binnen 1 werkdag"

### 21. Algemene Voorwaarden `/algemene-voorwaarden`
Full Dutch legal text — generate realistic comprehensive terms for an event venue covering: definities, reservering, annulering, betaling, aansprakelijkheid, overmacht, klachten, toepasselijk recht (Nederlands recht)

### 22. Privacyverklaring `/privacyverklaring`
Full Dutch GDPR-compliant privacy statement covering: verwerkingsverantwoordelijke, persoonsgegevens, grondslagen, bewaartermijnen, rechten betrokkenen, cookies, wijzigingen

### 23. Toegankelijkheid `/toegankelijkheid`
- WCAG 2.1 AA verklaring
- Fysieke toegankelijkheid (rolstoel, invalidentoilet, etc.)
- Digitale toegankelijkheid

---

## AUTHENTICATION PAGES

### Login `/login`
- Elegant dark card centered on page
- Email + password fields
- "Inloggen" gold button
- Link to register
- "Wachtwoord vergeten?" link
- Supabase Auth email/password

### Registreren `/registreren`
- Name, email, password, phone
- Terms checkbox
- Create account with Supabase Auth
- On success: redirect to /account

---

## CLIENT PORTAL (authenticated only)

### Account Dashboard `/account`
- Sidebar navigation: Overzicht, Mijn Boekingen, Mijn Contracten, Profiel
- Overview cards: upcoming events, pending contracts
- Welcome message with user's name

### Mijn Boekingen `/account/boekingen`
- Table of bookings from `bookings` table
- Status badges (Aanvraag, Bevestigd, Afgerond)
- Detail modal per boeking

### Mijn Contracten `/account/contracten`
- List of contracts from `contracts` table
- PDF download link (from `pdf_url`)
- Signed status indicator

### Profiel `/account/profiel`
- Edit form: naam, telefoon, bedrijf
- Update password section
- Delete account option

---

## TECHNICAL REQUIREMENTS
- Use TanStack Router for routing
- Supabase client configured with the credentials above
- Protected routes: /account/* redirect to /login if not authenticated
- Form submissions: use Supabase `bookings` insert for planner, show success toast (Sonner)
- Contact form: for now just show success state (reCAPTCHA + email via Edge Function will be added later)
- Smooth scroll with Lenis
- Page transitions with Framer Motion
- SEO: proper meta tags per page, Dutch language
- sitemap consideration: all public routes
- Mobile fully responsive
- Favicons: LV monogram in gold

Start with the complete project structure, all pages stubbed, then fill in content page by page. Make every page content-rich in Dutch — no placeholder "Lorem ipsum", always real luxury venue copy.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/894bd991-f833-42b9-8359-c3109e497931).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
