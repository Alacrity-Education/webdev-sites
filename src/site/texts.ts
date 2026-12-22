import type { PageKey, Tr } from './i18n'

export const DESCRIPTIONS: Record<PageKey, Tr> = {
  home: {
    ro: 'Teatrul „Andrei Mureșanu” din Sfântu Gheorghe, pe scurt TAM: programul lunar, repertoriul curent, bilete și contact.',
    en: '“Andrei Mureșanu” Theatre in Sfântu Gheorghe, TAM for short: monthly programme, current repertoire, tickets and contact.',
    hu: 'A sepsiszentgyörgyi „Andrei Mureșanu” Színház, röviden TAM: havi program, aktuális előadások, jegyek és kapcsolat.',
  },
  about: {
    ro: 'Despre TAM, teatrul de limbă română din Sfântu Gheorghe, înființat în 1987.',
    en: 'About TAM, the Romanian-language theatre in Sfântu Gheorghe, established in 1987.',
    hu: 'A TAM-ról, az 1987-ben alapított sepsiszentgyörgyi román nyelvű színházról.',
  },
  halls: {
    ro: 'Sala Arta, cu 100 de locuri, și viitoarea Sală Atelier. Planuri și schițe tehnice.',
    en: 'The Arta hall, with 100 seats, and the future Atelier hall. Technical plans and sketches.',
    hu: 'A 100 férőhelyes Arta terem és a leendő Atelier terem. Műszaki tervek és vázlatok.',
  },
  team: {
    ro: 'Echipa Teatrului „Andrei Mureșanu” și spectacolele din repertoriul curent în care joacă fiecare.',
    en: 'The team of the “Andrei Mureșanu” Theatre and the current shows each member plays in.',
    hu: 'Az „Andrei Mureșanu” Színház csapata és az aktuális előadások, amelyekben játszanak.',
  },
  info: {
    ro: 'Rapoarte de activitate și alte documente de interes public ale Teatrului „Andrei Mureșanu”.',
    en: 'Activity reports and other public interest documents of the “Andrei Mureșanu” Theatre.',
    hu: 'Az „Andrei Mureșanu” Színház tevékenységi jelentései és más közérdekű dokumentumai.',
  },
  programme: {
    ro: 'Programul lunar al Teatrului „Andrei Mureșanu”: ultimul program publicat în PDF și reprezentațiile anunțate în toamna 2026.',
    en: 'Monthly programme of the “Andrei Mureșanu” Theatre: the latest published PDF and the performances announced for autumn 2026.',
    hu: 'Az „Andrei Mureșanu” Színház havi programja: a legutóbbi PDF és a 2026 őszére meghirdetett előadások.',
  },
  shows: {
    ro: 'Repertoriul curent al Teatrului „Andrei Mureșanu”: 20 de spectacole, cu distribuții, durată și premiere.',
    en: 'Current repertoire of the “Andrei Mureșanu” Theatre: 20 shows, with casts, durations and premieres.',
    hu: 'Az „Andrei Mureșanu” Színház aktuális előadásai: 20 előadás szereposztással, időtartammal, bemutatóval.',
  },
  festivals: {
    ro: 'Eva FilmMakers Fest, Festivalul DbutanT, Împreună pentru România și Teatrul VR 360.',
    en: 'Eva FilmMakers Fest, the DbutanT Festival, Together for Romania and VR 360 Theatre.',
    hu: 'Eva FilmMakers Fest, DbutanT Fesztivál, Együtt Romániáért és VR 360 Színház.',
  },
  archive: {
    ro: 'Arhiva Teatrului „Andrei Mureșanu”: spectacole din stagiunile 2020/2021, 2021/2022 și 2022/2023.',
    en: 'Archive of the “Andrei Mureșanu” Theatre: shows from the 2020/2021, 2021/2022 and 2022/2023 seasons.',
    hu: 'Az „Andrei Mureșanu” Színház archívuma: a 2020/2021-es, 2021/2022-es és 2022/2023-as évad előadásai.',
  },
  press: {
    ro: 'Comunicate de presă și articole despre Teatrul „Andrei Mureșanu”.',
    en: 'Press releases and articles about the “Andrei Mureșanu” Theatre.',
    hu: 'Sajtóközlemények és cikkek az „Andrei Mureșanu” Színházról.',
  },
  tickets: {
    ro: 'Bilete la Teatrul „Andrei Mureșanu”: rezervări la telefon și bilete pe Entertix.',
    en: 'Tickets for the “Andrei Mureșanu” Theatre: booking by phone and tickets on Entertix.',
    hu: 'Jegyek az „Andrei Mureșanu” Színházba: telefonos foglalás és jegyek az Entertixen.',
  },
  contact: {
    ro: 'Adresa, telefoanele și adresele de e-mail ale Teatrului „Andrei Mureșanu” din Sfântu Gheorghe.',
    en: 'Address, phone numbers and e-mail addresses of the “Andrei Mureșanu” Theatre in Sfântu Gheorghe.',
    hu: 'A sepsiszentgyörgyi „Andrei Mureșanu” Színház címe, telefonszámai és e-mail-címei.',
  },
}

