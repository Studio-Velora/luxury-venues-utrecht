import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacyverklaring")({
  head: () =>
    seo({
      title: "Privacyverklaring",
      description:
        "Lees hoe Luxury Venues Utrecht uw persoonsgegevens verwerkt en beschermt conform de AVG, inclusief uw rechten en ons cookiebeleid.",
    }),
  component: PrivacyPage,
});

const TOC = [
  { id: "verantwoordelijke", label: "1. Verwerkingsverantwoordelijke" },
  { id: "gegevens", label: "2. Welke persoonsgegevens" },
  { id: "doelen", label: "3. Doelen en grondslagen" },
  { id: "delen", label: "4. Delen met derden" },
  { id: "bewaartermijnen", label: "5. Bewaartermijnen" },
  { id: "beveiliging", label: "6. Beveiliging" },
  { id: "rechten", label: "7. Uw rechten" },
  { id: "cookies", label: "8. Cookies" },
  { id: "wijzigingen", label: "9. Wijzigingen" },
];

function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacyverklaring"
      updated="1 januari 2026"
      intro="Uw privacy is voor ons net zo belangrijk als uw evenement. In deze verklaring leest u welke gegevens wij verwerken, waarom wij dat doen en welke rechten u heeft op grond van de Algemene Verordening Gegevensbescherming (AVG)."
      toc={TOC}
    >
      <h2 id="verantwoordelijke">1. Verwerkingsverantwoordelijke</h2>
      <p>Luxury Venues Utrecht, gevestigd aan de Californiëdreef 16-18, 3565 BL Utrecht (KvK 76603156), is verwerkingsverantwoordelijke voor de verwerking van persoonsgegevens zoals beschreven in deze privacyverklaring. Voor vragen over privacy kunt u contact opnemen via <strong>{CONTACT.email}</strong>.</p>

      <h2 id="gegevens">2. Welke persoonsgegevens wij verwerken</h2>
      <p>Wij verwerken persoonsgegevens die u zelf aan ons verstrekt of die ontstaan door het gebruik van onze website en diensten:</p>
      <ul>
        <li>Naam, e-mailadres, telefoonnummer en, indien van toepassing, bedrijfsnaam.</li>
        <li>Accountgegevens voor het klantportaal, zoals inloggegevens (wachtwoorden worden uitsluitend versleuteld opgeslagen).</li>
        <li>Gegevens over uw evenement: datum, type, zaal, aantal gasten, gewenste diensten en opmerkingen.</li>
        <li>Dieetwensen en allergieën van gasten, uitsluitend voor zover u deze aan ons doorgeeft voor de catering.</li>
        <li>Factuur- en betaalgegevens.</li>
        <li>Sollicitatiegegevens, zoals cv en motivatie.</li>
        <li>Technische gegevens zoals IP-adres, browsertype en gebruiksgegevens van de website.</li>
      </ul>

      <h2 id="doelen">3. Doelen en grondslagen</h2>
      <p>Wij verwerken uw persoonsgegevens uitsluitend voor de volgende doelen en op basis van de volgende grondslagen:</p>
      <ul>
        <li><strong>Uitvoering van de overeenkomst:</strong> het behandelen van aanvragen, het opstellen van offertes en contracten, het organiseren van uw evenement en het beheren van uw account.</li>
        <li><strong>Wettelijke verplichting:</strong> het bewaren van facturen en administratie conform de fiscale bewaarplicht.</li>
        <li><strong>Gerechtvaardigd belang:</strong> het beveiligen van onze website en formulieren (onder meer met reCAPTCHA), het verbeteren van onze dienstverlening en het afhandelen van klachten.</li>
        <li><strong>Toestemming:</strong> het verwerken van gegevens over gezondheid zoals allergieën, het plaatsen van niet-functionele cookies en het versturen van nieuwsbrieven. U kunt uw toestemming altijd intrekken.</li>
      </ul>

      <h2 id="delen">4. Delen met derden</h2>
      <p>Wij verkopen uw gegevens nooit aan derden. Wij delen gegevens alleen met partijen die wij inschakelen voor onze dienstverlening, zoals hostingproviders, betaaldienstverleners en, met uw instemming, leveranciers die betrokken zijn bij uw evenement. Met deze verwerkers sluiten wij verwerkersovereenkomsten. Gegevens worden zoveel mogelijk binnen de Europese Economische Ruimte verwerkt; bij doorgifte daarbuiten zorgen wij voor passende waarborgen.</p>

      <h2 id="bewaartermijnen">5. Bewaartermijnen</h2>
      <p>Wij bewaren persoonsgegevens niet langer dan noodzakelijk voor het doel waarvoor zij zijn verzameld:</p>
      <ul>
        <li>Aanvragen zonder vervolg: twaalf maanden na de laatste contactmoment.</li>
        <li>Klant- en evenementgegevens (naam, datum, zaal): vijf jaar na afloop van het evenement.</li>
        <li>Overige profielgegevens (telefoon, bedrijfsnaam): twee jaar na het laatste inlogmoment, waarna deze automatisch worden verwijderd.</li>
        <li>Facturen en financiële administratie: zeven jaar, conform de fiscale bewaarplicht.</li>
        <li>Dieet- en allergiegegevens: uiterlijk één maand na het evenement.</li>
        <li>Sollicitatiegegevens: vier weken na afronding van de procedure, of één jaar met uw toestemming.</li>
        <li>Accountgegevens: zolang uw account actief is. Accounts die twee jaar inactief zijn worden automatisch geanonimiseerd. U kunt uw account op elk moment verwijderen via uw profiel.</li>
      </ul>

      <h2 id="beveiliging">6. Beveiliging</h2>
      <p>Wij nemen passende technische en organisatorische maatregelen om uw gegevens te beschermen tegen verlies en onrechtmatige verwerking, waaronder:</p>
      <ul>
        <li>Versleutelde verbindingen via HTTPS/TLS op alle pagina's.</li>
        <li>Beveiliging op rijniveau (Row Level Security) in onze database: u kunt uitsluitend uw eigen gegevens inzien.</li>
        <li>Wachtwoorden worden uitsluitend versleuteld (gehashed) opgeslagen en zijn voor niemand leesbaar.</li>
        <li>Automatische accountblokkering bij herhaalde mislukte inlogpogingen.</li>
        <li>Sessies verlopen automatisch na inactiviteit.</li>
        <li>reCAPTCHA-beveiliging op contactformulieren ter voorkoming van misbruik.</li>
        <li>API-sleutels en geheime codes worden nooit opgeslagen in de broncode en zijn uitsluitend via beveiligde serveromgevingen toegankelijk.</li>
      </ul>

      <h2 id="rechten">7. Uw rechten</h2>
      <p>Op grond van de AVG heeft u de volgende rechten:</p>
      <ul>
        <li>Recht op inzage in de persoonsgegevens die wij van u verwerken.</li>
        <li>Recht op rectificatie van onjuiste gegevens.</li>
        <li>Recht op verwijdering van uw gegevens.</li>
        <li>Recht op beperking van de verwerking.</li>
        <li>Recht op overdraagbaarheid van uw gegevens.</li>
        <li>Recht van bezwaar tegen verwerking op basis van gerechtvaardigd belang.</li>
        <li>Recht om toestemming in te trekken.</li>
      </ul>
      <p>U kunt een verzoek sturen naar {CONTACT.email}. Wij reageren binnen één maand. Ook heeft u het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens.</p>

      <h2 id="cookies">8. Cookies</h2>
      <p>Onze website gebruikt functionele cookies en vergelijkbare technieken die noodzakelijk zijn voor de werking van de site, zoals het onthouden van uw inlogsessie. Daarnaast gebruiken wij Google reCAPTCHA om formulieren te beschermen tegen misbruik, en kan de ingesloten kaart van Google Maps cookies plaatsen. Analytische of marketingcookies plaatsen wij alleen met uw toestemming. U kunt cookies altijd verwijderen via de instellingen van uw browser.</p>

      <h2 id="wijzigingen">9. Wijzigingen</h2>
      <p>Wij kunnen deze privacyverklaring wijzigen, bijvoorbeeld wanneer onze dienstverlening of de wetgeving verandert. De meest actuele versie vindt u altijd op deze pagina. Bij ingrijpende wijzigingen informeren wij accounthouders per e-mail.</p>
    </LegalPage>
  );
}
