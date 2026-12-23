import { official } from './company'
import { photos, type Photo } from './photos'

export type Block = {
  h: string
  id?: string
  p?: string[]
  ul?: string[]
  /** Pairs shown as a small table: name, value. */
  dl?: [string, string][]
  after?: string
}
export type Service = {
  slug: string
  /** Short name for menus and lists. */
  name: string
  title: string
  line: string
  lead: string
  photo?: Photo
  plan?: 'grupaj' | 'complet' | 'express'
  more?: Photo[]
  blocks: Block[]
  source: string
}

const EUROPE = 'Portugalia, Spania, Franța, Anglia, Belgia, Olanda, Germania, Danemarca, Suedia, Norvegia, Finlanda, Lituania, Letonia, Estonia, Italia, Elveția, Austria, Cehia, Slovacia, Polonia, Ungaria, Bulgaria, Slovenia, Croația, Serbia, Turcia'
const CHECK = 'Transporturile se fac în baza convențiilor internaționale CMR / TIR, în limita camioanelor disponibile. Confirmați ruta când cereți oferta.'
const s = (path: string) => official(`Transport-marfa-rapid_${path}.html`)

export const services: Service[] = [
  {
    slug: 'marfuri-generale',
    name: 'Mărfuri generale',
    title: 'Transport rutier pentru mărfuri generale',
    line: 'Prelate, dube, platforme și trailere, în țară și în Europa',
    lead: 'Transportăm marfă la export, la import și în țară, de la grupaje mici până la încărcături de ordinul tonelor.',
    photo: photos.krone,
    blocks: [
      {
        h: 'Camioane după marfă',
        p: ['Avem mai multe tipuri de caroserii și trimitem camionul potrivit la locul de încărcare indicat de dvs., în România sau oriunde în Europa.'],
        ul: ['camioane cu prelată', 'dube închise', 'platforme', 'trailere de capacități diverse'],
      },
      {
        h: 'Țări',
        p: [`${EUROPE}, Ucraina, Rusia, Moldova, Armenia, Georgia, Kazahstan, Turkmenistan și Uzbekistan.`],
        after: 'Transporturile se fac în baza convențiilor internaționale CMR / TIR și a unei comenzi-contract confirmate de ambele părți. Confirmați ruta când cereți oferta.',
      },
      {
        h: 'Transport intern',
        p: ['Preluăm și livrăm marfă în toate județele României, la grupaj, cu camion complet sau în regim expres, în limita posibilităților noastre și ale partenerilor.'],
      },
      {
        h: 'Mutări și efecte personale',
        id: 'mutari',
        p: [
          'Transportăm mobilă și bunuri personale din ușă în ușă, în țară și în spațiul european, atât pentru persoane fizice, cât și pentru firme de relocare.',
          'Pregătiți lista obiectelor (de exemplu frigider, bibliotecă, autoturism) și numărul de colete.',
        ],
      },
    ],
    source: s('Transport-international-rutier-pentru-marfuri-generale_99'),
  },
  {
    slug: 'camion-complet-ftl',
    name: 'Camion complet (FTL)',
    title: 'Transport cu camion complet (FTL)',
    line: 'Un camion doar pentru marfa dvs., direct la destinație',
    lead: 'Camionul face o cursă dedicată: încarcă doar marfa dvs. și merge direct de la punctul de încărcare la cel de descărcare.',
    plan: 'complet',
    photo: photos.row,
    blocks: [
      {
        h: 'Când se potrivește',
        p: [
          'Transportul complet, sau exclusiv, înseamnă că folosiți singur camionul, chiar dacă marfa nu îi ocupă toată capacitatea.',
          'Față de grupaj, câștigați timp: marfa ajunge mai repede, fără opriri pentru alți clienți.',
        ],
      },
      { h: 'Ce transportăm', p: ['Mărfuri generale și mărfuri periculoase (ADR), cu camioane de diverse capacități și caroserii.'] },
      {
        h: 'Țări',
        p: [`${EUROPE}, Ucraina, Rusia, Moldova, Kazahstan, Turkmenistan, Kirghizstan, Armenia și Georgia.`, 'În țară, transportăm din și către toate județele.'],
        after: CHECK,
      },
    ],
    source: s('Transport-auto-rutier-in-regim-de-camion--complet---FTL---full-truck-load--_100'),
  },
  {
    slug: 'grupaj-ltl',
    name: 'Grupaj (LTL)',
    title: 'Transport de marfă la grupaj (LTL)',
    line: 'Paleți, cutii sau colete, alături de marfa altor clienți',
    lead: 'Pentru o cantitate mai mică decât un camion complet: marfa dvs. călătorește cu marfa altor clienți, la un cost mai redus.',
    plan: 'grupaj',
    photo: photos.insideTwo,
    blocks: [
      {
        h: 'Direct pe camion',
        p: ['De regulă, încărcăm grupajul direct pe camion. Când nu se poate, folosim grupajul clasic, prin centre logistice.'],
        ul: ['termene de livrare mai scurte decât prin centre logistice', 'mai puține încărcări și descărcări', 'costuri mai mici'],
      },
      {
        h: 'Ce puteți trimite',
        p: ['Paleți, cutii, baloți sau colete de dimensiuni diverse, mărfuri generale sau ADR. Un europalet are 120 × 80 cm la bază.'],
      },
      {
        h: 'Cât durează',
        p: ['Grupajul este mai lent decât transportul complet, pentru că marfa se strânge din mai multe locuri și se descarcă în mai multe locuri. Termenul publicat în februarie 2016 este de 3–7 zile; cereți termenul actual pentru ruta dvs.'],
      },
      {
        h: 'Țări',
        p: [
          'Portugalia, Spania, Franța, Anglia, Belgia, Olanda, Germania, Danemarca, Suedia, Norvegia, Finlanda, Lituania, Letonia, Estonia, Italia, Elveția, Austria, Cehia, Slovacia, Polonia, Ungaria, Bulgaria, Slovenia și Turcia, plus toate județele României.',
          'Pentru Serbia, Croația, Bosnia, Rusia, Ucraina, Azerbaidjan, Iran, Kazahstan și Turkmenistan, întrebați întâi dacă se poate face grupaj.',
        ],
        after: CHECK,
      },
    ],
    source: s('Transport-rutier-auto-de-marfa-la-grupaj----LTL---less-than-truck-load-_101'),
  },
  {
    slug: 'express',
    name: 'Express și dedicat',
    title: 'Transport express și dedicat',
    line: 'Marfă urgentă, cu mașini mici și doi șoferi la nevoie',
    lead: 'Pentru marfă urgentă: mașini mici, rezervate doar pentru dvs., cu doi șoferi atunci când termenul o cere.',
    plan: 'express',
    blocks: [
      {
        h: 'Cât durează',
        p: ['Între 24 și 48 de ore pentru aproape orice destinație, termen publicat în august 2017. Confirmați⁠-⁠l pentru ruta dvs. când comandați.'],
      },
      {
        h: 'Mașini',
        dl: [
          ['Sprinter', 'sarcină utilă 1,5 t, între 1 și 8 paleți'],
          ['Autoutilitară cu prelată', 'între 8 și 10 paleți'],
          ['Mașini echipate special', 'pentru textile pe umerașe sau pentru mărfuri ADR'],
        ],
      },
      {
        h: 'Cum lucrăm',
        ul: [
          'încărcăm paleți sau marfă direct pe podea',
          'livrăm din ușă în ușă sau în depozitul nostru de tranzit',
          'la cerere, sigilăm mașina și trecem seria sigiliului pe CMR',
          'taxăm un singur sens',
        ],
      },
    ],
    source: s('Transport-cu-masini-specializate-in-regim-de-express-_123'),
  },
  {
    slug: 'containere',
    name: 'Containere, naval și rutier',
    title: 'Transport naval și rutier de containere',
    line: 'Container complet (FCL) sau grupaj în container (LCL)',
    lead: 'Aducem și trimitem marfă în containere, complet (FCL) sau la grupaj (LCL), din ușă în ușă, din port în port sau din ușă în port.',
    blocks: [
      {
        h: 'Tipuri de containere',
        ul: ['standard de 20′, 40′ și 45′', 'Flat Rack, Open Top și platforme, pentru marfă agabaritică', 'Reefer, pentru marfă congelată'],
        after: 'Containerele pleacă pe liniile maritime care au expedieri săptămânale din și către porturile lumii.',
      },
      {
        h: 'Import la grupaj din Asia',
        p: [
          'Marfa se adună în containere la partenerii din Shanghai și Hong Kong și ajunge la Constanța. Acolo se împarte, se vămuiește și se livrează direct la dvs.',
          'La cerere, vămuirea se poate face și la București sau în alt oraș.',
          'Preluăm grupaje din porturi din China, Hong Kong, Coreea, Singapore, Taiwan, Japonia, Malaysia, Indonezia, Thailanda, Vietnam, Filipine, Pakistan, Sri Lanka, Bangladesh, Mauritius, India, Emiratele Arabe Unite și Cambodgia.',
        ],
      },
      {
        h: 'America, prin Hamburg',
        p: ['Din SUA, Canada și America de Sud aducem grupaje prin portul Hamburg. La export, marfa se livrează la depozitul din Timișoara, merge cu camionul la Hamburg și se încarcă acolo în containere.'],
      },
      {
        h: 'Transport rutier de containere',
        p: ['Camioane cu platformă de 6 și de 12 metri, cu sau fără macara. Transportăm containere de 20′ și 40′, containere birou, de depozitare, sanitare, de telecomunicații și cisternă.'],
      },
      {
        h: 'Nave, barje și servicii în port',
        p: ['Angajăm nave de tip cargou, vrachier sau tanc, iar pe canalul Dunăre–Marea Neagră și pe Dunăre, barje de la Constanța până la Belgrad.'],
        ul: [
          'transport rutier până în port sau din port, și pentru marfă agabaritică',
          'amararea mărfurilor la bord și stivaj',
          'depozitare în port și în afara lui',
          'manipulare, inclusiv cu macarale speciale',
          'inspecții de calitate și cantitate, prin firme specializate',
          'asistență la formalitățile vamale',
        ],
      },
    ],
    source: s('Transport-naval-de-containere--in-regim-de-container-complet---FCL-sau--in-regim-de-grupaj-marfa-pe-container----LCL_108'),
  },
  {
    slug: 'frigorific',
    name: 'Frigorific, mărfuri perisabile',
    title: 'Transport frigorific pentru mărfuri perisabile',
    line: 'Temperatură controlată, de regulă între −20 și +25 °C',
    lead: 'Transportăm marfă congelată sau refrigerată, în țară și în străinătate, de regulă la temperaturi între −20 și +25 °C.',
    photo: photos.reefer,
    blocks: [
      {
        h: 'Congelat sau refrigerat',
        dl: [
          ['Congelare', '−18 / −20 °C: pește și carne congelate, produse de patiserie'],
          ['Refrigerare', '0…4 °C: pește și carne proaspete, carcase, legume, fructe'],
        ],
        after: 'Transportăm și flori, medicamente sau alte substanțe sensibile la căldură.',
      },
      {
        h: 'Dube frigorifice',
        dl: [
          ['Mici', '1,5 tone sarcină utilă'],
          ['Medii', '3,5 tone sarcină utilă'],
          ['Mari', '20–21 tone sarcină utilă; pe ele se obțin cel mai bine −20 °C'],
        ],
      },
      {
        h: 'Pe drum',
        ul: [
          'diagrame de temperatură',
          'urmărire prin GPS',
          'asigurare CMR',
          'la cerere, echipaj de doi șoferi pentru transporturi urgente',
        ],
      },
    ],
    source: s('Servicii-transport-frigorific-intern-si-international-Bicameral-sau-Unicameral-_118'),
  },
  {
    slug: 'produse-siderurgice',
    name: 'Produse siderurgice',
    title: 'Transport de produse siderurgice',
    line: 'Tablă, role, sârmă, fier beton, profile și țevi',
    lead: 'Transportăm toate tipurile de produse siderurgice, în țară și în străinătate.',
    photo: photos.loading,
    blocks: [
      {
        h: 'Ce transportăm',
        ul: ['tablă plată și tablă groasă', 'role de tablă', 'tablă laminată la rece (LBR)', 'tablă zincată (LBZ)', 'sârmă', 'fier beton și profile metalice', 'țevi de diverse dimensiuni'],
        after: 'Când dimensiunile sau greutatea depășesc limitele obișnuite, organizăm transport agabaritic.',
      },
      {
        h: 'Țări',
        p: [`${EUROPE}, Ucraina, Rusia și Moldova, plus toate județele României.`],
        after: CHECK,
      },
    ],
    source: s('Transport-international-si-intern-de--produse-de-siderurgie_102'),
  },
  {
    slug: 'agabaritic',
    name: 'Agabaritic, greu și special',
    title: 'Transport agabaritic, greu și special',
    line: 'Utilaje, structuri metalice, silozuri, locomotive',
    lead: 'Transportăm utilaje, instalații și structuri care depășesc dimensiunile sau greutatea admise pe șosea, la import, la export și în țară.',
    photo: photos.beams,
    more: [photos.crane, photos.lowbed],
    blocks: [
      {
        h: 'Ce este inclus în preț',
        ul: ['autorizațiile speciale de transport', 'proiectul de transport', 'studiul de traseu', 'escortele civile autorizate', 'escortele de poliție'],
      },
      {
        h: 'Ce transportăm',
        ul: [
          'utilaje agricole: combine, tractoare, semănători',
          'utilaje de construcții: excavatoare, buldozere, automacarale, stații de asfaltare',
          'utilaje industriale: motoare, strunguri, generatoare, foreze',
          'instalații eoliene, silozuri, cilindri și rezervoare',
          'grinzi de beton, hale și structuri metalice',
          'echipamente navale: corpuri de navă, motoare, elice',
        ],
      },
      {
        h: 'Trailere',
        ul: ['extensibile în lungime sau în lățime', 'joase, cu garda mică la sol', 'platforme descoperite', 'modulare, pentru sarcini de până la 50 t și mai mult, prin transportatori parteneri'],
        after: 'Când dimensiunile permit, folosim o platformă deschisă standard, de 13,60 m și 20 t, ca să nu fie nevoie de trailer special.',
      },
      {
        h: 'Locomotive și tramvaie',
        p: ['Transportăm și locomotive și tramvaie. În 18 august 2017 am încărcat la Timișoara, pentru Craiova, o locomotivă de 40 t, lungă de 16 m, lată de 3,2 m și înaltă de 3,35 m.'],
      },
    ],
    source: s('Transport-agabaritic-greu-si-special-cu-acoperire-pe-tot-mapamondul--_104'),
  },
  {
    slug: 'marfuri-periculoase-adr',
    name: 'Mărfuri periculoase (ADR)',
    title: 'Transport de mărfuri periculoase (ADR)',
    line: 'Camion complet sau grupaj, pe rute interne și internaționale',
    lead: 'Transportăm mărfuri periculoase cu camion complet sau la grupaj, în țară și în străinătate, în limita mijloacelor ADR disponibile pe rută.',
    blocks: [
      {
        h: 'Clasele ADR',
        p: ['Clasa marfii o stabilește expeditorul, eventual cu ajutorul producătorului. Treceți⁠-⁠o în cererea de ofertă.'],
        dl: [
          ['1', 'substanțe și obiecte explozive'],
          ['2', 'gaze'],
          ['3', 'lichide inflamabile'],
          ['4.1', 'substanțe solide inflamabile, substanțe autoreactive și explozive desensibilizate solide'],
          ['4.2', 'substanțe care se aprind spontan'],
          ['4.3', 'substanțe care, în contact cu apa, degajă gaze inflamabile'],
          ['5.1', 'substanțe comburante'],
          ['5.2', 'peroxizi organici'],
          ['6.1', 'substanțe toxice'],
          ['6.2', 'substanțe infecțioase'],
          ['7', 'substanțe radioactive'],
          ['8', 'substanțe corosive'],
          ['9', 'substanțe și obiecte periculoase diverse'],
        ],
      },
      {
        h: 'Dotarea camioanelor',
        ul: ['plăci reflectorizante portocalii', 'trusa ADR a șoferului', 'două stingătoare, în cabină și în remorcă', 'triunghiuri de avarie'],
      },
      { h: 'Țări', p: [`${EUROPE}, Ucraina, Rusia, Moldova și România.`], after: CHECK },
    ],
    source: s('Transport-de-marfuri-periculoase--Transport-ADR_105'),
  },
  {
    slug: 'textile',
    name: 'Textile și produse de volum',
    title: 'Transport de textile, confecții și produse ușoare de volum',
    line: 'Dube închise, cu bare pentru umerașe',
    lead: 'Pentru haine, textile și marfă care nu trebuie să stea în ploaie sau în praf folosim dube cu pereți rigizi, complet închise.',
    blocks: [
      {
        h: 'Dubele',
        ul: [
          'au bare pentru umerașele cu haine',
          'se încarcă numai prin ușile din spate',
          'pot lua și marfă generală pe paleți, în saci, cutii sau baloți',
        ],
        after: 'Pentru comenzi mici și urgente există și mașini mici echipate pentru textile pe umerașe.',
      },
    ],
    source: s('Transport-textile-confectii-produse--usoare-si-de-volum_106'),
  },
  {
    slug: 'lichide',
    name: 'Lichide, cu cisterna',
    title: 'Transport de lichide alimentare și ADR',
    line: 'Cisterne auto, vagoane-cisternă și recipiente IBC',
    lead: 'Transportăm lichide alimentare și lichide periculoase (ADR). Spuneți⁠-⁠ne produsul și cantitatea, iar noi vă spunem ce cisternă este disponibilă.',
    photo: photos.volvo,
    blocks: [
      {
        h: 'Vagoane-cisternă',
        dl: [
          ['Pentru floarea-soarelui', '4 osii; se încarcă și se descarcă gravitațional'],
          ['Pentru acid sulfuric', '4 osii; se încarcă gravitațional și se descarcă cu pompa'],
          ['Pentru produse petroliere albe', '4 osii; motorină, benzină și altele; se încarcă și se descarcă gravitațional'],
          ['Pe 2 osii', 'se încarcă și se descarcă gravitațional'],
        ],
      },
      {
        h: 'Recipiente IBC',
        id: 'ibc',
        p: ['Livrăm și în recipiente mari pentru vrac (IBC). Tipul cel mai des folosit are 1.040 de litri; recipientele se pot suprapune.'],
        ul: [
          'produse chimice, inclusiv mărfuri periculoase',
          'ingrediente alimentare lichide, granulate sau pudră, siropuri și melasă',
          'solvenți, detergenți și adezivi',
          'materii prime pentru industrie',
        ],
      },
    ],
    source: s('Transport-de-lichide-alimentare--alimentare-si-ADR-cu-cisterne-auto_107'),
  },
  {
    slug: 'vrac',
    name: 'Mărfuri vrac',
    title: 'Transport de mărfuri vrac',
    line: 'Cereale, fier vechi, granule și pulberi',
    lead: 'Transportăm cereale, deșeu de inox, fier vechi, granule de plastic și mărfuri pulverulente, în țară și în străinătate.',
    photo: photos.bigbags,
    blocks: [
      {
        h: 'Cu ce transportăm',
        dl: [
          ['Bene', 'de la 35–40 m³'],
          ['Podea mișcătoare (walking floor)', 'până la 90 m³; podeaua împinge marfa spre ieșire la descărcare'],
        ],
        after: 'Folosim și semiremorci cu prelată. Taxăm un singur sens sau pe zi, prin închiriere. Marfa are asigurare CMR.',
      },
      {
        h: 'Cereale și furaje',
        p: [
          'Transportăm cereale vrac și în saci mari: floarea-soarelui, grâu, ovăz, soia, rapiță, porumb.',
          'În martie 2016, Direcția Sanitar-Veterinară Timiș ne-a autorizat pentru transportul de furaje, aditivi furajeri și cereale. Cereți autorizația în vigoare când comandați.',
        ],
      },
    ],
    source: s('Transport-Vrac-marfuri-intern-si-international-_109'),
  },
]

/** The two groups of the menu: how the goods travel, and what they are. */
export const HOW = ['camion-complet-ftl', 'grupaj-ltl', 'express', 'marfuri-generale', 'containere']
export const WHAT = ['frigorific', 'produse-siderurgice', 'agabaritic', 'marfuri-periculoase-adr', 'textile', 'lichide', 'vrac']
export const service = (slug: string) => services.find((x) => x.slug === slug)!
export const href = (slug: string) => `/servicii-transport/${slug}`
