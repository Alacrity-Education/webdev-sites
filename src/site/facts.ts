import type { MenuItem } from './components/SiteMenu'
import { FESTIVALS } from './festivals'

export const OFFICIAL = 'https://centrulculturalsighet.ro'
export const SITE_NAME = 'Centrul Cultural Sighetu Marmației'
/** The day the official website was last read for this proposal. */
export const CHECKED = '2026-12-22'

export const ADDRESS = 'Piața Libertății nr. 24A'
export const PHONE = { label: '0262\u00a0311\u00a0581', href: 'tel:+40262311581' }
export const EMAIL = 'contact@centrulculturalsighet.ro'
export const LIBRARY_EMAIL = 'contact@bmsighet.ro'
export const CUI = '31425222'
export const map = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${q}, Sighetu Marmației`)}`

const D = `${OFFICIAL}/documente`
export const CALENDAR_PDF = `${OFFICIAL}/storage/app/media/8apr2026/CALENDAR%202026.pdf`
export const FEES_DOC = `${D}/taxe-scolare-scoala-de-arta-gheorghe-chivu`

export type Doc = { title: string; date: string; href: string }
const doc = (date: string, title: string, slug: string): Doc => ({
  date,
  title,
  href: `${D}/${slug}`,
})
/** The official document archive, grouped. Newest first in each group. */
export const DOCS: { id: string; title: string; items: Doc[] }[] = [
  {
    id: 'scoala',
    title: 'Școala de Artă',
    items: [
      doc('2026-10-02', 'Taxe școlare 2026–2027', 'taxe-scolare-scoala-de-arta-gheorghe-chivu'),
      doc(
        '2026-09-29',
        'Rezultatele testării aptitudinilor',
        'rezultatele-testarii-aptitudinilor-scoala-de-arta-gheorghe-chivu-centrului-cultural-sighetu-marmatiei',
      ),
      doc(
        '2025-10-23',
        'Taxe școlare 2025–2026 (anul trecut)',
        'taxele-scolare-pentru-anul-scolar-2025-2026-si-alte-informatii',
      ),
    ],
  },
  {
    id: 'activitate',
    title: 'Calendar și buget',
    items: [
      doc(
        '2026-08-05',
        'Bilanț: decembrie 2025, martie 2026 și iunie 2026',
        'informatii-bilant-centrul-cultural-sighetu-maramtiei-luna-decembrie-2025-martie-2026-si-iunie-2026',
      ),
      doc(
        '2026-04-08',
        'Calendarul activităților cultural-artistice 2026',
        'calendar-activitati-cultural-artistice-2026',
      ),
      doc(
        '2025-02-27',
        'Buget pe titluri de cheltuieli și bilanț la 31 decembrie 2024',
        'buget-pe-titluri-de-cheltuieli-articole-si-aliniate-la-finalele-lunii-12-2024-si-bilant-31122024',
      ),
    ],
  },
  {
    id: 'organizare',
    title: 'Organizare și personal',
    items: [
      doc('2026-10-02', 'Stat de funcții', 'stat-de-functii-centrul-cultural'),
      doc(
        '2026-05-04',
        'Ghid privind prevenirea și combaterea hărțuirii la locul de muncă',
        'ghid-privind-prevenirea-si-combaterea-hartuirii-pe-criteriu-de-sex-precum-si-hartuirii-morale-la-locul-de-munca-cadrul-centrului-cultural-sighetu-marmatiei',
      ),
      doc(
        '2026-05-04',
        'Informare privind egalitatea de șanse între femei și bărbați',
        'informare-privind-respectarea-principiului-egalitatii-de-sanse-si-de-tratament-intre-femei-si-barbati-cadrul-relatiilor-de-munca-temeiul-prevederilor',
      ),
      doc(
        '2026-01-22',
        'Lista funcțiilor la 30 septembrie 2025',
        'lista-functiilor-din-cadrul-centrului-cultural-sighetu-marmatiei-la-30092025',
      ),
      doc(
        '2025-07-04',
        'Concursul de proiecte de management, rezultat final',
        'rezultat-final-la-concursul-de-proiecte-de-management-organizat-pentru-centrul-cultural-sighetu-marmatiei',
      ),
      doc(
        '2024-02-26',
        'Documente de înființare, organigramă și stat de funcții 2023',
        'documente-infiintare-organigrama-stat-de-functii-lista-de-functii-centrul-cultural-2023',
      ),
    ],
  },
  {
    id: 'concursuri',
    title: 'Concursuri și angajări',
    items: [
      doc(
        '2026-09-28',
        'Profesor ansamblu instrumente tradiționale, rezultat final',
        'rezultatul-final-al-concursului-organizat-pentru-cuparea-unui-post-vacant-de-profesor-ansamblu-instrumente-traditionale',
      ),
      doc(
        '2026-09-22',
        'Două posturi de îngrijitor curățenie, rezultat final',
        'rezultatul-final-al-concursului-organizat-pentru-ocuparea-doua-posturi-vacante-de-ingrijitor-curatenie-perioada-nedeterminata',
      ),
      doc(
        '2026-08-25',
        'Anunț: un post de profesor la Școala de Artă',
        'anunt-angajare-1-post-profesor-pe-perioada-nedeterminata-scoala-de-arta-gheorghe-chivu',
      ),
      doc(
        '2026-08-21',
        'Anunț: două posturi de îngrijitor curățenie',
        'anunt-angajare-2-posturi-ingrijitor-curatenie',
      ),
      doc(
        '2026-06-15',
        'Examen de promovare în grad, rezultat final',
        'rezultatul-final-la-examenul-organizat-data-de-15062026-pentru-promovarea-grad-profesional-superior',
      ),
      doc(
        '2026-03-02',
        'Anunț: un post de contabil',
        'centrul-cultural-sighetu-marmatiei-organizeaza-concurs-pentru-ocuparea-postului-de-contabil',
      ),
    ],
  },
]

/** The official website's menu, in its own order and words, with diacritics. */
export const MENU: MenuItem[] = [
  { label: 'Acasă', href: '/' },
  {
    label: 'Festivaluri',
    children: [
      { label: 'Toate festivalurile', href: '/festivaluri' },
      ...FESTIVALS.map((f) => ({ label: f.menu, href: `/festivaluri/${f.slug}` })),
    ],
  },
  {
    label: 'Centrul Cultural',
    children: [
      { label: 'Despre Centrul Cultural', href: '/centrul-cultural-sighet' },
      { label: 'Anunțuri și Arhiva de Documente', href: '/documente' },
    ],
  },
  { label: 'Evenimente', href: '/evenimente' },
  {
    label: 'Departamente',
    children: [
      { label: 'Ansamblul Folcloric „Mara”', href: '/ansamblu-mara' },
      { label: 'Biblioteca Municipală „Laurențiu Ulici”', href: '/biblioteca-municipala' },
      { label: 'Casa de Cultură Municipală', href: '/casa-de-cultura' },
      { label: 'Școala de Artă „Gheorghe Chivu”', href: '/scoala-de-arta' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]
export const CTA = { label: 'Calendar', href: '/calendar-evenimente' }
