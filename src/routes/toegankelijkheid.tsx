import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/toegankelijkheid")({
  head: () =>
    seo({
      title: "Toegankelijkheid",
      description:
        "Toegankelijkheidsverklaring van Luxury Venues Utrecht: WCAG 2.1 AA, rolstoeltoegankelijke zalen, invalidentoilet en ringleiding.",
    }),
  component: ToegankelijkheidPage,
});

const TOC = [
  { id: "verklaring", label: "1. Verklaring" },
  { id: "fysiek", label: "2. Fysieke toegankelijkheid" },
  { id: "digitaal", label: "3. Digitale toegankelijkheid" },
  { id: "beperkingen", label: "4. Bekende beperkingen" },
  { id: "contact", label: "5. Feedback en contact" },
];

function ToegankelijkheidPage() {
  return (
    <LegalPage
      eyebrow="Toegankelijkheid"
      title="Toegankelijkheid"
      updated="1 januari 2025"
      intro="Iedere gast verdient een onvergetelijke ervaring. Wij spannen ons in om zowel onze locatie als onze website voor iedereen toegankelijk te maken."
      toc={TOC}
    >
      <h2 id="verklaring">1. Verklaring</h2>
      <p>Luxury Venues Utrecht streeft ernaar deze website te laten voldoen aan de <strong>Web Content Accessibility Guidelines (WCAG) 2.1 op niveau AA</strong>. Deze richtlijnen beschrijven hoe digitale inhoud toegankelijk wordt voor mensen met een visuele, auditieve, motorische of cognitieve beperking.</p>
      <p>Wij toetsen de website periodiek en verbeteren onderdelen die nog niet volledig voldoen.</p>

      <h2 id="fysiek">2. Fysieke toegankelijkheid</h2>
      <ul>
        <li>Alle zalen zijn gelijkvloers of per lift bereikbaar, zonder drempels.</li>
        <li>Op elke verdieping is een ruim invalidentoilet met beugels en alarmknop aanwezig.</li>
        <li>Gereserveerde invalidenparkeerplaatsen direct bij de hoofdingang.</li>
        <li>Brede deuren en looppaden, geschikt voor rolstoelen en rollators.</li>
        <li>Een ringleiding in alle zalen voor bezoekers met een hoortoestel.</li>
        <li>Rolstoelplaatsen in elke opstelling, ook bij theater- en dineropstellingen.</li>
        <li>Assistentiehonden zijn van harte welkom.</li>
        <li>Op verzoek is een rolstoel beschikbaar voor gasten die slecht ter been zijn.</li>
      </ul>
      <p>Geef specifieke wensen voor uw gasten bij voorkeur vooraf door, zodat wij de opstelling en begeleiding hierop kunnen afstemmen.</p>

      <h2 id="digitaal">3. Digitale toegankelijkheid</h2>
      <p>Bij de ontwikkeling van deze website hebben wij onder meer de volgende maatregelen genomen:</p>
      <ul>
        <li>Volledige bediening met het toetsenbord, met een zichtbare focusindicator en een link om direct naar de inhoud te springen.</li>
        <li>Semantische opbouw met duidelijke koppen, zodat schermlezers de structuur kunnen volgen.</li>
        <li>Tekstalternatieven voor betekenisvolle afbeeldingen.</li>
        <li>Voldoende kleurcontrast tussen tekst en achtergrond.</li>
        <li>Formulieren met zichtbare labels en duidelijke foutmeldingen.</li>
        <li>Respect voor de systeeminstelling voor verminderde beweging: vloeiend scrollen wordt dan uitgeschakeld.</li>
        <li>Een schaalbare lay-out die werkt op mobiel, tablet en desktop en bij vergroting tot 200 procent.</li>
      </ul>

      <h2 id="beperkingen">4. Bekende beperkingen</h2>
      <p>De ingesloten kaart van Google Maps en de reCAPTCHA-beveiliging zijn diensten van derden waarop wij beperkte invloed hebben. Mocht u hier hinder van ondervinden, dan helpen wij u graag per e-mail verder.</p>

      <h2 id="contact">5. Feedback en contact</h2>
      <p>Loopt u tegen een toegankelijkheidsprobleem aan, op de website of op onze locatie? Laat het ons weten via <strong>{CONTACT.email}</strong>. Wij reageren binnen vijf werkdagen en zoeken samen met u naar een oplossing.</p>
    </LegalPage>
  );
}
