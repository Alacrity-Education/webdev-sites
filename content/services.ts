import type { Lang, PageId } from '@/site/pages'

import type { PhotoName } from './photos'

export type Block = { h?: string; p?: string[]; list?: string[]; rows?: [string, string][]; after?: string }
export type Service = {
  id: Extract<PageId, 'sea' | 'river' | 'road' | 'air' | 'rail' | 'related'>
  photo?: PhotoName
  small: PhotoName
  short: Record<Lang, string>
  lead: Record<Lang, string>
  blocks: Record<Lang, Block[]>
}

/** Texts of the company's service pages, in the order of its Services page. */
export const services: Service[] = [
  {
    id: 'sea',
    photo: 'sea',
    small: 'seaSmall',
    short: {
      ro: 'Containere și transport convențional: grupaj (LCL), container complet (FCL), încărcări parțiale sau nave dedicate.',
      en: 'Containers and conventional shipping: groupage (LCL), full container (FCL), part loads or dedicated ships.',
    },
    lead: {
      ro: 'Asigurăm servicii de transport maritim, atât containerizat, cât și convențional. În funcție de specificul și cantitatea fiecărui lot de marfă, vă oferim echipamentul adecvat și soluții personalizate pentru fiecare transport în parte.',
      en: 'We provide both containerised and conventional ocean freight services. Based on the particularities and volume of each cargo, we offer appropriate equipment and customised solutions for every shipment.',
    },
    blocks: {
      ro: [
        { p: ['Pentru cantități mai mici de marfă oferim transport în regim de grupaj (LCL) sau container complet (FCL). Pentru cantități mari oferim încărcări parțiale sau nave dedicate.'] },
        {
          h: 'Transport containerizat',
          p: ['Colaborăm cu toate liniile maritime, asigurând transportul oricărui lot de marfă pretabil încărcării în container, către și dinspre toate colțurile lumii.', 'Următoarele tipuri de echipamente sunt disponibile pentru încărcare, în stoc sau la comandă:'],
          rows: [['Dry Van', '20′ și 40′'], ['High Cube', '40′ și 45′'], ['Reefer', '20′ și 40′'], ['Open Top', '20′ și 40′'], ['Hard Top', '20′ și 40′'], ['Flat Rack', '20′ și 40′'], ['Tank', '20′']],
        },
        {
          h: 'Transport convențional',
          p: ['Pentru parcele mici de marfă oferim încărcări parțiale la navă. Pentru loturi mari asigurăm nave dedicate. În funcție de tipul mărfii, acestea pot fi:'],
          rows: [['Cargouri', 'mărfuri generale'], ['Vrachiere', 'mărfuri în vrac'], ['Nave tanc', 'mărfuri lichide'], ['Nave speciale', 'transporturi agabaritice foarte mari: corpuri de nave, platforme marine etc.']],
        },
        { h: 'Avantaje', list: ['costuri relativ mici în raport cu volumul mare de mărfuri, în transportul convențional', 'mărfuri și parteneri comerciali foarte diverși, mai ales prin transportul containerizat'] },
      ],
      en: [
        { p: ['For small lots of cargo we offer less than container load (LCL) or full container load (FCL). For larger lots we offer part loads or dedicated ships.'] },
        {
          h: 'Containerised transport',
          p: ['We cooperate with all shipping lines, providing transport for any kind of commodity that can be stuffed into or onto a container, shipping all over the world.', 'The following types of equipment are available for loading, in stock or to order:'],
          rows: [['Dry Van', '20′ and 40′'], ['High Cube', '40′ and 45′'], ['Reefer', '20′ and 40′'], ['Open Top', '20′ and 40′'], ['Hard Top', '20′ and 40′'], ['Flat Rack', '20′ and 40′'], ['Tank', '20′']],
        },
        {
          h: 'Conventional transport',
          p: ['For small parcels of goods we offer part loads. For larger volumes we fix dedicated vessels. Depending on the type of goods, we use:'],
          rows: [['Cargo ships', 'general cargo'], ['Bulk carriers', 'bulk cargo'], ['Tankers', 'liquid cargo'], ['Special vessels', 'very large oversized transport: ship hulls, offshore platforms etc.']],
        },
        { h: 'Advantages', list: ['relatively low costs compared with the large volume of goods, in conventional transport', 'a wide variety of goods and trading partners, especially in containerised transport'] },
      ],
    },
  },
  {
    id: 'river',
    small: 'riverSmall',
    short: {
      ro: 'Pe Dunăre, Main și Rin, de la Constanța până la Rotterdam: vrac, mărfuri generale, containere și mărfuri agabaritice.',
      en: 'On the Danube, Main and Rhine, from Constanța up to Rotterdam: bulk, general cargo, containers and oversized goods.',
    },
    lead: {
      ro: 'Vă oferim un pachet complet de servicii pentru transportul fluvial, containerizat sau convențional, pe Dunăre, Main și Rin, de la Constanța până la Rotterdam.',
      en: 'We offer a complete package of services for inland water transport, containerised or conventional, on the Danube, Main and Rhine, from Constanța up to Rotterdam.',
    },
    blocks: {
      ro: [
        { h: 'Ce se transportă pe fluviu', p: ['Uzuale pentru transportul fluvial sunt mărfurile în vrac (cereale și minereuri), mărfurile generale și chiar containerele maritime.', 'În plus, mărfurile agabaritice, pentru care soluțiile rutiere sunt dificile și costisitoare, pot fi transportate cu ușurință pe apă, dacă originea și destinația permit accesul facil către căile navigabile.', 'Avantajele principale față de transportul rutier și feroviar sunt, ca la transportul maritim, volumul mare de încărcare și prețul mic de transport.'] },
        { h: 'Barje', p: ['În funcție de specificul mărfurilor, se pot folosi următoarele mijloace de transport sau combinații între ele:'], list: ['barje descoperite (șlepuri)', 'barje acoperite (închise)', 'barje autopropulsate', 'barje tip tanc'], after: 'Pentru loturi mai mari de marfă se pot forma convoaie de 6–9 barje, cu capacități de până la 10.000 de tone.' },
      ],
      en: [
        { h: 'What travels by river', p: ['Commonly carried by river are bulk shipments (grain, ore), general cargo and even containers.', 'Oversized goods, for which road transport is difficult and therefore expensive, can be easily carried by water if the origin and destination allow easy access to inland waterways.', 'The main advantages compared with road and rail transport are, as at sea, high loading volumes and a low transport price.'] },
        { h: 'Barges', p: ['Depending on the goods, the following means of transport or combinations of them can be used:'], list: ['open barges', 'covered barges', 'self-propelled barges', 'tank barges'], after: 'For larger volumes, convoys of 6–9 barges can be formed, with capacities of up to 10,000 tonnes.' },
      ],
    },
  },
  {
    id: 'road',
    photo: 'road',
    small: 'roadSmall',
    short: {
      ro: 'Intern și internațional, în grupaj sau cu camion complet: Europa, țările CSI, Turcia și nordul Irakului. Confirmați destinația la telefon.',
      en: 'Domestic and international, groupage or full truck: Europe, the CIS countries, Turkey and northern Iraq. Please confirm the destination by phone.',
    },
    lead: {
      ro: 'Asigurăm servicii de transport rutier intern și internațional, în sistem de grupaj sau camion complet.',
      en: 'We provide domestic and international road transport, for small parcels of cargo or full truck loads.',
    },
    blocks: {
      ro: [
        { h: 'Unde transportăm', rows: [['Europa', 'toate țările'], ['CSI', 'Armenia, Azerbaidjan, Belarus, Kazahstan, Kârgâzstan, Moldova, Rusia, Tadjikistan, Turkmenistan, Ucraina și Uzbekistan'], ['Alte destinații', 'Turcia și nordul Irakului']], after: 'Sunați-⁠ne pentru a confirma destinația înainte de a pregăti marfa.' },
        { h: 'Cu ce transportăm', p: ['Folosim mijloace de transport diferite, în funcție de tipul și caracteristicile mărfii și de destinația finală:'], list: ['de la van-uri de 1,5 tone până la camioane de 24 de tone', 'camioane pentru transportul containerelor maritime', 'cisterne pentru mărfuri lichide', 'camioane agreate pentru mărfuri periculoase (ADR)', 'trailere pentru mărfuri agabaritice'] },
        { h: 'Transporturi agabaritice', p: ['Asigurăm servicii de escortă omologate și autorizate de către CNADNR (Compania Națională de Autostrăzi și Drumuri Naționale din România) și ARR (Autoritatea Rutieră Română), cu personal calificat. Ne ocupăm de obținerea autorizațiilor de transport.', 'Cereți autorizațiile valabile împreună cu oferta.'] },
        { h: 'Avantaje', list: ['mobilitate: poate fi folosit, în funcție de vreme, pe orice fel de drum', 'livrare rapidă, fără manipulările speciale necesare la vagoanele de marfă', 'pregătire ușoară pentru încărcare, fără costuri suplimentare'] },
      ],
      en: [
        { h: 'Where we deliver', rows: [['Europe', 'all countries'], ['CIS', 'Armenia, Azerbaijan, Belarus, Kazakhstan, Kyrgyzstan, Moldova, Russia, Tajikistan, Turkmenistan, Ukraine and Uzbekistan'], ['Other destinations', 'Turkey and northern Iraq']], after: 'Please call us to confirm the destination before you prepare the cargo.' },
        { h: 'Vehicles', p: ['We use a wide range of vehicles, based on the type of commodity, its volume and the final destination:'], list: ['from 1.5-tonne vans up to 24-tonne trucks', 'container chassis trucks', 'tankers for liquid cargo', 'approved trucks for dangerous goods (ADR)', 'trailers for oversized cargo'] },
        { h: 'Oversized cargo', p: ['We provide escort services approved and authorised by CNADNR (the National Company of Motorways and National Roads of Romania) and ARR (the Romanian Road Authority), with qualified personnel. We also handle the transport permits.', 'Ask for the authorisations valid now together with your quote.'] },
        { h: 'Advantages', list: ['mobility: depending on the weather, it can be used on any kind of road', 'fast delivery, without the special handling that railcars need', 'easy preparation for loading, without additional cost'] },
      ],
    },
  },
  {
    id: 'air',
    photo: 'air',
    small: 'airSmall',
    short: {
      ro: 'Cel mai rapid mod de livrare, pentru mărfuri cu greutate și volum reduse, perisabile sau urgente.',
      en: 'The fastest way of delivery, for cargo of small weight and volume, perishable or urgent.',
    },
    lead: {
      ro: 'Transportul aerian este cel mai rapid mod de livrare. Este folosit în general pentru mărfuri cu greutate și volum reduse, care trebuie livrate repede.',
      en: 'Air transport is the fastest way of delivery. It is generally used for cargo of small weight and volume that needs to arrive quickly.',
    },
    blocks: {
      ro: [
        { h: 'Când se folosește', list: ['pentru marfă perisabilă', 'pentru livrări urgente', 'pentru destinații cu acces dificil prin orice alt mijloc de transport'], after: 'În funcție de specificul mărfurilor, vă oferim cea mai bună soluție pentru o expediere promptă și în siguranță, într-⁠un timp de tranzit cât mai scurt.' },
        { h: 'Din poartă în poartă', p: ['În completarea serviciului aerian, pentru o livrare door to door asigurăm:'], list: ['transport rutier către și dinspre aeroport', 'formalități vamale de export și import', 'manipulare și depozitare', 'asigurarea mărfii pe perioada transportului'] },
      ],
      en: [
        { h: 'When to use it', list: ['for perishable cargo', 'for urgent deliveries', 'for places that are difficult to reach by other means of transport'], after: 'Depending on the goods, we offer the best solution for prompt and safe shipping, in the shortest transit time.' },
        { h: 'Door to door', p: ['In addition to the air service, for a door to door delivery we provide:'], list: ['transport to and from the airport', 'customs formalities for export and import', 'handling and storage', 'cargo insurance'] },
      ],
    },
  },
  {
    id: 'rail',
    photo: 'rail',
    small: 'railSmall',
    short: {
      ro: 'Național și internațional, în vagoane izolate, grupuri de vagoane sau trenuri complete, cu până la 50 de tone pe vagon.',
      en: 'Domestic and international, in single railcars, groups of railcars or full trains, with up to 50 tonnes per railcar.',
    },
    lead: {
      ro: 'Asigurăm servicii de transport feroviar național și internațional, în vagoane izolate, grupuri de vagoane sau trenuri complete.',
      en: 'We provide domestic and international rail transport, in single railcars, groups of railcars or full train loads.',
    },
    blocks: {
      ro: [
        { h: 'Mărfuri și destinații', rows: [['Mărfuri', 'generale, în vrac, utilaje industriale, agabaritice, containere, produse lichide chimice și alimentare'], ['Relații', 'Europa de Est și de Vest, țările din CSI, Orientul Apropiat, Mijlociu și Îndepărtat']] },
        { h: 'Avantaje', list: ['livrare chiar și în condiții de iarnă, în zone greu accesibile traficului rutier', 'capacitate de încărcare pe unitate mai mare decât la transportul auto: până la 50 de tone pe vagon', 'risc de avarie scăzut în comparație cu alte modalități de transport'] },
      ],
      en: [
        { h: 'Goods and destinations', rows: [['Goods', 'general, bulk, industrial machinery, oversized cargo, containers, liquid chemicals and food'], ['Areas', 'Eastern and Western Europe, the CIS countries, the Near, Middle and Far East']] },
        { h: 'Advantages', list: ['delivery even in winter, in areas that road traffic can hardly reach', 'a higher load capacity per unit than by truck: up to 50 tonnes per railcar', 'a lower risk of damage compared with other means of transport'] },
      ],
    },
  },
  {
    id: 'related',
    small: 'relatedSmall',
    short: {
      ro: 'Formalități vamale, manipulare, depozitare, inspecție, amarare și asigurare marfă.',
      en: 'Customs formalities, handling, storage, inspection, lashing and cargo insurance.',
    },
    lead: {
      ro: 'În majoritatea cazurilor de transport, mai ales în traficul internațional, apar operațiuni suplimentare, strict necesare bunului mers al transportului. Vă oferim o paletă largă de servicii conexe.',
      en: 'In most transport services, and especially in international traffic, additional operations are required for the smooth passage of cargo. We offer a wide range of related services.',
    },
    blocks: {
      ro: [
        { h: 'Vamă, inspecție și asigurare', list: ['formalități vamale de import, export și tranzit', 'servicii de inspecție marfă', 'servicii de asigurare marfă'] },
        { h: 'Depozitare și manipulare', list: ['operațiuni în magazii acoperite sau pe platforme libere, pentru marfă paletată și nepaletată: descărcare, încărcare, transbord, depozitare, sortare, paletare, înfoliere', 'amarare marfă în port sau la depozitul furnizorului', 'transbord și depozitare marfă refrigerată'] },
        { h: 'Zona liberă', list: ['operațiuni cu mărfuri în zona liberă, sub supraveghere vamală', 'suport în obținerea de licențe, autorizații și permise de lucru în zona liberă'] },
        { h: 'Nave, barje și macarale', list: ['încărcare și descărcare de nave maritime sau fluviale', 'transbord direct sau indirect din barje în nave maritime și din nave maritime în barje', 'încărcare și descărcare de mărfuri agabaritice cu macarale în tandem sau macarale grele de până la 1000 de tone sarcină'] },
      ],
      en: [
        { h: 'Customs, survey and insurance', list: ['customs formalities: import, export and transit declarations', 'survey services', 'insurance services'] },
        { h: 'Storage and handling', list: ['operations in covered warehouses or on open platforms, for palletised and unpalletised cargo: loading, unloading, transshipment, storage, sorting, palletising, wrapping', 'lashing in port or at the supplier’s premises', 'transshipment and storage of refrigerated cargo'] },
        { h: 'Free zone', list: ['cargo operations in the free zone, under customs supervision', 'support in obtaining licences, authorisations and working permits in the free zone'] },
        { h: 'Ships, barges and cranes', list: ['loading and discharging of sea-going and river vessels', 'direct or indirect transshipment from barge to vessel and from vessel to barge', 'loading and discharging of oversized cargo with tandem cranes or heavy cranes of up to 1000 tonnes payload'] },
      ],
    },
  },
]

