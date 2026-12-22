import type { ImageName } from '@content/images'
import type { Text } from '@/site/routes'

const M = 'https://www.marosme.ro'
const REPERTOIRE = `${M}/musor.php`

/**
 * Productions that have their own page. Hungarian texts are the ensemble's own, shortened;
 * the Romanian ones are translations made for this proposal. Titles stay in the original language.
 */
export type Show = {
  slug: string
  title: string
  /** Meaning of the title, in Romanian. */
  meaning?: string
  kind: Text
  /** Year of the premiere, where the official pages give it. */
  year?: string
  photos: ImageName[]
  poster?: { src: string; width: number; height: number }
  lead: Text
  body: Record<'ro' | 'hu', string[]>
  credits: [Text, string][]
  video?: { url: string; title: string }
  source: string
}

const R = {
  director: { ro: 'Regie și coregrafie', hu: 'Rendező-koreográfus' },
  co: { ro: 'Co-coregrafă', hu: 'Alkotótárs-koreográfus' },
  stage: { ro: 'Regia', hu: 'Rendező' },
  choreo: { ro: 'Coregrafia', hu: 'Koreográfus' },
  music: { ro: 'Muzica', hu: 'Zene' },
  composer: { ro: 'Compozitori', hu: 'Zeneszerző' },
  musicEd: { ro: 'Selecția muzicală', hu: 'Zenei szerkesztők' },
  costume: { ro: 'Costume', hu: 'Viselet, jelmez' },
  set: { ro: 'Decor', hu: 'Díszlet' },
  light: { ro: 'Lumini', hu: 'Fény' },
  video: { ro: 'Video', hu: 'Videótechnika' },
  advice: { ro: 'Consultant', hu: 'Szaktanácsadó' },
  dramaturg: { ro: 'Dramaturgie', hu: 'Dramaturg' },
  teach: { ro: 'Pregătirea dansurilor', hu: 'Táncoktató' },
  corps: { ro: 'Conducerea corpului de dans', hu: 'Tánckarvezetők' },
  assist: { ro: 'Asistenți artistici', hu: 'Művészeti asszisztensek' },
  band: { ro: 'Conducerea orchestrei', hu: 'Zenekarvezető' },
  coord: { ro: 'Coordonatori', hu: 'Koordinátorok' },
  cast: { ro: 'Actori', hu: 'Színészek' },
  guests: { ro: 'Invitați', hu: 'Közreműködők' },
  studio: { ro: 'Studio', hu: 'Stúdiómunka' },
} satisfies Record<string, Text>

const CORPS = 'Kásler Magda, Kovács Szabolcs-Zoltán'
const BAND = 'Moldován-Horváth István'

