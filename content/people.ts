import type { Text } from '@/site/routes'

const portrait = (file: string) => `https://www.marosme.ro/tarsulat/${file}.jpg`

/** The Hungarian section, in the order of its company page. Portraits stay on the official website (150 x 200). */
export type Member = { name: string; role: Text; photo?: string }
export const hungarian: { name: Text; members: Member[] }[] = [
  {
    name: { ro: 'Conducere', hu: 'Vezetőség' },
    members: [
      { name: 'Moldován-Horváth István', role: { ro: 'director', hu: 'igazgató' }, photo: portrait('13') },
    ],
  },
  {
    name: { ro: 'Corpul de dans', hu: 'Tánckar' },
    members: [
      { name: 'Kásler Magda', role: { ro: 'conducerea corpului de dans', hu: 'tánckarvezető' }, photo: portrait('29') },
      { name: 'Kovács Szabolcs Zoltán', role: { ro: 'conducerea corpului de dans', hu: 'tánckarvezető' }, photo: portrait('30') },
      { name: 'Bartha Szabolcs Árpád', role: { ro: '', hu: '' }, photo: portrait('14') },
      { name: 'Biró Nimród Olivér', role: { ro: '', hu: '' }, photo: portrait('18') },
      { name: 'Biró Szabolcs Barna', role: { ro: '', hu: '' }, photo: portrait('77') },
      { name: 'Boér Timea', role: { ro: '', hu: '' }, photo: portrait('16') },
      { name: 'Duka Szabolcs Attila', role: { ro: '', hu: '' }, photo: portrait('19') },
      { name: 'Erhardt Janka-Sára', role: { ro: '', hu: '' } },
      { name: 'Fall Szabolcs', role: { ro: '', hu: '' }, photo: portrait('97') },
      { name: 'Farkas Beáta', role: { ro: '', hu: '' }, photo: portrait('81') },
      { name: 'Ferencz Piroska Erika', role: { ro: '', hu: '' }, photo: portrait('23') },
      { name: 'Füzesi Henrietta Hajnalka', role: { ro: '', hu: '' }, photo: portrait('79') },
      { name: 'Füzesi Nándor Albert', role: { ro: '', hu: '' }, photo: portrait('61') },
      { name: 'Gagyi Orsolya', role: { ro: '', hu: '' }, photo: portrait('72') },
      { name: 'György Károly', role: { ro: '', hu: '' }, photo: portrait('27') },
      { name: 'Nagy Gabriella', role: { ro: '', hu: '' }, photo: portrait('96') },
      { name: 'Ötvös Orsolya Tünde', role: { ro: '', hu: '' }, photo: portrait('57') },
      { name: 'Pitho Orsolya', role: { ro: '', hu: '' }, photo: portrait('64') },
      { name: 'Szántó Adél Melinda', role: { ro: '', hu: '' }, photo: portrait('33') },
      { name: 'Szász Nóra Violeta', role: { ro: '', hu: '' }, photo: portrait('17') },
      { name: 'Szász Róbert Attila', role: { ro: '', hu: '' }, photo: portrait('37') },
      { name: 'Szép Lóránd-Árpád', role: { ro: '', hu: '' }, photo: portrait('103') },
      { name: 'Török Attila', role: { ro: '', hu: '' }, photo: portrait('39') },
      { name: 'Török László', role: { ro: '', hu: '' }, photo: portrait('38') },
      { name: 'Török Réka Ágota', role: { ro: '', hu: '' }, photo: portrait('36') },
      { name: 'Törzsök Zsuzsánna', role: { ro: '', hu: '' }, photo: portrait('82') },
    ],
  },
  {
    name: { ro: 'Orchestra', hu: 'Zenekar' },
    members: [
      { name: 'Moldován-Horváth István', role: { ro: 'conducerea orchestrei', hu: 'zenekarvezető' }, photo: portrait('45') },
      { name: 'Bakos Barna Attila', role: { ro: '', hu: '' }, photo: portrait('41') },
      { name: 'Ficzus László', role: { ro: '', hu: '' }, photo: portrait('67') },
      { name: 'Gyárfás Róbert', role: { ro: '', hu: '' }, photo: portrait('44') },
      { name: 'Kisfaludi János', role: { ro: '', hu: '' }, photo: portrait('65') },
    ],
  },
  {
    name: { ro: 'Birou', hu: 'Iroda' },
    members: [
      { name: 'Galacsik Éva', role: { ro: 'evidența inventarului', hu: 'leltárfelelős' }, photo: portrait('91') },
      { name: 'Győri Kinga', role: { ro: 'consilier artistic', hu: 'művészeti tanácsadó' }, photo: portrait('104') },
      { name: 'Péterfi Adrienn', role: { ro: 'referent', hu: 'referens' }, photo: portrait('98') },
      { name: 'Tamási Tünde', role: { ro: 'casieră bilete', hu: 'jegypénztáros' }, photo: portrait('92') },
    ],
  },
  {
    name: { ro: 'Personal administrativ și tehnic', hu: 'Adminisztratív és műszaki személyzet' },
    members: [
      { name: 'Kovács Erika', role: { ro: 'garderobieră', hu: 'ruhatáros' } },
      { name: 'Kovács Vince', role: { ro: 'muncitor de scenă', hu: 'színpadépítő munkás' }, photo: portrait('99') },
      { name: 'Pécsi Barna', role: { ro: 'șofer', hu: 'gépkocsivezető' }, photo: portrait('56') },
      { name: 'Szász Rozália', role: { ro: 'garderobieră', hu: 'ruhatáros' }, photo: portrait('47') },
      { name: 'Szőlősi Árpád', role: { ro: 'muncitor de scenă', hu: 'színpadépítő munkás' }, photo: portrait('85') },
    ],
  },
]

