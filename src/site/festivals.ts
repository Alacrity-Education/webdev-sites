import { OFFICIAL } from './facts'

const UP = `${OFFICIAL}/wp-content/uploads`

export type Festival = {
  slug: string
  name: string
  full: string
  edition: string
  start: string
  end: string
  lead: string
  poster?: string
  who: string
  about: string[]
  /** Dated steps of the 2026 edition. */
  steps: [string, string][]
  lists: { title: string; items: string[] }[]
  prizes: { title: string; rows: [string, string][] }[]
  fee: string
  docs: [string, string][]
  source: string
}

export const FESTIVALS: Festival[] = [
  {
    slug: 'face-of-dance',
    name: 'Face of Dance',
    full: 'Festivalul Național de Dans „Face of Dance”',
    edition: 'ediția a V-a',
    start: '2026-11-07',
    end: '2026-11-07',
    lead: 'O zi de concurs pentru copiii și tinerii care studiază dansul, de la clasic la breakdance.',
    poster: '22',
    who: 'Copii și tineri de 4–19 ani din cluburi și palate ale copiilor, școli, licee, asociații și centre culturale',
    about: [
      'Fiecare școală de dans își înscrie momentele pe disciplină, categorie de vârstă și secțiune. Juriul, format din 3 până la 5 membri, notează coregrafia, tehnica, sincronizarea și interpretarea cu costumația.',
      'La grupuri, categoria se stabilește după media de vârstă a dansatorilor. Un participant poate avea cel mult 4 evoluții.',
    ],
    steps: [
      ['23 octombrie 2026', 'Ultima zi de înscriere'],
      ['7 noiembrie 2026, ora 10:00', 'Festivalul, la Centrul Cultural; intrare liberă în limita locurilor'],
    ],
    lists: [
      { title: 'Discipline', items: ['Clasic / Contemporan', 'Street dance / Breakdance', 'Dans de caracter / Folclor stilizat', 'Open'] },
      { title: 'Categorii de vârstă', items: ['Baby, 4–6 ani', 'Mini, 7–9 ani', 'Copii, 10–12 ani', 'Juniori, 13–15 ani', 'Seniori, 16–19 ani'] },
      { title: 'Secțiuni', items: ['Solo: 1–2 minute', 'Duo / Trio: 1–2:30 minute', 'Grup, 4–9 dansatori: 2–3:30 minute', 'Ansamblu, 10–20 dansatori: 2–4:30 minute'] },
    ],
    prizes: [{ title: 'Premii', rows: [['Trofeul Face of Dance', 'cel mai bun moment'], ['Premiile I, II și III', 'trofeu, diplomă și medalie']] }],
    fee: 'Fără taxă de participare. Deplasarea, cazarea și masa sunt în grija participanților.',
    docs: [['Regulamentul Face of Dance 2026', `${UP}/2026/09/REGULAMENT_FACE_OF_DANCE_2026.pdf`]],
    source: `${OFFICIAL}/face-of-dance-2026/`,
  },
  {
    slug: 'stelele-cetatii',
    name: 'Stelele Cetății',
    full: 'Festivalul-Concurs Național de Muzică Pop „Stelele Cetății”',
    edition: 'ediția a XLIII-a',
    start: '2026-10-24',
    end: '2026-10-25',
    lead: 'Concurs pentru tineri interpreți, care promovează și creația compozitorilor români.',
    who: 'Interpreți de 15–23 de ani care nu au câștigat trofeul la edițiile precedente',
    about: [
      'La preselecție, concurenții trimit două melodii, dintre care cel puțin una în limba română, din creația compozitorilor români.',
      'Juriul este format din compozitori, interpreți, muzicologi și alte personalități ale muzicii ușoare românești. Contează calitățile și tehnica vocală, intonația, interpretarea, ținuta scenică și alegerea piesei.',
    ],
    steps: [
      ['8 octombrie 2026', 'Ultima zi de înscriere'],
      ['12 octombrie 2026', 'Anunțarea finaliștilor'],
      ['24 octombrie 2026, ora 17:00', 'Concursul de interpretare, în Sala Mare'],
      ['25 octombrie 2026, ora 18:00', 'Gala laureaților, în Sala Mare; intrare liberă'],
    ],
    lists: [],
    prizes: [
      {
        title: 'Premii',
        rows: [
          ['Trofeul „Stelele Cetății”', '5.000 lei'],
          ['Premiul I', '4.000 lei'],
          ['Premiul II', '3.000 lei'],
          ['Premiul III', '2.000 lei'],
          ['4 mențiuni', '1.000 lei fiecare'],
        ],
      },
    ],
    fee: 'Fără taxă de participare. Cazarea și masa sunt în grija concurenților.',
    docs: [['Regulamentul și fișa de înscriere, Stelele Cetății 2026', `${UP}/2026/09/Regulament_STELELE_CETATII_DEVA_2026.pdf`]],
    source: `${OFFICIAL}/stelele-cetatii-deva-2026/`,
  },
  {
    slug: 'deva-music-star',
    name: 'Deva Music Star',
    full: 'Festivalul-Concurs Național de Muzică Pop pentru Copii și Adolescenți „Deva Music Star”',
    edition: 'ediția a XII-a',
    start: '2026-06-13',
    end: '2026-06-14',
    lead: 'Concurs de interpretare pentru copii și adolescenți, cu preselecție online și finală live la Deva.',
    who: 'Copii și adolescenți de 6–14 ani; în cazuri excepționale, și mai mici',
    about: [
      'Fiecare concurent alege două piese, dintre care una poate fi internațională, de cel mult 4 minute fiecare. Finaliștii cântă live în fața juriului, la Deva.',
      'Juriul urmărește repertoriul potrivit vârstei, intonația, simțul ritmic, calitatea interpretării și prezența scenică.',
    ],
    steps: [
      ['28 mai 2026, ora 16:00', 'Sfârșitul înscrierilor'],
      ['2 iunie 2026', 'Anunțarea finaliștilor'],
      ['13 iunie 2026, ora 16:00', 'Concursul, pe categorii de vârstă'],
      ['14 iunie 2026, ora 12:00', 'Gala laureaților'],
    ],
    lists: [{ title: 'Categorii de vârstă', items: ['6–8 ani', '9–11 ani', '12–14 ani'] }],
    prizes: [
      {
        title: 'Premii',
        rows: [['Trofeul Deva Music Star', '2.500 lei']],
      },
      {
        title: 'La fiecare categorie de vârstă',
        rows: [['Premiul I', '1.500 lei'], ['Premiul II', '1.000 lei'], ['Premiul III', '800 lei'], ['2 premii speciale', '400 lei fiecare']],
      },
    ],
    fee: 'Fără taxă de înscriere. Transportul, cazarea și masa sunt în grija concurenților.',
    docs: [
      ['Regulamentul Deva Music Star 2026', `${UP}/2026/05/REGULAMENT-DMS-2026.pdf`],
      ['Fișa de înscriere, Deva Music Star 2026', `${UP}/2026/05/FISA-DE-INSCRIERE-Deva-Music-Star-2026.pdf`],
    ],
    source: `${OFFICIAL}/deva-music-star-2026/`,
  },
  {
    slug: 'liviu-oros',
    name: 'Liviu Oros',
    full: 'Festivalul Național de Umor „Liviu Oros”',
    edition: 'ediția a XXV-a',
    start: '2026-10-09',
    end: '2026-10-10',
    lead: 'Epigramă, caricatură, lansări de carte și portrete desenate în oraș.',
    poster: '23',
    who: 'Epigramiști din țară și din străinătate; caricaturiști debutanți sau consacrați din România',
    about: [
      'Festivalul are două concursuri: Concursul Internațional de Epigrame „Epigramissima” și Concursul Național de Grafică Umoristică. Lucrările câștigătoare la caricatură intră într-⁠un calendar cu o selecție din expoziție.',
      'În 2026 programul a mai cuprins atelierul „Ucenicul cartoonist”, portrete desenate în Piața Unirii și în Parcul Municipal „Cetate”, lansări de carte în Amfiteatrul „Liviu Oros” și vernisajul Salonului de Caricatură, în Holul Mare.',
    ],
    steps: [
      ['30 septembrie 2026', 'Ultima zi pentru trimiterea lucrărilor'],
      ['9 octombrie 2026, ora 10:00', 'Atelierul „Ucenicul cartoonist”'],
      ['9 octombrie 2026, ora 17:30', 'Portrete desenate, în Piața Unirii'],
      ['10 octombrie 2026, ora 12:00', 'Portrete desenate, în Parcul Municipal „Cetate”'],
      ['10 octombrie 2026, ora 18:00', 'Lansări de carte și premiere, în Amfiteatrul „Liviu Oros”'],
      ['10 octombrie 2026, ora 19:00', 'Vernisajul Salonului de Caricatură, în Holul Mare'],
    ],
    lists: [
      { title: 'Teme la epigramă', items: ['„Parale(le) ilegale”: două epigrame', 'Temă liberă: două epigrame'] },
      { title: 'Teme la caricatură', items: ['„Gimnastica”: cel mult două lucrări', '„Caricatura antidrog”: cel mult două lucrări'] },
    ],
    prizes: [
      { title: 'Premii la epigramă', rows: [['Premiul I', '500 lei'], ['Premiul II', '400 lei'], ['Premiul III', '300 lei'], ['3 mențiuni', '200 lei fiecare']] },
      { title: 'Premii la caricatură', rows: [['Premiul I', '1.000 lei'], ['Premiul II', '800 lei'], ['Premiul III', '600 lei'], ['Premiul special „Gavco”', '400 lei'], ['Premiul special „Mircea Bâtcă”', '400 lei']] },
    ],
    fee: 'Câștigătorii care confirmă prezența la vernisaj au asigurate masa și cazarea pentru 10 octombrie 2026.',
    docs: [
      ['Regulamentul Epigramissima 2026', `${UP}/2026/09/EPIGRAMISSIMA-2026.pdf`],
      ['Regulamentul concursului de grafică umoristică 2026', `${UP}/2026/09/CARICATURA-2026.pdf`],
    ],
    source: `${OFFICIAL}/festivalul-national-de-umor-liviu-oros-editia-a-xxv/`,
  },
]