/** The theatre's own text, in its three published versions. */
export const ABOUT: Tr<string[]> = {
  ro: [
    'Înființat în 1987, TAM este singurul teatru de limbă română din regiunea Harghita-Covasna și funcționează ca un pilon important pentru comunitatea românească locală.',
    'Cu o istorie bogată în producții remarcabile, TAM aduce pe scenă atât piese clasice, cât și contemporane, fiind deschis tendințelor actuale din lumea teatrului. În acest sens, colaborăm atât cu regizori reputați precum Radu Afrim, Alexandru Dabija, Bobi Pricop, Cristian Ban, Eugen Jebeleanu sau Eugen Gyemant, artiști care au redefinit peisajul teatral din România, cât și cu trupe de teatru experimental, cum ar fi trupa Reactor din Cluj.',
    'Dincolo de repertoriul divers, TAM este și un loc al întâlnirilor culturale. După ani în care am organizat festivaluri de prestigiu precum Festivalul ATELIER sau Trans.form@, am ajuns să fim cei mai mari susținători ai tinerelor talente din domeniul teatral. Grăitor în acest sens este Festivalul-Concurs DbutanT, care funcționează ca o rampă de lansare a absolvenților universităților de profil.',
    'Notabil în evoluția noastră este și anul 2020, când, identificând noile nevoi ale publicului, create pe fondul pandemiei de COVID-19, am devenit pionieri la nivel național în materie de teatru VR360. Primul spectacol VR360 din România, „Zbor deasupra unui cuib de cuci” în regia lui Eugen Gyemant, este disponibil și azi pe platforma teatruvr.ro, unde, între timp, au fost adăugate și alte spectacole, atât pentru publicul matur, cât și pentru copii.',
    'Specifică Teatrului „Andrei Mureșanu” este preocuparea constantă pentru tânăra generație, fiind singurul teatru din regiune care produce spectacole pentru copii în limba română. Toate acestea și multe altele fac ca TAM să fie și să rămână un loc vibrant și dinamic, deschis colaborărilor internaționale și turneelor ce duc magia teatrului nostru dincolo de granițe.',
  ],
  en: [
    'Established in 1987, TAM is the only Romanian-language theatre in the Harghita-Covasna region and functions as an important pillar for the local Romanian community.',
    'With a rich history of remarkable productions, TAM brings to the stage both classic and contemporary plays, being open to current trends in the theatre world. In this sense, we collaborate with renowned directors such as Radu Afrim, Alexandru Dabija, Bobi Pricop, Cristian Ban, Eugen Jebeleanu or Eugen Gyemant, artists who have redefined the Romanian theatrical landscape, as well as with experimental theatre groups such as the Reactor group from Cluj.',
    'Beyond its diverse repertoire, TAM is also a place of cultural encounters. After years of organizing prestigious festivals such as the ATELIER Festival or Trans.form@, we have become the biggest supporters of young theatrical talent. The DbutanT Festival-Competition, which acts as a springboard for university graduates, is a good example.',
    'Also notable in our evolution is the year 2020, when, identifying new audience needs created amid the COVID-19 pandemic, we pioneered VR360 theatre nationwide. The first VR360 show in Romania, “Zbor deasupra unui cuib de cuci” (One Flew Over the Cuckoo’s Nest), directed by Eugen Gyemant, is still available today on the teatruvr.ro platform, where, in the meantime, other shows have been added, both for adults and children.',
    'The “Andrei Mureșanu” Theatre is also constantly concerned about the young generation, being the only theatre in the region that produces shows for children in Romanian. All this and much more makes TAM a vibrant and dynamic place, open to international collaborations and tours that take the magic of our theatre beyond borders.',
  ],
  hu: [
    'Az 1987-ben alapított TAM az egyetlen román nyelvű színház a Hargita-Kovászna régióban, és a helyi román közösség fontos pilléreként működik.',
    'A TAM kiemelkedő produkciók gazdag történelmével klasszikus és kortárs darabokat egyaránt színpadra állít, nyitott a színházi világ aktuális trendjei iránt. Ebben a tekintetben olyan neves rendezőkkel dolgozunk együtt, mint Radu Afrim, Alexandru Dabija, Bobi Pricop, Cristian Ban, Eugen Jebeleanu vagy Eugen Gyemant, olyan művészekkel, akik újradefiniálták a román színházi tájat, valamint olyan kísérleti színházi csoportokkal, mint a kolozsvári Reactor csoport.',
    'Sokszínű repertoárján túl a TAM a kulturális találkozások helyszíne is. Miután évek óta olyan rangos fesztiválokat szervezünk, mint az ATELIER Fesztivál vagy a Trans.form@, a fiatal színházi tehetségek legnagyobb támogatóivá váltunk. Jó példa erre a DbutanT Fesztivál-verseny, amely ugródeszkaként szolgál az egyetemet végzettek számára.',
    'Fejlődésünkben szintén figyelemre méltó a 2020-as év, amikor a COVID-19 járvány közepette kialakult új közönségigényeket felismerve országszerte úttörő szerepet játszottunk a VR360 színházban. Az első romániai VR360 előadás, az Eugen Gyemant által rendezett „Száll a kakukk fészkére” ma is elérhető a teatruvr.ro platformon, ahol időközben további előadásokkal bővült a kínálat, felnőtteknek és gyerekeknek egyaránt.',
    'Az „Andrei Mureșanu” Színház sajátossága, hogy folyamatosan foglalkozik a fiatalabb generációval, mivel a régióban az egyetlen olyan színház, amely román nyelvű előadásokat készít gyerekeknek. Mindez és még sok minden más teszi a TAM-ot élénk és dinamikus hellyé, nyitottá a nemzetközi együttműködésekre és turnékra, amelyek színházunk varázsát a határokon túlra viszik.',
  ],
}