export const shows: Show[] = [
  {
    slug: 'ami-elvalaszt-es-osszekot',
    title: 'Ami elválaszt és összeköt',
    meaning: 'Ceea ce desparte și unește',
    kind: { ro: 'Dansuri de pe valea Mureșului', hu: 'Táncok és hangulatok a Maros mentéről' },
    year: '2026',
    photos: [],
    poster: { src: `${M}/hirek/89.jpg`, width: 565, height: 800 },
    lead: {
      ro: 'Spectacolul celor 70 de ani: dansurile și melodiile comunităților care trăiesc de-a lungul Mureșului.',
      hu: 'A 70. évforduló előadása a Maros folyását követve idézi meg a vidék közösségeinek táncait és dallamait.',
    },
    body: {
      ro: [
        'Totul pornește de la apă. Apa hrănește, arată drumul, desparte și unește. Râul leagă sate, oameni și culturi, iar pe malurile lui trăiesc popoare diferite, cu obiceiurile, cântecele și dansurile lor.',
        'Pentru aniversarea de 70 de ani, ansamblul se întoarce la tradițiile propriului ținut. Pe scenă apar dansuri, melodii și cântece din Câmpia secuiască, de pe Târnave, din Vízmellék, de pe Niraj și de pe Mureș. Lumea dansului și a muzicii maghiare, românești, săsești și rome alcătuiește o moștenire cu multe fețe, dar comună.',
        'Tradiția nu este aici amintirea încheiată a trecutului, ci o valoare vie, în continuă schimbare. Așa cum apa își găsește mereu drumul, la fel trece și tradiția de la un om la altul.',
      ],
      hu: [
        'Minden a vízből fakad. A víz az élet forrása. Éltet, táplál, utat mutat, elválaszt és összeköt. Ahogy a folyó végighalad a tájon, falvakat, embereket és kultúrákat kapcsol össze. Partjain különböző népek élnek, akik saját szokásaikkal, dalaikkal és táncaikkal gazdagítják e vidék sokszínű kulturális világát.',
        'A fennállásának 70. évfordulóját ünneplő Maros Művészegyüttes ezúttal saját vidékének gazdag táncos és zenei hagyományaiból merít. Székely-Mezőség, Küküllőmente, Vízmellék, Nyárádmente és Marosmente jellegzetes táncai, dallamai és énekei elevenednek meg a színpadon. A magyar, román, szász és cigány közösségek sajátos táncos és zenei világa egy sokszínű, mégis összetartozó kulturális örökséget tár elénk.',
        'A hagyomány itt nem a múlt lezárt emléke, hanem élő, folyton változó érték, amely a jelenben is képes megszólítani bennünket. Mert ahogy a víz, úgy a hagyomány is utat talál egyik embertől a másikig.',
      ],
    },
    credits: [
      [R.director, 'Kocsis Enikő, Fitos Dezső'],
      [R.musicEd, 'Moldován-Horváth István, Ficzus László, Gyárfás Róbert'],
      [R.composer, 'Paár Julianna, Szabó Dániel'],
      [R.costume, 'Kocsis Enikő, Szabó Réka, Mátéfi Zita'],
      [R.set, 'Kocsis Enikő, Fitos Dezső'],
      [R.advice, 'Galát Péter'],
      [R.video, 'Papp Kornél, Csobod Eszter'],
      [R.light, 'Papp Kornél'],
      [R.assist, CORPS],
    ],
    source: `${M}/hir_detail.php?id=89&pg=1&`,
  },
  {
    slug: 'lathatatlan-unnepek',
    title: 'Láthatatlan ünnepek',
    meaning: 'Sărbători invizibile',
    kind: { ro: 'Teatru-dans', hu: 'Táncszínház' },
    year: '2025',
    photos: ['hiddenRibbons', 'hiddenCouples', 'hiddenFlags', 'hiddenBread'],
    lead: {
      ro: 'Ritualurile din viața femeilor, de la naștere la despărțire, pe muzica lui Dresch Mihály.',
      hu: 'A női élet szertartásai a születéstől az elengedésig, Dresch Mihály zenéjére.',
    },
    body: {
      ro: [
        'Spectacolul privește momentele din viața femeilor pe care calendarul nu le arată: nașterea, copilăria, maturizarea, alegerea perechii, despărțirea, dar și gesturile muncii tradiționale, precum frământatul pâinii, țesutul sau vindecarea. Autoarele, Lőrincz Hortenzia și Horváth Zsófia, caută frumusețea și puterea acestor ritualuri.',
        'Muzica este a saxofonistului Dresch Mihály, la care muzica populară maghiară autentică, mai ales cea ardelenească, se întâlnește cu jazzul. La fel, pe scenă dansul popular se îmbină cu dansul contemporan.',
      ],
      hu: [
        '„S nemcsak a naptárnak van piros betűs napja. Az élet elhoz másféle, láthatatlan ünnepeket is.” (Márai Sándor)',
        'Női alkotókként arra teszünk kísérletet, hogy a női rítusokat, azok jelentőségét, szépségét és erejét mutassuk be. A nők láthatatlan ünnepeit állítjuk fókuszba, mint a szülés, születés, az anyává válás, gyermekkor, nagylánnyá érés, párválasztás, nővé avatás, elengedés, vagy a hagyományos munkához kapcsolódó szertartások: kenyérsütés, szövés, gyógyítás.',
        'Az előadásban Dresch Mihály zenéi szólalnak meg. Ahogyan Dresch zenéjében az autentikus magyar népzene és a jazz találkozik, úgy az előadásban is néptánc- és kortárstánc-elemek ötvöződnek.',
      ],
    },
    credits: [
      [R.director, 'Lőrincz Hortenzia'], [R.co, 'Horváth Zsófia'], [R.music, 'Dresch Mihály'],
      [R.costume, 'Winklerné Petri-Kiss Borbála'], [R.set, 'Sós Beáta'], [R.studio, 'Kopcsik Márton'], [R.corps, CORPS],
    ],
    video: { url: 'https://www.youtube.com/watch?v=28gtIeh-8qI', title: 'Láthatatlan ünnepek, előzetes' },
    source: REPERTOIRE,
  },
  {
    slug: 'marvanyfoldbol-gyongyviragok',
    title: 'Márványföldből gyöngyvirágok',
    meaning: 'Lăcrămioare din pământ de marmură',
    kind: { ro: 'Moștenirea Țării Călatei', hu: 'Kalotaszeg öröksége' },
    year: '2024',
    photos: ['marbleDance', 'marbleViolins', 'marbleWindow', 'marbleWhirl'],
    lead: {
      ro: 'Dansurile, melodiile și marii muzicanți ai Țării Călatei, legate prin poveștile unei povestitoare din Viștea.',
      hu: 'Kalotaszeg táncai, dallamai és nagy zenészei, egy magyarvistai mesemondó történeteivel összefűzve.',
    },
    body: {
      ro: [
        'Petreceri, melodii și personalitățile de seamă ale locului definesc cultura de pe valea Nadășului: imagini care se aprind, mirosul camerei curate, mișcarea hainelor cu mărgele.',
        'Spectacolul prezintă dansul maghiar, românesc și rom din Țara Călatei, muzicanții și melodiile ei. Povestirile, cântecele și basmele spuse de András Erzsi Erdei, povestitoare din Viștea, aduc aproape oamenii ținutului.',
      ],
      hu: [
        'Táncmulatságok, dallamok, a vidék kiemelkedő ikonjai, melyek mind meghatározói a Nádas-mente kultúrájának. Felvillanó képek, érzések, a cifra szoba illata, a gyöngyös ruhák sodrása, márvány lelkek tánca.',
        'A műsorban a kalotaszegi magyar, román és cigány tánckultúra kerül bemutatásra, valamint a vidék kiemelkedő zenész egyéniségei és dallamkincsei hallhatóak. András Erzsi Erdei magyarvistai mesemondó történetei, énekei és meséi megidézik a kalotaszegi embereket.',
      ],
    },
    credits: [[R.director, 'Sánta-Bíró Anna, Sánta Gergő'], [R.set, 'Tóth Kázmér'], [R.corps, CORPS], [R.band, BAND]],
    video: { url: 'https://www.youtube.com/watch?v=CCYymlq4Vq4', title: 'Márványföldből gyöngyvirágok, előzetes' },
    source: `${M}/hir_detail.php?id=78&pg=2&`,
  },
  {
    slug: 'sarga-rozsa',
    title: 'Sárga rózsa',
    meaning: 'Trandafirul galben',
    kind: { ro: 'Teatru-dans după romanul lui Jókai Mór', hu: 'Táncszínház Jókai Mór regénye alapján' },
    year: '2023',
    photos: ['roseCircle', 'roseBand', 'roseDance', 'roseFamily'],
    lead: {
      ro: 'O poveste de dragoste și rivalitate din pusta Hortobágy, spusă în dans.',
      hu: 'Szerelmi háromszög a Hortobágyon, a tánc nyelvén elmesélve.',
    },
    body: {
      ro: [
        '„Sárga rózsa”, scris de Jókai Mór în 1892, descrie natura și obiceiurile din Hortobágy aproape cu grija unui etnolog. Coregraful și regizorul Könczei Árpád a transformat povestea dramatică a romanului în spectacol de dans.',
        'În centru se află doi prieteni din copilărie, Decsi Sándor și Lacza Ferkó, și Klári, iubita lui Sándor. Tăcerile păstorilor, tensiunile nerostite și legătura omului cu natura dau tonul spectacolului, iar cântecele, dansurile și portul din Hortobágy poartă povestea.',
        'În 2025, la 200 de ani de la nașterea lui Jókai, spectacolul a avut două turnee în Ungaria: Balmazújváros, Vecsés și Baja în ianuarie, Debrecen, Szolnok, Budapesta și Miskolc în octombrie.',
      ],
      hu: [
        'A Sárga rózsa Jókai Mór 1892-ben írt pusztai regénye, amelyben szinte egy etnológus igényességével részletezi a Hortobágy természeti és szokásvilágát. A táncelőadásban ennek a regénynek a drámai történetét dolgozta fel a Maros Művészegyüttessel Könczei Árpád koreográfus-rendező.',
        'A szerelmi háromszög a két gyerekkori barát, Decsi Sándor és Lacza Ferkó, illetve Sándor szerelme, Klári között bomlik ki. Az előadás alaphangulatát meghatározzák a pásztorság magányának csendjei, a pásztor-férfiban dúló feszültségek, az ember és a körülötte élő természet karakterformáló viszonya.',
        '2025-ben, a Jókai 200 emlékévben az előadás kétszer turnézott Magyarországon: januárban Balmazújvárosban, Vecsésen és Baján, októberben Debrecenben, Szolnokon, Budapesten és Miskolcon.',
      ],
    },
    credits: [
      [R.director, 'Könczei Árpád'], [R.dramaturg, 'Györfi Kata'], [R.musicEd, 'Könczei Árpád'], [R.set, 'Csiszér Csilla'],
      [R.costume, 'Soós Margit, Szász Zsuzsa, Szélyes Andrea'], [R.teach, 'Majer Tamás, Könczei Villő'],
    ],
    source: REPERTOIRE,
  },
  {
    slug: 'szep-palko',
    title: 'Szép Palkó',
    meaning: 'Palkó cel frumos',
    kind: { ro: 'Spectacol pentru copii', hu: 'Mesejáték' },
    year: '2017',
    photos: [],
    lead: {
      ro: 'Un basm ardelenesc spus în dans, despre un flăcău sărac, uriași, draci și o fiică de împărat.',
      hu: 'Erdélyi népmese táncban elbeszélve: szegény legény, óriások, ördögök és egy kicsi királykisasszony.',
    },
    body: {
      ro: [
        'Povestea este cunoscută din culegerea de basme a lui Benedek Elek, din 1901. Palkó, un flăcău sărac, pleacă în lume, îi întâlnește pe uriași și ajunge slujitor la palat, unde se îndrăgostește de fiica cea mică a împăratului. Împăratul îl pune la încercări pe care flăcăul le trece cu isteție și cu ajutorul fetei.',
        'Dansatorii spun povestea în mișcare, personajele principale au și replici, iar muzica este cântată pe viu de orchestra ansamblului.',
      ],
      hu: [
        'Az erdélyi gyerek- és felnőttközönség által ismert népmesét Benedek Elek meséskönyvében olvashatjuk. A történet egy szegény legény, Palkó életútjáról szól, aki érvényesülését keresi a nagyvilágban: óriásokkal találkozik, a királyi udvarban belső inas lesz, és megszereti a kicsi királykisasszonyt.',
        'Az előadásban a történetet táncban mesélik el a szereplők, a főszereplőknek viszont prózai szerepük is van. A hangszeres zenét az együttes zenekara adja elő, a népdalokat a szereplők.',
      ],
    },
    credits: [[R.choreo, 'Varga János']],
    source: REPERTOIRE,
  },
  {
    slug: 'janos-vitez',
    title: 'János vitéz',
    meaning: 'Viteazul János',
    kind: { ro: 'Spectacol pentru copii, după Petőfi Sándor', hu: 'Mesejáték Petőfi Sándor műve alapján' },
    year: '2011',
    photos: ['johnHussars', 'johnIluska', 'johnFight', 'johnFinale'],
    lead: {
      ro: 'Aventurile lui Kukorica Jancsi, eroul poemului lui Petőfi, cu husari, zâne și lupte.',
      hu: 'Kukorica Jancsi kalandjai Petőfi elbeszélő költeménye nyomán.',
    },
    body: {
      ro: [
        'Poemul lui Petőfi este o poveste despre credință, dragoste, rătăcire și curaj. Pe scenă, versurile devin cântec, muzică și dans.',
        'Coregrafia este semnată de Novák Ferenc. Spectacolul se joacă de ani buni pentru școlari: în 2023 a fost prezentat la Târgu Mureș, Reghin, Cristuru Secuiesc, Ciumani, Joseni și în alte localități.',
      ],
      hu: [
        '„Egy mesében, mely csupa hűség, csupa szerelem, árva bolyongás, elvágyódás, bátor kalandozások hősi meséje… A költészet, vagy akár egyetlen elbeszélő költemény is énekhangra, zenére, táncra fordítható.” (Kovács András Ferenc)',
        'Az előadást Novák Ferenc koreografálta. A mesejátékot évek óta játssza az együttes az iskolásoknak: 2023-ban többek között Marosvásárhelyen, Szászrégenben, Székelykeresztúron, Csomafalván és Gyergyóalfaluban.',
      ],
    },
    credits: [[R.choreo, 'Novák Ferenc']],
    source: REPERTOIRE,
  },
  {
    slug: 'mezoseg-mosolya',
    title: 'Mezőség mosolya',
    meaning: 'Zâmbetul Câmpiei',
    kind: { ro: 'Spectacol de folclor', hu: 'Folklórműsor' },
    photos: [],
    lead: {
      ro: 'Muzica și dansurile Câmpiei Transilvaniei, unde repertoriile maghiar și românesc s-au împletit.',
      hu: 'A Mezőség zenei gazdagsága és táncainak vitalitása, magyar és román hagyományokkal.',
    },
    body: {
      ro: [
        'Spectacol de folclor autentic, cu elemente de teatru-dans. În centru se află o scenă inspirată de colinda românească a celor nouă cerbi, balada pe care Bartók a folosit-o la „Cantata profana”.',
        'Dansurile provin din Tiocu de Jos, Ghirolt, Bonțida, Răscruci, Chidea, Ceaca, Sic, Chesău și Pălatca. Partea de folclor este mai ales maghiară, cu elemente românești.',
      ],
      hu: [
        'Autentikus folklórműsor, amely táncszínházi elemeket is magába foglal. Központi helyet foglal el benne A kilenc csodaszarvas című román kolindát idéző lírai jelenet, amelyet Bartók is alapul vett a Cantata profana megírásakor.',
        'Megidézett táncos falvak: Alsótők, Girolt, Bonchida, Válaszút, Kide, Bálványoscsaba, Szék, Mezőkeszü, Magyarpalatka, valamint Borsa-völgyi dallamok.',
      ],
    },
    credits: [],
    source: REPERTOIRE,
  },
  {
    slug: 'imadsag-haboru-utan',
    title: 'Imádság háború után',
    meaning: 'Rugăciune după război',
    kind: { ro: 'Primul Război Mondial în versuri, cântec și dans', hu: 'Emlékezés a Nagy Háborúra versben, dalban, táncban' },
    year: '2014',
    photos: [],
    lead: {
      ro: 'Jurnale din tranșee, versuri și dans în amintirea celor căzuți în Primul Război Mondial.',
      hu: 'Háborús naplók, versek és tánc a Nagy Háború áldozatainak emlékére.',
    },
    body: {
      ro: ['Realizat la centenarul izbucnirii războiului, spectacolul pornește de la poezia maghiară a vremii, de la jurnalele scrise în tranșee și de la amintirile soldaților. În 2025 s-a jucat la Târgu Mureș, de Ziua Culturii Maghiare.'],
      hu: ['A háború kitörésének centenáriumára készült táncjáték fontos eleme a háborús témájú magyar líra, valamint a lövészárkokban született naplók és a frontkatonák visszaemlékezései. 2025-ben a magyar kultúra napja alkalmából is műsoron volt Marosvásárhelyen.'],
    },
    credits: [[R.choreo, 'Varga János']],
    video: { url: 'https://www.facebook.com/mozaiketv/videos/1803668880449051/', title: 'Imádság háború után a magyar kultúra napja alkalmából' },
    source: REPERTOIRE,
  },
  {
    slug: 'ferfilelek',
    title: 'Férfilélek',
    meaning: 'Suflet bărbătesc',
    kind: { ro: 'Concertul orchestrei secției maghiare', hu: 'A Maros Művészegyüttes zenekarának koncertje' },
    photos: [],
    poster: { src: `${M}/images/ferfi.jpeg`, width: 1048, height: 1600 },
    lead: {
      ro: 'Un concert numai cu interpreți bărbați: cântec, muzică instrumentală și dans.',
      hu: 'Rendhagyó műsor, amelyben csak férfi előadók, énekes, zenészek és táncosok vesznek részt.',
    },
    body: {
      ro: ['Recrutarea, petrecerea, viața de păstor: concertul urmărește felurile în care se arată sufletul și mândria bărbaților în cultura tradițională din Transilvania și din Ungaria.'],
      hu: ['A férfi érzés-érzelem, virtus megnyilvánulásait szeretnénk bemutatni különböző élethelyzetekben: verbuválás, mulatság, pásztorélet. Erdélyi és magyarországi tájegységek hagyományos kultúrájának gyöngyszemeiből válogattuk műsorunk anyagát.'],
    },
    credits: [
      [{ ro: 'Vioară', hu: 'Hegedű' }, 'Moldován-Horváth István, Ficzus László'],
      [{ ro: 'Violă, țambal', hu: 'Brácsa, cimbalom' }, 'Kisfaludi János'],
      [{ ro: 'Violă, chitară', hu: 'Brácsa, gitár' }, 'Bakos Barna-Attila'],
      [{ ro: 'Contrabas, acordeon', hu: 'Nagybőgő, harmonika' }, 'Gyárfás Róbert'],
      [R.guests, 'Mátéfi Csaba'],
    ],
    source: REPERTOIRE,
  },
  {
    slug: 'kozos-kincs-tezaur-comun',
    title: 'Közös kincs / Tezaur comun',
    kind: { ro: 'Spectacol bilingv al celor două secții', hu: 'A két tagozat kétnyelvű előadása' },
    year: '2021',
    photos: [],
    poster: { src: `${M}/images/tezaur.jpg`, width: 787, height: 1137 },
    lead: {
      ro: 'Călătoria cântecelor dintr-un repertoriu în altul, pentru fluiere, voci, dansatori și orchestră.',
      hu: 'Dalvándorlás furulyákra, énekesekre, táncosokra és zenekarra.',
    },
    body: {
      ro: [
        'Bartók Béla scria că din influența neîntreruptă dintre muzicile popoarelor din Europa de Est s-a născut o uriașă bogăție de melodii. Spectacolul pornește de aici: secolele de viață împreună au lăsat în Transilvania un tezaur care îi îmbogățește pe toți, indiferent de naționalitate.',
        'Afișul anunța reprezentația din 10 iunie 2021, în sala ansamblului.',
      ],
      hu: [
        'Bartók Béla szerint a kelet-európai népek népzenéi közötti szakadatlan kölcsönhatásból óriási gazdagság támadt. Ez különösen igaz Erdélyre: a sok évszázados együttélés olyan gazdagságot hozott létre a hagyományos népi kultúrában, amelynek közös felmutatása mindannyiunkat gazdagít lélekben, nemzetiségtől függetlenül. (Kelemen László gondolatai nyomán)',
        'A plakát a 2021. június 10-i székházbeli előadást hirdette.',
      ],
    },
    credits: [],
    source: REPERTOIRE,
  },
  {
    slug: 'abel',
    title: 'Ábel',
    kind: { ro: 'Spectacol de dans după Tamási Áron', hu: 'Táncjáték Tamási Áron műve alapján' },
    photos: [],
    poster: { src: `${M}/kovelod/25.jpg`, width: 194, height: 280 },
    lead: {
      ro: 'Băiatul secui din trilogia lui Tamási Áron, cu întrebările lui despre adevăr și despre rostul omului.',
      hu: 'Tamási Áron csíki székely fiújának alakja a tánc nyelvén megfogalmazva.',
    },
    body: {
      ro: ['Spectacolul redă figura lui Ábel mai ales prin dans, dar și prin fragmente din textul lui Tamási, rostite de dansatori. Revin gândurile lui despre adevăr, despre viața secuilor și despre curăția sufletului. Tonul îl dă seninătatea limbii și a gândirii secuiești.'],
      hu: ['Ábel személyét főleg a tánc eszközeivel állítjuk a nézők elé, de elkerülhetetlen a verbális megjelenítés is. Újra meg újra előkerülnek Ábel fő gondolatai az igazságról, a székely létről, a lélek tisztaságáról. A darab hangulatát nem a humor, inkább a székely nyelvből és gondolkodásmódból áradó derű jellemzi.'],
    },
    credits: [[R.director, 'Varga János'], [R.composer, 'Kelemen László'], [R.corps, 'Farkas Sándor-Csaba, Kásler Magda'], [R.band, BAND]],
    source: REPERTOIRE,
  },
  {
    slug: 'boldog-nyarfalevel',
    title: 'Boldog nyárfalevél',
    meaning: 'Frunza fericită de plop',
    kind: { ro: 'Dramă de Tamási Áron, cu Teatrul Spectrum', hu: 'Tamási Áron drámai játéka a Spectrum Színházzal' },
    year: '2021',
    photos: [],
    lead: {
      ro: 'Despre dăinuire, credință și iubire în furtuna istoriei.',
      hu: 'Megmaradás, helytállás, hűség és szeretet a történelem viharában.',
    },
    body: {
      ro: ['O coproducție cu Teatrul Spectrum. Drama despre dorul de casă și de regăsire este întregită de muzica lui Kelemen László și de scenele de dans ale ansamblului. Alături de cele două trupe joacă Bogdán Zsolt, actor din Cluj, laureat al premiului Jászai Mari.'],
      hu: ['A Spectrum Színház és a Maros Művészegyüttes közös produkciója. A hazajutás és az egymásra találás vágyát hordozó dráma kifejezőerejét Kelemen László zenéje és az együttes táncbetétei gazdagítják. Az előadásban fellép Bogdán Zsolt kolozsvári Jászai Mari-díjas színművész.'],
    },
    credits: [[R.stage, 'Török Viola'], [R.choreo, 'Varga János'], [R.music, 'Kelemen László'], [R.guests, 'Bogdán Zsolt']],
    video: { url: 'https://www.youtube.com/watch?v=qJt4ubPhCUg', title: 'Boldog nyárfalevél előadás Zentán' },
    source: REPERTOIRE,
  },
  {
    slug: 'tundoklo-jeromos',
    title: 'Tündöklő Jeromos',
    meaning: 'Strălucitorul Jeromos',
    kind: { ro: 'Dramă de Tamási Áron, coproducție', hu: 'Tamási Áron drámai játéka, koprodukció' },
    photos: ['jeromeWoman', 'jerome', 'jeromeMen'],
    lead: {
      ro: 'O comunitate își așteaptă mântuitorul și primește un răspuns fals.',
      hu: 'Egy egész közösség Megváltót váró keserűsége és reményei, valamint a várakozásra hamis választ adó Jeromos története.',
    },
    body: {
      ro: ['Realizat împreună cu Compania Tompa Miklós a Teatrului Național și cu Teatrul Spectrum. Teatrul ritual al lui Tamási evocă timpul Adventului: așteptarea luminii, despărțirea de răul vechi și speranța unui an mai bun.'],
      hu: ['A Tompa Miklós Társulat, a Spectrum Színház és a Maros Művészegyüttes közös produkciója. Tamási rituális színháza az adventi időszakot idézi: a sötétségből a fény várásának, a régi rosszal való szembesülésnek és lezárásnak idejét.'],
    },
    credits: [[R.stage, 'Török Viola']],
    source: REPERTOIRE,
  },
  {
    slug: 'heje-huja-vigalom',
    title: 'Heje-huja vigalom',
    meaning: 'Veselie de Fărșang',
    kind: { ro: 'Spectacol de Fărșang', hu: 'Farsangi előadás' },
    photos: [],
    poster: { src: `${M}/images/farsang.jpeg`, width: 194, height: 273 },
    lead: {
      ro: 'Dansuri autentice și obiceiuri vesele dinaintea Postului Mare.',
      hu: 'Autentikus néptáncok és farsangi népszokások, tréfák, alakoskodások.',
    },
    body: {
      ro: ['Odată cu noul an începe cea mai veselă perioadă din calendar: jocul, poveștile din șezători, mascații și glumele. Spectacolul leagă dansurile populare de aceste obiceiuri și petrece iarna.'],
      hu: ['Amint belépünk az új évbe, elkezdődik az esztendő legmókásabb időszaka: a farsang, mely a játék és vidámság, a fonókban elhangzott mesélések, alakoskodások, tréfálkozások ideje. Hadd fordítsuk ki sarkából a világot, majd elbúcsúztatva a telet, várjuk a mindent megújító tavaszt.'],
    },
    credits: [[R.corps, CORPS], [R.band, BAND]],
    source: REPERTOIRE,
  },
  {
    slug: 'ime-szep-vagy-en-matkam',
    title: 'Íme szép vagy, én mátkám',
    kind: { ro: 'Spectacol de Ziua Femeii', hu: 'Nőnapi műsor' },
    photos: [],
    poster: { src: `${M}/images/31.jpg`, width: 194, height: 266 },
    lead: {
      ro: 'Spectacolul de 8 martie, cu dansatorii ansamblului, formațiile de tineret și doi actori.',
      hu: 'Rendhagyó nőnapi műsor az együttessel, utánpótlás csoportjaival és két színésszel.',
    },
    body: {
      ro: ['Jucat pe 8 martie 2024 în sala ansamblului, cu participarea formațiilor de tineret Boróka și Napsugár.'],
      hu: ['2024. március 8-án volt műsoron az együttes előadótermében, a Boróka és Napsugár utánpótlás csoportok közreműködésével.'],
    },
    credits: [[R.coord, 'Macaveiu Blanka, Barabási Attila-Csaba'], [R.advice, 'Kelemen Roland'], [R.cast, 'Márton Emőke-Katinka, Tamás Csanád'], [R.corps, CORPS], [R.band, BAND]],
    source: REPERTOIRE,
  },
  {
    slug: 'nyilik-az-egnek-ragyogo-sugara',
    title: 'Nyílik az égnek ragyogó sugára',
    meaning: 'Razele strălucitoare ale cerului',
    kind: { ro: 'Spectacol de Advent', hu: 'Ünnepi folklórműsor' },
    photos: [],
    lead: {
      ro: 'Cum au cântat și au trăit Crăciunul popoarele din Bazinul Carpatic.',
      hu: 'Ahogyan a Kárpát-medence népei a karácsonyt megénekelték, megteremtették, megélték.',
    },
    body: {
      ro: ['O seară de liniște și de bucurie pentru cei care vor să sărbătorească împreună. S-a jucat, de pildă, pe 19 decembrie 2023, la Târgu Mureș.'],
      hu: ['Meghitt együttlétre, elcsendesedésre és igaz vígasságra hívjuk azokat, akiknek szíve közös ünneplésre vágyakozik. 2023. december 19-én például Marosvásárhelyen volt műsoron.'],
    },
    credits: [[R.corps, CORPS], [R.band, BAND], [R.guests, 'László Enikő, Gyepesi László']],
    source: REPERTOIRE,
  },
]