const portraitRo = (file: string) => `https://ansamblulmuresul.ro/img/${file}.jpg`

/** The Romanian section, names and portraits (100 x 150) from the company page of ansamblulmuresul.ro. Its date is not given: it names a director "2010-2024". */
export const romanianSection: { name: Text; members: Member[] }[] = [
  {
    name: { ro: 'Soliști vocali', hu: 'Énekes szólisták' },
    members: [
      { name: 'Dorina Grad', role: { ro: '', hu: '' }, photo: portraitRo('grad') },
      { name: 'Dorina Oprea', role: { ro: '', hu: '' }, photo: portraitRo('oprea') },
      { name: 'Leontina Pop', role: { ro: '', hu: '' }, photo: portraitRo('pop') },
      { name: 'Maria Sântean Faghiura', role: { ro: '', hu: '' }, photo: portraitRo('mfaghiura') },
    ],
  },
  {
    name: { ro: 'Corpul de dans', hu: 'Tánckar' },
    members: [
      { name: 'Petru Aștelean', role: { ro: '', hu: '' }, photo: portraitRo('astelean') },
      { name: 'Rodica Maria Botîrcă', role: { ro: '', hu: '' }, photo: portraitRo('botirca') },
      { name: 'Cornelia Cîmpian', role: { ro: '', hu: '' }, photo: portraitRo('cimpian') },
      { name: 'Silviu Cîrcu', role: { ro: '', hu: '' }, photo: portraitRo('circu') },
      { name: 'Carmen Crișan', role: { ro: '', hu: '' }, photo: portraitRo('crisan') },
      { name: 'Raluca Maria Faghiura', role: { ro: '', hu: '' }, photo: portraitRo('faghiura') },
      { name: 'Cristian Farcas', role: { ro: '', hu: '' }, photo: portraitRo('farcas') },
      { name: 'Irina Florea', role: { ro: '', hu: '' }, photo: portraitRo('florea') },
      { name: 'Ioan Doru Gherasim', role: { ro: '', hu: '' }, photo: portraitRo('gherasim') },
      { name: 'Rodica Maria Gherendi', role: { ro: '', hu: '' }, photo: portraitRo('gherendi') },
      { name: 'Ramona Maier', role: { ro: '', hu: '' }, photo: portraitRo('maier') },
      { name: 'Cornelia Mihaly', role: { ro: '', hu: '' }, photo: portraitRo('mihaly') },
      { name: 'Florin Minișan', role: { ro: '', hu: '' }, photo: portraitRo('minisan') },
      { name: 'Ioan Marius Pop', role: { ro: '', hu: '' }, photo: portraitRo('ipop') },
      { name: 'Lucia Florentina Rat', role: { ro: '', hu: '' }, photo: portraitRo('rat') },
      { name: 'Larisa Andreea Trifu', role: { ro: '', hu: '' }, photo: portraitRo('trifu') },
    ],
  },
  {
    name: { ro: 'Orchestra', hu: 'Zenekar' },
    members: [
      { name: 'Florin Cismaș', role: { ro: '', hu: '' }, photo: portraitRo('cismas') },
      { name: 'Remus Faghiură', role: { ro: '', hu: '' }, photo: portraitRo('rfaghiura') },
      { name: 'Tibor Gondos', role: { ro: '', hu: '' }, photo: portraitRo('gondos') },
      { name: 'Tünde Graf', role: { ro: '', hu: '' }, photo: portraitRo('graf') },
      { name: 'József Gyárfás', role: { ro: '', hu: '' }, photo: portraitRo('gyarfas') },
      { name: 'Lucian Molnar', role: { ro: '', hu: '' }, photo: portraitRo('molnar') },
      { name: 'Béla Rácz', role: { ro: '', hu: '' }, photo: portraitRo('racz') },
      { name: 'Marcel Râmbă', role: { ro: '', hu: '' }, photo: portraitRo('ramba') },
      { name: 'Viorel Reghian', role: { ro: '', hu: '' }, photo: portraitRo('reghian') },
      { name: 'Gyula Vidám', role: { ro: '', hu: '' }, photo: portraitRo('vidam') },
    ],
  },
  {
    name: { ro: 'Organizare și personal tehnic', hu: 'Szervezés és műszaki személyzet' },
    members: [
      { name: 'Aurel Mailat', role: { ro: 'organizator', hu: 'szervező' }, photo: portraitRo('mailat') },
      { name: 'Elena Silvășan', role: { ro: 'contabilă', hu: 'könyvelő' }, photo: portraitRo('esilvasan') },
      { name: 'Florean Vultur', role: { ro: 'muncitor de scenă', hu: 'színpadi munkás' }, photo: portraitRo('vultur') },
    ],
  },
]