export const FESTIVALS: { id: string; photo?: number; title: Tr; when?: Tr; text: Tr; link?: [string, string] }[] = [
  {
    id: 'eva',
    photo: 3,
    title: { ro: 'Eva FilmMakers Fest, ediția a IV-a', en: 'Eva FilmMakers Fest, 4th edition', hu: 'Eva FilmMakers Fest, 4. kiadás' },
    when: { ro: '20–27 septembrie 2024', en: '20–27 September 2024', hu: '2024. szeptember 20–27.' },
    text: {
      ro: 'Ediția din 2024 a fost dedicată exclusiv filmelor regizate de femei, cu creații ale regizoarelor din România și Ungaria, spectacole de teatru, Drive-In Cinema și întâlniri cu publicul. Festivalul este realizat de Casa de Cultură „Kónya Ádám”, prin Cinematograful Arta, și Teatrul „Andrei Mureșanu”.',
      en: 'The 2024 edition was dedicated exclusively to films directed by women, with works by directors from Romania and Hungary, theatre performances, Drive-In Cinema and meetings with the audience. The festival is organised by the “Kónya Ádám” House of Culture, through the Arta Cinema, and the “Andrei Mureșanu” Theatre.',
      hu: 'A 2024-es kiadást kizárólag nők által rendezett filmeknek szentelték: romániai és magyarországi rendezőnők alkotásai, színházi előadások, Drive-In mozi és közönségtalálkozók szerepeltek a műsoron. A fesztivált a Kónya Ádám Művelődési Ház az Arta Mozi révén és az „Andrei Mureșanu” Színház szervezi.',
    },
    link: ['Facebook', 'https://www.facebook.com/profile.php?id=100072173072439'],
  },
  {
    id: 'dbutant',
    photo: 4,
    title: { ro: 'Festivalul DbutanT 2024', en: 'DbutanT Festival 2024', hu: 'DbutanT Fesztivál 2024' },
    when: { ro: '13–19 octombrie 2024', en: '13–19 October 2024', hu: '2024. október 13–19.' },
    text: {
      ro: 'Începând din anul 2016, Teatrul „Andrei Mureșanu” din Sfântu Gheorghe, cu suportul AFCN, organizează festivalul DbutanT, conceput să funcționeze ca un motor de căutare și promovare a artiștilor aflați la început de drum. Fiecare ediție este dedicată câte unui domeniu teatral, respectiv actorie, regie, dramaturgie, coregrafie și scenografie.',
      en: 'Since 2016, the “Andrei Mureșanu” Theatre in Sfântu Gheorghe, with the support of AFCN, has organised the DbutanT festival, designed to function as a search and promotion engine for artists at the beginning of their career. Each edition is dedicated to one theatrical field: acting, directing, dramaturgy, choreography or scenography.',
      hu: '2016 óta a sepsiszentgyörgyi „Andrei Mureșanu” Színház az AFCN támogatásával szervezi a DbutanT fesztivált, amelynek célja, hogy a pályájuk elején álló művészek számára kereső- és népszerűsítő motorként működjön. Minden kiadás egy-egy színházi területnek van szentelve, nevezetesen a színészetnek, a rendezésnek, a dramaturgiának, a koreográfiának és a szcenográfiának.',
    },
  },
  {
    id: 'impreuna',
    photo: 5,
    title: { ro: 'Împreună pentru România', en: 'Together for Romania', hu: 'Együtt Romániáért' },
    when: { ro: '27 noiembrie – 2 decembrie (anul nu este precizat)', en: '27 November – 2 December (year not stated)', hu: 'november 27. – december 2. (az év nincs megadva)' },
    text: {
      ro: 'Un eveniment special dedicat Zilei Naționale, care în ultimii trei ani s-a transformat într-un adevărat festival ce elogiază limba și cultura română.',
      en: 'A special event dedicated to Romania’s National Day, which over the last three years has become a true festival celebrating the Romanian language and culture.',
      hu: 'Románia nemzeti ünnepének szentelt különleges esemény, amely az utóbbi három évben a román nyelvet és kultúrát ünneplő valódi fesztivállá vált.',
    },
  },
  {
    id: 'vr',
    title: { ro: 'Teatrul VR 360', en: 'VR 360 Theatre', hu: 'VR 360 Színház' },
    text: {
      ro: 'Teatrul VR 360 presupune vizionarea unui spectacol de teatru cu ajutorul unei căști VR, prin intermediul căreia spectatorul este transpus în inima poveștii, privind jocul actoricesc din prisma unui personaj sau chiar din perspectiva unui alt actor, trăind la o intensitate maximă experiența.',
      en: 'VR 360 theatre involves watching a theatre performance with the help of a VR headset, through which the spectator is transported into the heart of the story, watching the acting from the perspective of a character, or even of another actor, living the experience at maximum intensity.',
      hu: 'A VR 360 színház egy színházi előadás megtekintését jelenti egy VR headset segítségével, amelyen keresztül a néző a történet középpontjába kerül, egy szereplő vagy akár egy másik színész szemszögéből figyeli a színészi játékot, maximális intenzitással átélve az élményt.',
    },
    link: ['teatruvr.ro', 'https://teatruvr.ro/'],
  },
]