/** Earlier productions of the Hungarian section, from the repertoire page: title and one line. */
export const older: { title: string; ro: string; hu: string }[] = [
  { title: 'Valaki jár a fák hegyén', ro: 'În amintirea poetului Kányádi Sándor', hu: 'Kányádi Sándor emlékére' },
  { title: 'Paradicsom kőkertjében', ro: 'Obiceiuri de Crăciun', hu: 'Karácsonyi szokások' },
  { title: 'Újraélt figurák', ro: 'Dansuri din Transilvania centrală', hu: 'Közép-Erdély néptánchagyománya' },
  { title: 'Kicsi Svejk háborúja', ro: 'Spectacol de dans', hu: 'Táncjáték' },
  { title: 'Tegnap a Gyimesbe jártam…', ro: 'Dansuri și cântece din Ghimeș și din alte ținuturi', hu: 'Gyimesi és más vidékek táncai' },
  { title: 'Ha te tudnád, amit én…', ro: 'Dansuri din județul Mureș și din Transilvania', hu: 'Maros megye és Erdély táncai' },
  { title: 'Most múlik', ro: 'Joc trist și vesel despre folclorul de scenă', hu: 'Szomorú-vidám játék' },
  { title: 'Itt a farsang, áll a bál', ro: 'Spectacol de Fărșang', hu: 'Farsangi műsor' },
  { title: 'Szép piros hajnalban', ro: 'Folclor autentic și balade', hu: 'Folklórműsor, balladák' },
  { title: 'Fekete piros', ro: 'Teatru-dans după poezia lui Kányádi Sándor', hu: 'Néptánc-színház Kányádi Sándor verse nyomán' },
  { title: 'Vannak vidékek', ro: 'Tablou de dans suprarealist', hu: 'Szürreális tánckép' },
  { title: 'Szem látta, szív szerette', ro: 'Dansuri și obiceiuri din Ținutul Secuiesc', hu: 'Táncból, jányból bokréta' },
  { title: 'Kőműves Kelemen', ro: 'Baladă rock', hu: 'Rockballada' },
  { title: 'Mátyás király álruhái', ro: 'Trei povești despre regele Matia', hu: 'Három mese Mátyásról' },
  { title: 'Sodrásban', ro: 'O poveste despre soldați', hu: 'Történet a katonákról' },
  { title: 'Édes kicsi Jézusunk', ro: 'Obiceiuri de Crăciun și de Fărșang', hu: 'Karácsonyi és farsangi szokások' },
  { title: 'A víz szalad, a kő marad', ro: 'Dansuri din mai multe ținuturi', hu: 'Táncképek több vidékről' },
  { title: 'Fehérlófia', ro: 'Basm dansat', hu: 'Táncjáték' },
]

