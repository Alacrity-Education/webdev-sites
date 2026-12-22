export type Program = [ymd: string, time: string | null, what: string]
export type Festival = {
  slug: string
  /** Full name, used as the page heading. */
  name: string
  /** The label in the official menu. */
  menu: string
  edition: string | null
  start: string
  end: string
  /** Start time of the last item, so that the page knows when the edition is over. */
  time?: string
  month: string
  place: string
  entry?: string
  /** Source of the dates, where official pages differ. */
  note?: string
  lead: string
  about: string[]
  program: Program[]
  lists: { title: string; items: string[] }[]
  photos: number[]
  poster: number | null
  links: [label: string, slug: string][]
  todo: string
}

/** In the order of the official menu. */
export const FESTIVALS: Festival[] = [
  {
    slug: 'pasti-in-maramures',
    name: 'Paști în Maramureș, Festivalul Satelor Maramureșene',
    menu: 'Paști în Maramureș – Festivalul Satelor Maramureșene',
    edition: null,
    start: '2026-04-13',
    end: '2026-04-13',
    time: '17:00',
    month: 'a doua zi de Paști',
    place: 'Muzeul Satului Maramureșean și Parcul Central',
    lead: 'A doua zi de Paști, satele Maramureșului se întâlnesc la Muzeul Satului: muzică, port, meșteșuguri și bucate.',
    about: [
      'Festivalul promovează satul tradițional maramureșean în zi de sărbătoare, într-⁠un loc autentic: Muzeul Satului Maramureșean din Sighetu Marmației. Este gândit ca o lecție deschisă despre obiceiurile locului, pentru tinerii din Maramureș și pentru turiști.',
      'Satele își deschid porțile gospodăriilor și le arată vizitatorilor obiceiuri, straie și mâncăruri de sărbătoare.',
    ],
    program: [
      [
        '2026-04-13',
        '13:00',
        'Moment religios oficiat de Protopopiatul Ortodox Sighet, apoi gospodăriile satelor și spectacol, la Muzeul Satului',
      ],
      ['2026-04-13', '17:00', 'Regal folcloric cu Ansamblul „Mara” și invitați, în Parcul Central'],
    ],
    lists: [
      {
        title: 'Invitați la regalul folcloric 2026',
        items: [
          'Denisa Bledea',
          'Frații Vlad',
          'Cristina Ardelean Bența',
          'Ileana Matus',
          'Oana Font',
          'Cristian Pomohaci',
          'Deți Iuga',
        ],
      },
    ],
    photos: [13],
    poster: null,
    links: [
      ['Anunțul ediției 2026', 'pasti-maramures-festivalul-satelor-maramuresene-2026'],
      ['Fotografii de la Muzeul Satului, 2026', 'pasti-maramures-2026'],
      ['Fotografii de la regalul folcloric, 2026', 'regal-folcloric-pasti-maramures-sighet-2026'],
    ],
    todo: 'programul ediției 2027',
  },
  {
    slug: 'folclor-mara',
    name: 'Festivalul Internațional de Folclor „Mara”',
    menu: 'Festivalul Internațional de Folclor „Mara”',
    edition: 'ediția a III-a',
    start: '2026-08-01',
    end: '2026-08-01',
    time: '18:00',
    month: 'august',
    place: 'Parcul Central',
    lead: 'Ansambluri din țară și din străinătate, în paradă și pe scenă, în Parcul Central.',
    about: [
      'Festivalul poartă numele ansamblului folcloric al Centrului Cultural. În 2026 a avut loc în Zilele Sighetului, alături de Târgul Meșteșugarilor.',
      'Prezentatoarea ediției 2026 a fost actrița Dorina Roman.',
    ],
    program: [
      ['2026-08-01', '17:00', 'Parada ansamblurilor participante'],
      ['2026-08-01', '18:00', 'Spectacol folcloric'],
    ],
    lists: [
      {
        title: 'Ansambluri anunțate în 2026',
        items: [
          '„Unghenenii”, Republica Moldova',
          '„Speranța”, Ucraina',
          '„Veteranii”, Timiș',
          '„Dumbrăvița”, Brașov',
          '„Junii Gugulani”, Caraș-Severin',
          '„Cerbălana”, Hunedoara',
          '„Cununa”, Agnita, Sibiu',
          '„Brâulețul”, Olt',
          '„Cununa Someșană”, Bistrița-Năsăud',
          '„Mara”, Maramureș',
        ],
      },
      {
        title: 'Soliști',
        items: [
          'Valeria Arnăutu',
          'Cristina Ciovaga',
          'Marcel Părău',
          'Ileana Matus',
          'Ionela Bran',
          'Elena Șiman',
          'Mariana Suciu Neidoni',
        ],
      },
    ],
    photos: [16, 23],
    poster: 40,
    links: [
      ['Anunțul ediției 2026', 'festivalul-international-de-folclor-mara-editia-iii-'],
      ['Fotografii de la ediția 2026', 'festivalul-international-de-folclor-mara-editia-iii-2026'],
    ],
    todo: 'data și ansamblurile ediției 2027',
  },
  {
    slug: 'floare-de-colt',
    name: 'Gala Folk „Floare de Colț”',
    menu: 'Gala Folk „Floare de Colț”',
    edition: 'ediția a XIV-a',
    start: '2026-08-15',
    end: '2026-08-16',
    time: '18:30',
    month: 'august',
    place: 'Parcul „Grădina Morii”',
    note: 'Orele sunt cele de pe afișul festivalului, publicat pe 22 iulie 2026.',
    lead: 'Festivalul Național-Concurs de Muzică Folk: două seri cu tineri interpreți și artiști consacrați, în aer liber.',
    about: [
      'Prima seară este a concursului, a doua aduce premiile. În ambele seri urcă pe scenă și invitați în recital.',
      'Prezentatorul ediției 2026 a fost Adrian Păduraru.',
    ],
    program: [
      [
        '2026-08-15',
        '18:30',
        'Concursul de muzică folk. Recitaluri: Tatiana și Marius Ojog, Florin Săsărman, Cristi Dumitrașcu și Planul B, Narcisa Suciu cu Ciprian Mateian și Mihai Neniță',
      ],
      [
        '2026-08-16',
        '18:30',
        'Premierea concursului. Recitaluri: Grupul Folk Clasic, Cătălin Stepa și Aurelian Epuraș, Emeric Imre cu Marius Roje și Mickael Vanca, Ducu Bertzi și Constantin Neculae',
      ],
    ],
    lists: [],
    photos: [17],
    poster: 39,
    links: [
      [
        'Înscrieri: regulamentul și fișa ediției 2026',
        'inscrieri-la-festivalul-concurs-national-de-muzica-folk-floare-de-colt-2026',
      ],
      ['Fotografii din prima zi, 2026', 'festivalul-concurs-national-de-folk-floare-de-colt-2026'],
      ['Fotografii din a doua zi, 2026', 'floare-de-colt-2026-ziua-ii-'],
    ],
    todo: 'perioada de înscriere pentru ediția 2027',
  },
  {
    slug: 'medieval-eternul-maramures',
    name: 'Festivalul Medieval „Eternul Maramureș”',
    menu: 'Festivalul Medieval „Eternul Maramureș”',
    edition: 'ediția a XV-a',
    start: '2026-05-16',
    end: '2026-05-17',
    time: '22:15',
    month: 'mai',
    place: 'Parcul „Grădina Morii”',
    note: 'Zilele sunt cele din anunțul festivalului, 13 mai 2026. Calendarul anului dă 14–17 mai pentru toată sărbătoarea „Sighet 700”.',
    lead: 'Un sat medieval în parc, cu ateliere, lupte, dansuri de curte și concerte.',
    about: [
      'Ediția 2026 a făcut parte din „Sighet 700”, sărbătoarea celor 700 de ani de la prima atestare documentară a orașului, între 14 și 17 mai.',
      'La atelierele din parc: gastronomie medievală și tradițională, tir cu arcul, lupte, muzică, dansuri de la curțile domnești, caligrafie, broderie, pictură și sculptură.',
    ],
    program: [
      ['2026-05-14', '15:30', 'Parada asociațiilor medievale pe străzile Sighetului'],
      ['2026-05-16', '10:00', 'Trezirea satului medieval, apoi ateliere de la ora 11.00'],
      [
        '2026-05-16',
        '17:00',
        'Concerte: Maramorus Barbarorum și Jessa Beck, Lupus Dacus, Mpyre, Frații Jdieri, Damian Drăghici & Brothers, Smiley',
      ],
      ['2026-05-17', '10:00', 'Trezirea satului medieval, apoi ateliere de la ora 11.00'],
      [
        '2026-05-17',
        '17:00',
        'Concerte: Lupus Dacus, CD Retro, Cuibul, Găvrilă & Click, Cedry2k, Dirty Shirt, Zdob și Zdub',
      ],
    ],
    lists: [
      {
        title: 'Asociații la parada din 2026',
        items: [
          'Maramorus Barbarorum',
          'Asociația „Valea Verde” – Redivivus',
          'Asociația Etnoculturală „Sarasău – Leagăn de Dor”',
          'Asociația Culturală „Asserculis”',
          'Ileana Vassiliev, Asociația Ancestral',
          'Asociația „Cnejii de Maramureș”',
        ],
      },
    ],
    photos: [14, 15],
    poster: null,
    links: [
      ['Anunțul festivalului, 2026', 'sighet-700-festivalul-medieval-eternul-maramures'],
      ['Programul complet „Sighet 700”', 'sighet-700-o-istorie-cat-tara-maramuresului'],
      ['Fotografii de la ediția 2026', 'festivalul-medieval-eternul-maramures-sighet-700'],
    ],
    todo: 'data și programul ediției 2027',
  },
  {
    slug: 'poezie',
    name: 'Festivalul Internațional de Poezie',
    menu: 'Festivalul Internațional de Poezie',
    edition: 'ediția a 53-a',
    start: '2026-09-24',
    end: '2026-09-26',
    time: '14:30',
    month: 'septembrie',
    place: 'Centrul Cultural, Memorialul Sighet și Muzeul Satului',
    note: 'Zilele sunt cele din programul publicat pe 18 septembrie 2026. Calendarul aprobat în martie dădea 23–25 septembrie și 15–17 octombrie.',
    lead: 'Unul dintre cele mai vechi festivaluri de poezie din România: trei zile de recitaluri, dezbateri și premii.',
    about: [
      'La Sighet vin poeți din țară și de peste hotare. Programul din 2026 a dus de la Centrul Cultural la Memorialul Sighet, la Muzeul Satului și, în ultima seară, la Desești, la Serile de Poezie „Nichita Stănescu”.',
      'În 2026, la deschidere au vorbit, între alții, Ana Blandiana, Gheorghe Mihai Bârlea, Ioan Dorel Todea și George Vulturescu.',
    ],
    program: [
      [
        '2026-09-24',
        '12:30',
        'Dezbatere „Sighet 700 – Un topos în geografia literară românească”, la Primărie',
      ],
      [
        '2026-09-24',
        '17:00',
        'Festivitatea de premiere și recitalul premiaților, la Centrul Cultural',
      ],
      ['2026-09-24', '20:30', 'Recital de poezie'],
      [
        '2026-09-25',
        '10:00',
        'Vizită la expoziția „Obsesii” a sculptorului Ioan Pop Vereta, la Centrul Cultural-Pastoral „Sfântul Iosif Mărturisitorul”',
      ],
      [
        '2026-09-25',
        '12:00',
        'Inaugurarea Centrului multifuncțional al Memorialului Sighet, cu Ana Blandiana',
      ],
      [
        '2026-09-25',
        '17:00',
        '„Mărturii din închisori”, teatru-document al Secției de Teatru a Centrului Cultural',
      ],
      [
        '2026-09-25',
        '20:30',
        'Recitalul poeților invitați, în Spațiul de reculegere și rugăciune al Memorialului',
      ],
      [
        '2026-09-26',
        '11:00',
        'Dezbatere, recital și prezentări de volume la Muzeul Satului, str. Muzeului nr. 1',
      ],
      ['2026-09-26', '14:30', 'Plecarea spre Desești, la Serile de Poezie „Nichita Stănescu”'],
    ],
    lists: [],
    photos: [18, 19],
    poster: 43,
    links: [
      [
        'Programul complet al ediției 2026',
        'festivalul-international-de-poezie-de-la-sighetu-marmatiei-editia-53-2426-septembrie-2026',
      ],
      [
        'Premiile ediției 2026',
        'premiile-festivalului-international-de-poezie-de-la-sighetu-marmatiei-editia-53-2026',
      ],
    ],
    todo: 'data ediției 2027 și regulamentul premiilor',
  },
  {
    slug: 'poveste-de-craciun',
    name: 'Poveste de Crăciun',
    menu: 'Poveste de Crăciun',
    edition: null,
    start: '2026-12-05',
    end: '2026-12-31',
    month: 'decembrie',
    place: 'Parcul din centrul orașului',
    lead: 'Luna decembrie la Sighet: iluminatul festiv, colinde în parc și sosirea lui Moș Crăciun.',
    about: [
      'În 2026, seara de deschidere a adus aprinderea luminilor, colinde și un concert al lui Cristian Porcari.',
      'Au colindat copiii de la Grădinița nr. 8 și de la Clubul Copiilor, Corul „Melody” al Colegiului Național „Regele Ferdinand”, Simona Pașca Ursitoare și elevii Școlii de Artă „Gheorghe Chivu”.',
      'Calendarul Centrului Cultural dă pentru „Poveste de Crăciun” perioada 5–31 decembrie, cu organizarea Casei de Cultură.',
    ],
    program: [],
    lists: [],
    photos: [20],
    poster: null,
    links: [
      [
        'Seara de deschidere, 2026',
        'poveste-de-craciun-la-sighet-o-seara-care-luminile-au-aprins-magia-suflete',
      ],
      ['Spectacolul „Poveste de Crăciun”, 2025', 'sighet-spectacol-poveste-de-craciun'],
    ],
    todo: 'programul pe zile, între 5 și 31 decembrie',
  },
  {
    slug: 'marmatia',
    name: 'Festivalul de Datini și Obiceiuri de Iarnă „Marmația”',
    menu: 'Festivalul de Datini și Obiceiuri de Iarnă „Marmația”',
    edition: 'ediția 58',
    start: '2026-12-27',
    end: '2026-12-27',
    time: '19:00',
    month: '27 decembrie',
    place: 'Centrul orașului',
    lead: 'Primul festival de acest fel din țară. În fiecare an, pe 27 decembrie, cetele și colindătorii trec în alai prin centrul Sighetului.',
    about: [
      'Festivalul păstrează datinile și obiceiurile de iarnă și le dă mai departe: spectacole, concerte de colinde, expoziții și o sesiune națională de comunicări despre obiceiurile de iarnă.',
      'Evenimentele se țin de regulă între 5 și 26 decembrie, cu punctul culminant pe 27 decembrie și cu sesiunea de comunicări pe 28 decembrie. Sesiunile științifice se organizează din 1970, de la a doua ediție.',
      'Ediția 2026 are sprijinul financiar al Consiliului Județean Maramureș.',
    ],
    program: [
      ['2026-12-27', '12:00', 'Alaiul tradițional, parada formațiilor în centrul orașului'],
      [
        '2026-12-27',
        '15:00',
        'Spectacol și obiceiuri de iarnă, programul formațiilor participante',
      ],
      ['2026-12-27', '19:00', 'Nicolae Botgros și orchestra „Lăutarii” din Chișinău'],
    ],
    lists: [
      {
        title: 'De unde au venit formațiile în 2025',
        items: [
          'Maramureș: Vadu Izei, Săpânța, Rogoz, Ieud, Berbești, Săliștea de Sus, Rona de Jos, Bârsana, Băiuț, Ruscova, Petrova, Leordina, Călinești, Vișeu de Jos',
          'Din țară: Bihor, Solovăstru, Vatra Moldoviței, Bistrița-Năsăud, Borca, Vârfu Câmpului',
          'Republica Moldova: Dondușeni',
          'Din Sighet: Clubul Copiilor, Școala de Artă „Gheorghe Chivu”, Viflaimul din Iapa',
        ],
      },
    ],
    photos: [1, 11],
    poster: 30,
    links: [
      [
        'Anunțul ediției 2026',
        'festivalul-de-datini-si-obiceiuri-de-iarna-marmatia-editia-58-2026',
      ],
      [
        'Fotografii de la alaiul din 2025',
        'festivalul-de-datini-si-obiceiuri-marmatia-sighetu-marmatiei-editia-57-2025',
      ],
      ['Fotografii de pe scenă, 2025', 'festivalul-de-datini-si-obiceiuri-de-iarna-marmatia-2025'],
      [
        'Formațiile participante în 2025',
        'centrul-cultural-sighetu-marmatiei-adreseaza-sincere-multumiri-tuturor-formatiilor-participante-la-festivalul-de-datini-si-obiceiuri-de-iarna-marmatia-editia-57-desfasurat-la-sighetu-marmatiei',
      ],
    ],
    todo: 'lista formațiilor din 2026 și programul sesiunii de comunicări',
  },
]