/** The home page table: what each service page says it carries. */
type Mode = 'sea' | 'river' | 'road' | 'rail' | 'air'
export const cargo: { name: Record<Lang, string>; note?: Record<Lang, string>; modes: Mode[] }[] = [
  { name: { ro: 'Containere', en: 'Containers' }, modes: ['sea', 'river', 'road', 'rail'] },
  { name: { ro: 'Mărfuri în vrac', en: 'Bulk cargo' }, note: { ro: 'cereale, minereuri', en: 'grain, ore' }, modes: ['sea', 'river', 'rail'] },
  { name: { ro: 'Mărfuri lichide', en: 'Liquid cargo' }, note: { ro: 'nave și barje tanc, cisterne, vagoane', en: 'tankers, tank barges, tank trucks, railcars' }, modes: ['sea', 'river', 'road', 'rail'] },
  { name: { ro: 'Mărfuri agabaritice', en: 'Oversized cargo' }, note: { ro: 'pe șosea, cu escortă și autorizații', en: 'by road, with escort and permits' }, modes: ['sea', 'river', 'road', 'rail'] },
  { name: { ro: 'Mărfuri periculoase', en: 'Dangerous goods' }, note: { ro: 'IMO și ADR', en: 'IMO and ADR' }, modes: ['sea', 'road'] },
  { name: { ro: 'Mărfuri refrigerate', en: 'Refrigerated cargo' }, note: { ro: 'containere Reefer', en: 'Reefer containers' }, modes: ['sea'] },
  { name: { ro: 'Loturi mici', en: 'Small lots' }, note: { ro: 'grupaj pe mare și pe șosea', en: 'groupage by sea and road' }, modes: ['sea', 'road', 'air'] },
  { name: { ro: 'Mărfuri perisabile sau urgente', en: 'Perishable or urgent goods' }, modes: ['air'] },
]
export const modeOrder: Mode[] = ['sea', 'river', 'road', 'rail', 'air']