/** Choreographers' page of the Hungarian website, shortened. */
export const choreographers: { name: string; photo: { src: string; width: number; height: number }; bio: Record<'ro' | 'hu', string[]>; works: [string, string][] }[] = [
  {
    name: 'Juhász Zsolt',
    photo: { src: 'https://www.marosme.ro/images/juhasz.jpg', width: 151, height: 200 },
    bio: {
      ro: ['S-a născut la Szeged, în 1967. A fost solist și coregraf al Ansamblului Duna, pe care îl conduce din 2007. Din 1999 este coregraful principal al atelierului Duna Táncműhely.', 'Premiul „Harangozó Gyula” (2003), Premiul „Imre Zoltán” (2006).'],
      hu: ['Született: Szeged, 1967. november 1. 1992-től a Duna Művészegyüttes szólótáncosa, koreográfusa, 2007-től vezetője. 1999-től a Duna Táncműhely vezető koreográfusa.', 'Harangozó Gyula-díj (2003), Imre Zoltán-díj (2006), a Magyar Köztársasági Érdemrend lovagkeresztje (2007).'],
    },
    works: [['Válogatás Magyarország legszebb táncaiból', '2000'], ['Vannak vidékek', '2012'], ['Fekete piros', '2013'], ['Valaki jár a fák hegyén', '2018']],
  },
  {
    name: 'Novák Ferenc',
    photo: { src: 'https://www.marosme.ro/images/novak.jpg', width: 150, height: 200 },
    bio: {
      ro: ['Coregraf, regizor și etnograf, născut la Aiud în 1931. A întemeiat ansamblul „Bihari János” și a fost, din 1983, directorul artistic al Ansamblului Honvéd.', 'Premiul „Erkel Ferenc” (1975), Premiul Kossuth (1993).'],
      hu: ['Nagyenyeden született 1931. március 27-én. Koreográfus, rendező, etnográfus. Megalapította a Bihari János Táncegyüttest, 1983-tól a Honvéd Együttes művészeti igazgatója volt.', 'Erkel Ferenc-díj (1975), Kossuth-díj (1993), Magyar Örökség díj (1999).'],
    },
    works: [['Kőműves Kelemen', '2009'], ['János vitéz', '2011'], ['Rendhagyó történelemóra', '2013'], ['Valaki jár a fák hegyén', '2018']],
  },
  {
    name: 'Varga János',
    photo: { src: 'https://www.marosme.ro/images/varga.jpg', width: 150, height: 200 },
    bio: {
      ro: ['S-a născut la Celldömölk, în 1959. Conduce din 1992 Ansamblul Zala și Festivalul de dans de cameră din Zala. În Transilvania conduce tabere de dans popular la Voivodeni și la Șilea Nirajului.'],
      hu: ['Celldömölkön született 1959-ben. 1992-től a Zala Táncegyüttes vezetője, a Zalai Kamaratánc Fesztivál és a Kárpát-medencei verbunkverseny vezetője. Nyári néptánctáborokat vezet Vajdaszentiványon és Nyárádselyében.'],
    },
    works: [['Ide lábam, ne tova…', '1998'], ['Édes kicsi Jézusunk', '2006'], ['Mátyás király álruhái', '2007'], ['A víz szalad, a kő marad', '2008'], ['Szem látta, szív szerette', '2009'], ['Imádság háború után', '2013'], ['Szép piros hajnalban', '2015'], ['Itt a farsang, áll a bál', '2015'], ['Szép Palkó', '2017'], ['Ha te tudnád, amit én…', '2017'], ['Tegnap a Gyimesbe jártam…', '2017'], ['Kicsi Svejk háborúja', '2018'], ['Újraélt figurák', '2018']],
  },
  {
    name: 'Könczei Árpád',
    photo: { src: 'https://www.marosme.ro/images/konczei.jpg', width: 150, height: 200 },
    bio: {
      ro: ['Compozitor și coregraf, născut în 1959, absolvent al Conservatorului din Cluj. A condus artistic Ansamblul Háromszék din Sfântu Gheorghe, înființat în 1990, și a lucrat șaptesprezece ani ca redactor la Duna Televízió.'],
      hu: ['1959. január 16-án született, Kolozsváron végzett zenekonzervatóriumot. Az 1990-ben alakult Háromszék Táncegyüttes művészeti vezetője, 1992-től 1995-ig igazgatója volt, majd tizenhét évig a Duna Televízió szerkesztője.'],
    },
    works: [['Sodrásban', '1998, 2008'], ['Táncok Küküllőmentéről', '1999'], ['Kalotaszeg', '2002'], ['Fehérlófia', '2003'], ['Most múlik', '2016'], ['Sárga rózsa', '2023']],
  },
  {
    name: 'Sára Ferenc',
    photo: { src: 'https://www.marosme.ro/images/sara.png', width: 293, height: 368 },
    bio: {
      ro: ['Coregraf și cercetător al dansului și al muzicii populare, născut la Budapesta în 1961. La începutul anilor nouăzeci s-a mutat în Ghimeș, iar între 1995 și 1997 a condus artistic Ansamblul Hargita.'],
      hu: ['Koreográfus, néptánc- és népzenekutató, 1961-ben született Budapesten. A kilencvenes évek elején a Gyimesbe költözött, 1995–1997 között a Hargita Nemzeti Székely Népi Együttes művészeti vezetője volt.'],
    },
    works: [['Tegnap a Gyimesbe jártam…', '2017']],
  },
]