/** Romanian section: titles and occasions from the activity reports for 2023, 2024 and 2025. */
export const romanian: { year: string; items: { title: string; ro: string; hu: string }[] }[] = [
  {
    year: '2025',
    items: [
      { title: 'Mândru-i jocu din Câmpie', ro: 'premiera anului, 18 decembrie', hu: 'az év bemutatója, december 18.' },
      { title: 'Ce-ți doresc eu ție, dulce Românie', ro: 'Ziua Culturii Naționale, 15 ianuarie', hu: 'a román kultúra napja, január 15.' },
      { title: 'Mândră floare-i dragostea', ro: 'spectacol de Dragobete, 23 februarie', hu: 'Dragobete-műsor, február 23.' },
      { title: 'Pe la mândra din alt sat', ro: 'prezentat și la Năsăud', hu: 'Naszódon is műsoron volt' },
      { title: 'Dacă vesel se trăiește', ro: 'pentru elevi, februarie', hu: 'iskolásoknak, február' },
      { title: 'Lume bine te-am găsit', ro: 'pentru grădinițe, martie', hu: 'óvodásoknak, március' },
      { title: 'Drag mi-e cântecul și jocul', ro: 'spectacol de folclor', hu: 'folklórműsor' },
    ],
  },
  {
    year: '2024',
    items: ['Din valurile vremii', 'O vioară mică de-aș avea', 'Eu îmi fac viața frumoasă', 'Ușurică-i dragostea', 'De pe Mureșul meu drag', 'Flori de cântec, flori de mai']
      .map((title) => ({ title, ro: '', hu: '' })),
  },
  {
    year: '2023',
    items: [
      { title: 'Pe la noi pe sub fereastră', ro: 'colinde, cântece și jocuri din Câmpia Transilvaniei; premieră, 20 decembrie', hu: 'mezőségi kolindák, dalok és táncok; bemutató, december 20.' },
      { title: 'Miorița', ro: 'premiera anului 2022', hu: 'a 2022-es év bemutatója' },
      { title: 'Din Ardeal de pe Gurghiu', ro: 'spectacol aniversar Leontina Pop, 16 martie', hu: 'Leontina Pop jubileumi műsora, március 16.' },
      { title: 'La steaua care-a răsărit', ro: 'Ziua Culturii Naționale, 15 ianuarie', hu: 'a román kultúra napja, január 15.' },
      { title: 'Alunelul, alunelul, hai la joc', ro: 'pentru elevi', hu: 'iskolásoknak' },
      { title: 'Cânt și joc de Dragobete', ro: 'spectacol de Dragobete', hu: 'Dragobete-műsor' },
      { title: 'Din lada de zestre', ro: '', hu: '' },
      { title: 'De la lume adunate', ro: '', hu: '' },
      { title: 'Frumoasă lume cu dor', ro: '', hu: '' },
    ],
  },
]
