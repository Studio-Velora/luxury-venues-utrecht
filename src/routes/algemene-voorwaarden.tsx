import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/algemene-voorwaarden")({
  head: () =>
    seo({
      title: "Algemene Voorwaarden",
      description:
        "De algemene voorwaarden van Luxury Venues Utrecht voor reservering, annulering, betaling, aansprakelijkheid en klachten.",
    }),
  component: VoorwaardenPage,
});

const TOC = [
  { id: "definities", label: "1. Definities" },
  { id: "toepasselijkheid", label: "2. Toepasselijkheid" },
  { id: "reservering", label: "3. Reservering en totstandkoming" },
  { id: "wijzigingen", label: "4. Wijzigingen en aantallen" },
  { id: "annulering", label: "5. Annulering" },
  { id: "betaling", label: "6. Prijzen en betaling" },
  { id: "gebruik", label: "7. Gebruik van de locatie" },
  { id: "aansprakelijkheid", label: "8. Aansprakelijkheid" },
  { id: "overmacht", label: "9. Overmacht" },
  { id: "klachten", label: "10. Klachten" },
  { id: "recht", label: "11. Toepasselijk recht" },
];

function VoorwaardenPage() {
  return (
    <LegalPage
      eyebrow="Juridisch"
      title="Algemene Voorwaarden"
      updated="1 januari 2026"
      intro="Deze voorwaarden zijn van toepassing op alle reserveringen en overeenkomsten met Luxury Venues Utrecht. Wij raden u aan ze zorgvuldig door te lezen voordat u een reservering maakt."
      toc={TOC}
    >
      <h2 id="definities">1. Definities</h2>
      <p>In deze algemene voorwaarden wordt verstaan onder:</p>
      <ul>
        <li><strong>Luxury Venues:</strong> Luxury Venues Utrecht, gevestigd te Utrecht, ingeschreven bij de Kamer van Koophandel onder nummer 76603156, exploitant van de evenementenlocatie.</li>
        <li><strong>Opdrachtgever:</strong> de natuurlijke persoon of rechtspersoon die met Luxury Venues een overeenkomst sluit.</li>
        <li><strong>Consument:</strong> een opdrachtgever die handelt voor doeleinden buiten zijn bedrijfs- of beroepsactiviteit.</li>
        <li><strong>Evenement:</strong> de bijeenkomst, bruiloft, het congres, feest of andere gelegenheid waarvoor de locatie wordt gereserveerd.</li>
        <li><strong>Overeenkomst:</strong> de schriftelijk of elektronisch bevestigde afspraak tussen Luxury Venues en opdrachtgever.</li>
        <li><strong>Gasten:</strong> alle personen die op uitnodiging van de opdrachtgever het evenement bijwonen.</li>
        <li><strong>Locatie:</strong> de Diamond Ballroom, Silver Ballroom, Luxury Ballroom en bijbehorende ruimten en terreinen.</li>
      </ul>

      <h2 id="toepasselijkheid">2. Toepasselijkheid</h2>
      <p>Deze voorwaarden zijn van toepassing op iedere offerte, reservering en overeenkomst tussen Luxury Venues en opdrachtgever. Afwijkingen gelden alleen indien deze schriftelijk zijn overeengekomen. De toepasselijkheid van eventuele inkoop- of andere voorwaarden van opdrachtgever wordt uitdrukkelijk van de hand gewezen.</p>
      <p>Indien een bepaling in deze voorwaarden nietig blijkt of wordt vernietigd, blijven de overige bepalingen volledig van kracht.</p>

      <h2 id="reservering">3. Reservering en totstandkoming</h2>
      <p>Een aanvraag via de evenementenplanner, per e-mail of telefonisch is vrijblijvend. Luxury Venues kan op verzoek een datum maximaal veertien dagen in optie houden. Na afloop van deze termijn vervalt de optie automatisch, tenzij deze schriftelijk is verlengd.</p>
      <p>De overeenkomst komt tot stand op het moment dat opdrachtgever de offerte of het contract schriftelijk of elektronisch heeft bevestigd en Luxury Venues de aanbetaling heeft ontvangen.</p>
      <p>Opdrachtgever dient bij het aangaan van de overeenkomst ten minste achttien jaar oud te zijn.</p>

      <h2 id="wijzigingen">4. Wijzigingen en aantallen</h2>
      <p>Het definitieve aantal gasten dient uiterlijk veertien dagen voor het evenement aan Luxury Venues te worden doorgegeven. Dit aantal geldt als minimum voor de facturatie. Een verhoging van het aantal gasten na deze termijn is mogelijk voor zover de capaciteit en voorbereiding dit toelaten.</p>
      <p>Wijzigingen in menu, programma of opstelling kunnen tot veertien dagen voor het evenement kosteloos worden doorgegeven. Latere wijzigingen worden in behandeling genomen voor zover redelijkerwijs mogelijk en kunnen tot meerkosten leiden.</p>
      <p>Het maximale aantal gasten per zaal mag om veiligheidsredenen nooit worden overschreden: 300 gasten in de Diamond Ballroom, 300 gasten in de Silver Ballroom en 750 gasten in de Luxury Ballroom.</p>

      <h2 id="annulering">5. Annulering</h2>
      <p>Annulering dient schriftelijk of per e-mail te geschieden. De datum van ontvangst door Luxury Venues is bepalend. Bij annulering is opdrachtgever de volgende vergoeding verschuldigd over de overeengekomen totaalsom:</p>
      <ul>
        <li>Meer dan twaalf maanden voor het evenement: uitsluitend de aanbetaling.</li>
        <li>Tussen twaalf en zes maanden voor het evenement: 25 procent.</li>
        <li>Tussen zes en drie maanden voor het evenement: 50 procent.</li>
        <li>Tussen drie maanden en één maand voor het evenement: 75 procent.</li>
        <li>Minder dan één maand voor het evenement: 100 procent.</li>
      </ul>
      <p>Eenmalig verplaatsen van de datum naar een beschikbare datum binnen twaalf maanden is mogelijk zonder extra kosten, mits het verzoek uiterlijk zes maanden voor de oorspronkelijke datum is ingediend.</p>

      <h2 id="betaling">6. Prijzen en betaling</h2>
      <p>Alle prijzen voor consumenten zijn inclusief btw. Prijzen voor zakelijke opdrachtgevers worden exclusief btw vermeld. Luxury Venues behoudt zich het recht voor prijzen jaarlijks te indexeren; voor reeds bevestigde evenementen geldt de overeengekomen prijs, behoudens wettelijke wijzigingen van belastingtarieven.</p>
      <p>Tenzij anders overeengekomen geldt de volgende betalingsregeling:</p>
      <ul>
        <li>30 procent aanbetaling bij bevestiging van de reservering.</li>
        <li>50 procent uiterlijk drie maanden voor het evenement.</li>
        <li>Het restant, inclusief meerkosten, binnen veertien dagen na het evenement.</li>
      </ul>
      <p>Bij niet-tijdige betaling is opdrachtgever na een schriftelijke herinnering met een betalingstermijn van veertien dagen in verzuim. Voor consumenten gelden de wettelijke rente en de wettelijke incassokosten; voor zakelijke opdrachtgevers de wettelijke handelsrente.</p>

      <h2 id="gebruik">7. Gebruik van de locatie</h2>
      <p>Opdrachtgever en gasten dienen zich te houden aan de huisregels en de aanwijzingen van het personeel van Luxury Venues. Het is niet toegestaan zonder voorafgaande toestemming eigen spijzen en dranken te nuttigen, open vuur te gebruiken, confetti of vuurwerk binnen af te steken of bevestigingsmiddelen aan wanden en plafonds aan te brengen.</p>
      <p>Eigen decoratie en leveranciers zijn welkom na afstemming met Luxury Venues. Opdrachtgever is verantwoordelijk voor het tijdig afvoeren van eigen materialen na het evenement.</p>
      <p>Luxury Venues kan het evenement beëindigen of gasten de toegang weigeren indien de veiligheid, orde of goede naam van de locatie in gevaar komt.</p>

      <h2 id="aansprakelijkheid">8. Aansprakelijkheid</h2>
      <p>Opdrachtgever is aansprakelijk voor schade aan de locatie, inventaris of eigendommen van derden die is veroorzaakt door opdrachtgever, gasten of door opdrachtgever ingeschakelde leveranciers.</p>
      <p>De aansprakelijkheid van Luxury Venues is beperkt tot directe schade en tot maximaal het bedrag dat in het betreffende geval door de aansprakelijkheidsverzekering wordt uitgekeerd, of indien geen uitkering plaatsvindt, tot het factuurbedrag van het evenement. Deze beperking geldt niet bij opzet of bewuste roekeloosheid van Luxury Venues.</p>
      <p>Luxury Venues is niet aansprakelijk voor verlies, diefstal of beschadiging van eigendommen van opdrachtgever of gasten, waaronder cadeaus en enveloppen, tenzij er sprake is van opzet of grove schuld.</p>

      <h2 id="overmacht">9. Overmacht</h2>
      <p>Onder overmacht wordt verstaan iedere omstandigheid buiten de wil van partijen die nakoming van de overeenkomst redelijkerwijs verhindert, waaronder overheidsmaatregelen, pandemieën, extreme weersomstandigheden, brand, stroomuitval van langere duur en stakingen.</p>
      <p>In geval van overmacht zoeken partijen in goed overleg naar een alternatieve datum. Indien geen passende datum binnen twaalf maanden kan worden gevonden, kan ieder der partijen de overeenkomst ontbinden. Reeds betaalde bedragen worden in dat geval terugbetaald, onder aftrek van aantoonbaar gemaakte kosten.</p>

      <h2 id="klachten">10. Klachten</h2>
      <p>Klachten over de uitvoering van de overeenkomst dienen bij voorkeur direct tijdens het evenement aan de dienstdoende eventmanager te worden gemeld, zodat wij de kans hebben het probleem op te lossen. Klachten na afloop dienen binnen veertien dagen schriftelijk te worden ingediend via de klachtencommissie of per e-mail aan {CONTACT.email}.</p>
      <p>Luxury Venues reageert binnen vijf werkdagen inhoudelijk op een klacht. Indien een klacht niet in onderling overleg kan worden opgelost, kan de consument het geschil voorleggen aan de bevoegde geschillencommissie of de bevoegde rechter.</p>

      <h2 id="recht">11. Toepasselijk recht</h2>
      <p>Op alle overeenkomsten met Luxury Venues is uitsluitend Nederlands recht van toepassing. Geschillen worden voorgelegd aan de bevoegde rechter in het arrondissement Midden-Nederland, onverminderd het recht van de consument om een geschil voor te leggen aan de rechter die volgens de wet bevoegd is.</p>
    </LegalPage>
  );
}
