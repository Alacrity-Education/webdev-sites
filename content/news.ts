import type { ImageName } from '@content/images'
import type { Text } from '@/site/routes'

const M = 'https://www.marosme.ro'
export const REPORT = 'https://www.cjmures.ro/Documente/Raport_activitate_Ansamblul_2025.pdf'
const news = (id: number, pg = 1) => `${M}/hir_detail.php?id=${id}&pg=${pg}&`

/** Newest first. Hungarian texts are from the ensemble's news pages; Romanian ones are translations. */
export type News = {
  slug: string
  date: string
  title: Text
  image?: { src: string; width: number; height: number; alt: Text; fit?: 'contain' }
  photo?: ImageName
  body: Record<'ro' | 'hu', string[]>
  /** Dated lines, for a programme. */
  programme?: { day: Text; items: Text[] }[]
  show?: string
  source: string
}

export const newsItems: News[] = [
  {
    slug: 'premiera-70-de-ani',
    date: '2026-10-28',
    title: { ro: 'Premieră la 70 de ani: „Ami elválaszt és összeköt”', hu: 'Ami elválaszt és összeköt: bemutató a 70. évfordulón' },
    image: { src: `${M}/hirek/89.jpg`, width: 565, height: 800, alt: { ro: 'Afișul spectacolului: dansatorii în semicerc pe scenă, oglindiți în apă', hu: 'Az előadás plakátja: félkörben álló táncosok, víztükörben' } },
    body: {
      ro: ['Pe 28 octombrie 2026, la împlinirea a 70 de ani de la înființare, secția maghiară a prezentat cel mai nou spectacol, „Ami elválaszt és összeköt”, în regia și coregrafia lui Kocsis Enikő și Fitos Dezső.', 'Spectacolul urmează cursul Mureșului și adună dansurile, melodiile și cântecele comunităților maghiare, românești, săsești și rome din zonă.'],
      hu: ['2026. október 28-án, együttesünk fennállásának 70. évfordulóján mutattuk be az Ami elválaszt és összeköt című legújabb előadásunkat, Kocsis Enikő és Fitos Dezső rendezésében.', 'Az előadás a Maros folyását követve vezeti végig a nézőt azon a tájon, ahol a különböző közösségek hagyományai évszázadok óta egymás mellett élnek, találkoznak és hatnak egymásra.'],
    },
    show: 'ami-elvalaszt-es-osszekot',
    source: news(89),
  },
  {
    slug: 'an-jubiliar',
    date: '2026-09-18',
    title: { ro: 'An jubiliar: ansamblul împlinește 70 de ani', hu: 'Jubileumi év a Maros Művészegyüttesnél' },
    image: { src: `${M}/hirek/88.jpg`, width: 800, height: 740, fit: 'contain', alt: { ro: 'Sigla aniversară cu cifra 70', hu: 'A 70. évforduló jubileumi logója' } },
    body: {
      ro: ['Ansamblul sărbătorește în 2026 șaptezeci de ani de la înființare. Pentru 28 octombrie a fost anunțat un program de o zi întreagă, încheiat cu o gală festivă.', 'La sărbătoare au fost invitați și foștii membri, cei care au făcut parte din istoria ansamblului în cele șapte decenii.'],
      hu: ['Idén fennállásának 70. évfordulóját ünnepli a Maros Művészegyüttes. A jeles alkalomból október 28-án egész napos programsorozattal várjuk közönségünket, amelyet egy ünnepi gálaműsor koronáz meg.', 'A jubileum nem lenne teljes azok nélkül, akik az elmúlt hét évtized során részesei voltak az együttes történetének. Ezért szeretettel hívjuk és várjuk a Maros Művészegyüttes egykori tagjait is, hogy együtt idézzük fel a közös emlékeket.'],
    },
    source: news(88),
  },
  {
    slug: 'mandru-i-jocu-din-campie',
    date: '2025-12-18',
    title: { ro: 'Secția română: premiera „Mândru-i jocu din Câmpie”', hu: 'A román tagozat bemutatója: „Mândru-i jocu din Câmpie”' },
    body: {
      ro: ['Secția română și-a prezentat premiera anului 2025, „Mândru-i jocu din Câmpie”, pe 18 decembrie, în sala ansamblului. Premiera a încheiat un sezon de iarnă cu două festivaluri: „Joc și cânt de pe la noi” (13 decembrie, 17 formații și peste 500 de participanți) și „Gyöngykoszorúk Gyöngye” (14 decembrie, 450 de dansatori).', 'În 2025 cele două secții au susținut împreună 110 spectacole: 63 la sediu și 47 în turnee și deplasări.'],
      hu: ['A román tagozat december 18-án, az együttes előadótermében mutatta be a 2025-ös év új műsorát „Mândru-i jocu din Câmpie” címmel. A bemutató két fesztivál után következett: a „Joc și cânt de pe la noi” (december 13., 17 csoport, több mint 500 résztvevő) és a Gyöngykoszorúk Gyöngye (december 14., 450 táncos) után.', '2025-ben a két tagozat összesen 110 előadást tartott: 63-at a székházban, 47-et turnékon és kiszállásokon.'],
    },
    source: REPORT,
  },
  {
    slug: 'turneu-ungaria-2025',
    date: '2025-10-21',
    title: { ro: '„Sárga rózsa”, turneu în Ungaria', hu: 'Magyarországi turnén a Sárga rózsa' },
    image: { src: `${M}/hirek/87.jpg`, width: 800, height: 450, alt: { ro: 'Afișul turneului „Sárga rózsa”, cu datele și teatrele', hu: 'A Sárga rózsa-turné plakátja a dátumokkal és helyszínekkel' } },
    body: {
      ro: ['Între 26 și 29 octombrie 2025, spectacolul de teatru-dans „Sárga rózsa” pleacă în turneu în Ungaria. Turneul este organizat de Teatrul Național de Dans din Budapesta, cu sprijinul Ministerului Culturii și Inovației din Ungaria, în cadrul anului comemorativ Jókai 200.'],
      hu: ['2025. október 26–29. között magyarországi turnéra visszük a Sárga rózsa című táncszínházi előadásunkat. A Nemzeti Táncszínház szervezésében, a program a Kulturális és Innovációs Minisztérium támogatásával, a Jókai 200 emlékév keretében valósul meg.'],
    },
    programme: [{
      day: { ro: 'Programul turneului, de la ora 19:00', hu: 'A turné állomásai, 19 órától' },
      items: [
        { ro: '26 octombrie: Teatrul Național Csokonai, Debrecen', hu: 'október 26.: Csokonai Nemzeti Színház, Debrecen' },
        { ro: '27 octombrie: Teatrul Szigligeti, Szolnok', hu: 'október 27.: Szigligeti Színház, Szolnok' },
        { ro: '28 octombrie: Teatrul Național de Dans, Budapesta', hu: 'október 28.: Nemzeti Táncszínház, Budapest' },
        { ro: '29 octombrie: Teatrul Național, Miskolc', hu: 'október 29.: Miskolci Nemzeti Színház, Miskolc' },
      ],
    }],
    show: 'sarga-rozsa',
    source: news(87),
  },
  {
    slug: 'premiul-magyar-muveszetert',
    date: '2025-06-06',
    title: { ro: 'Ansamblul a primit premiul „Magyar Művészetért”', hu: 'Idén a Maros Művészegyüttesnek nyújtották át a Magyar Művészetért Díjat' },
    image: { src: `${M}/hirek/86.jpg`, width: 800, height: 533, alt: { ro: 'Directorul ansamblului, cu trofeul în mână, vorbind la microfon', hu: 'Az együttes igazgatója a díjjal, a mikrofonnál' } },
    body: {
      ro: ['Premiul „Magyar Művészetért” („Pentru arta maghiară”) a fost înmânat pe 4 iunie 2025, la Institutul de Cercetări Magyarságkutató din Budapesta. Trofeul a fost oferit de fondatorul premiului, Gubcsi Lajos, directorului ansamblului, Moldován-Horváth István.', '„Această recunoaștere ne dă putere să ne continuăm munca din tot sufletul. Le mulțumim publicului și susținătorilor că ne sunt mereu alături!”'],
      hu: ['Idén a Maros Művészegyüttesnek nyújtották át a Magyar Művészetért Díjat a június 4-én tartott megemlékezés keretében, a Magyarságkutató Intézetben. A díjat az alapító, Gubcsi Lajos nyújtotta át az együttes igazgatójának, Moldován-Horváth Istvánnak.', 'Ez az elismerés erőt ad, hogy továbbra is szívvel-lélekkel folytathassuk eddigi munkánkat. Hálásan köszönjük közönségünknek és támogatóinknak, hogy mindig mellettünk állnak!'],
    },
    source: news(86),
  },
  {
    slug: 'intalnirea-ansamblurilor-2025',
    date: '2025-04-22',
    title: { ro: 'A XIX-a Întâlnire a ansamblurilor maghiare profesioniste de dans din Transilvania', hu: 'XIX. Erdélyi Magyar Hivatásos Néptáncegyüttesek Találkozója' },
    image: { src: `${M}/hirek/85.jpg`, width: 800, height: 450, alt: { ro: 'Emblema festivalului: o lalea și două cizme de dans', hu: 'A találkozó emblémája: tulipán és két csizma' } },
    body: {
      ro: ['Între 21 și 24 mai 2025, ansamblul a fost gazda festivalului itinerant al celor șase ansambluri profesioniste maghiare din Transilvania: Bekecs, Hargita, Háromszék, Nagyvárad, Udvarhely și ansamblul din Târgu Mureș.', 'Festivalul este și un forum profesional: ansamblurile își văd unele altora spectacolele, iar o comisie de specialiști le discută împreună cu dansatorii și cu autorii. Programul a cuprins și o expoziție, prelegeri și seri de dans.'],
      hu: ['Idén a Maros Művészegyüttes ad otthont a találkozónak, május 21–24. között, Marosvásárhelyen. A vándorfesztivált minden évben a hat erdélyi hivatásos együttes egyike szervezi meg: a Bekecs Táncszínház, a Hargita Székely Néptáncszínház, a Háromszék Táncszínház, a Nagyvárad Táncegyüttes, az Udvarhely Néptáncműhely és az idei házigazda Maros Művészegyüttes.', 'A rendezvény egyszerre táncfesztivál és szakmai fórum: az együttesek megtekintik egymás előadásait, amelyeket szakmai bizottság értékel a tánckarok és az alkotók jelenlétében. A találkozót kiállítás, szakmai előadások és táncházak színesítik.'],
    },
    programme: [
      { day: { ro: 'Miercuri, 21 mai', hu: 'Május 21., szerda' }, items: [
        { ro: '16:00 Flashmob cu toate cele șase ansambluri, Piața Teatrului', hu: '16.00 Flashmob a hat erdélyi hivatásos táncegyüttessel, Színház tér' },
        { ro: '18:00 Vernisajul expoziției de gravură Domján József, sediul ansamblului', hu: '18.00 Kiállításmegnyitó: Domján József grafikai művei, Székház' },
        { ro: '19:00 Deschiderea festivă și „Láthatatlan ünnepek”, cu invitație', hu: '19.00 Ünnepi megnyitó, Maros Művészegyüttes: Láthatatlan ünnepek (zártkörű)' }] },
      { day: { ro: 'Joi, 22 mai, Teatrul Național', hu: 'Május 22., csütörtök, Nemzeti Színház' }, items: [
        { ro: '12:00 Bekecs: „Táncolva öröklődik”', hu: '12.00 Bekecs Táncszínház: Táncolva öröklődik' },
        { ro: '19:00 Hargita: „Pásztoroké”', hu: '19.00 Hargita Székely Néptáncszínház: Pásztoroké' }] },
      { day: { ro: 'Vineri, 23 mai, Teatrul Național', hu: 'Május 23., péntek, Nemzeti Színház' }, items: [
        { ro: '12:00 Udvarhely: „Barokk Ballada”', hu: '12.00 Udvarhely Néptáncműhely: Barokk Ballada' },
        { ro: '20:00 Háromszék: „ECCE HOMO”', hu: '20.00 Háromszék Táncszínház: ECCE HOMO' }] },
      { day: { ro: 'Sâmbătă, 24 mai, Teatrul Național', hu: 'Május 24., szombat, Nemzeti Színház' }, items: [
        { ro: '11:00 Nagyvárad: „Holló Jankó”', hu: '11.00 Nagyvárad Táncegyüttes: Holló Jankó' },
        { ro: '19:00 Spectacol de gală', hu: '19.00 Gálaműsor' }] },
    ],
    source: news(85),
  },
  {
    slug: 'premiera-lathatatlan-unnepek',
    date: '2025-02-21',
    title: { ro: 'Premieră: „Láthatatlan ünnepek”', hu: 'Láthatatlan ünnepek: bemutató' },
    photo: 'hiddenFlags',
    body: {
      ro: ['Vineri, 7 martie 2025, de la ora 19:00, are loc la sediul din cartierul 1848 premiera spectacolului „Láthatatlan ünnepek” („Sărbători invizibile”), în regia coregrafei Lőrincz Hortenzia. Spectacolul se reia pe 8 și pe 28 martie, tot de la ora 19:00.'],
      hu: ['Március 7-én, pénteken, 19 órától kövesdombi Székházunkban sor kerül a Láthatatlan ünnepek című előadásunk bemutatójára, mely Lőrincz Hortenzia koreográfus rendezésében valósult meg. További időpontok: március 8. és március 28., 19 óra.'],
    },
    show: 'lathatatlan-unnepek',
    source: news(83, 2),
  },
  {
    slug: 'bilete-online',
    date: '2025-01-13',
    title: { ro: 'Biletele se pot cumpăra online', hu: 'Online jegyvásárlás' },
    body: {
      ro: ['Din 2025, biletele la spectacolele ansamblului se cumpără și online, pe bilete.visitmures.com, cu cardul. La intrare se arată biletul tipărit sau pe telefon.', 'Rezervările se fac în continuare numai la telefon, 0757 059 594, iar biletele rezervate se ridică de la casă, cu plata în numerar sau cu cardul. Banii pentru biletele cumpărate nu se returnează.'],
      hu: ['2025-től kezdődően az előadásainkra szóló helyjegyek online is megvásárolhatók a bilete.visitmures.com weboldalon, kizárólag bankkártyával. Az online megvásárolt jegyeket belépéskor kérjük bemutatni nyomtatott vagy digitális formátumban.', 'Helyjegyet foglalni továbbra is csak a 0757 059 594-es telefonszámon lehetséges. Ezek a jegyek a jegypénztárnál válthatók ki készpénzes vagy bankkártyás fizetéssel. A már megvásárolt jegyek visszaváltására nincs pénzvisszatérítési lehetőség.'],
    },
    source: news(82, 2),
  },
  {
    slug: 'gyongykoszoruk-gyongye-2024',
    date: '2024-11-21',
    title: { ro: 'Festivalul „Gyöngykoszorúk Gyöngye”, ediția a XVIII-a', hu: 'XVIII. Gyöngykoszorúk Gyöngye Néptánctalálkozó' },
    body: {
      ro: ['Aproape 400 de dansatori din douăzeci de formații de amatori vin pe 7 decembrie 2024 în sala ansamblului. Muzica este a orchestrei secției maghiare. De la ora 13:00 se înmânează și premiul „Szabó György Pál”, iar seara se încheie cu dans.'],
      hu: ['Idén XVIII. alkalommal kerül megszervezésre a Gyöngykoszorúk Gyöngye Néptánctalálkozó, melyen közel 400 táncos vesz majd részt, húsz amatőr néptánccsoportból. A talpalávalót a Maros Művészegyüttes zenekara biztosítja. Időpont: 2024. december 7. Helyszín: a Maros Művészegyüttes előadóterme.'],
    },
    programme: [{ day: { ro: 'Program', hu: 'Program' }, items: [
      { ro: '12:00 Sosirea și înscrierea formațiilor', hu: '12:00 Érkezés, néptánccsoportok regisztrációja' },
      { ro: '13:00 Deschiderea și premiul „Szabó György Pál”', hu: '13:00 Megnyitóbeszédek és a Szabó György Pál-díj átadása' },
      { ro: '13:30 Spectacolele formațiilor', hu: '13:30 Néptánccsoportok előadásai' },
      { ro: '18:00 Seară de dans', hu: '18:00 Táncház' }] }],
    source: news(81, 2),
  },
  {
    slug: 'premiera-marvanyfoldbol-gyongyviragok',
    date: '2024-04-11',
    title: { ro: 'Premieră: „Márványföldből gyöngyvirágok”', hu: 'Márványföldből gyöngyvirágok: bemutató előadás' },
    photo: 'marbleWindow',
    body: {
      ro: ['Duminică, 21 aprilie 2024, de la ora 19:00, are loc premiera spectacolului „Márványföldből gyöngyvirágok. Kalotaszeg öröksége”, regizat și coregrafiat de Sánta-Bíró Anna și Sánta Gergő. Următoarele reprezentații, la sediu: 10, 13 și 14 mai.'],
      hu: ['Április 21-én, vasárnap 19 órától sor kerül a Márványföldből gyöngyvirágok. Kalotaszeg öröksége című előadásunk bemutatójára. Az előadást Sánta-Bíró Anna és Sánta Gergő rendezte és koreografálta. További időpontok a Székházban: május 10., 13. és 14.'],
    },
    show: 'marvanyfoldbol-gyongyviragok',
    source: news(78, 2),
  },
]
