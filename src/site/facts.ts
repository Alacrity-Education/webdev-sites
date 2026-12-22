import type { MenuItem, MenuLink } from './components/SiteMenu'
import type { Lang, Project, Species } from './content'

export const OFFICIAL = 'https://www.acdb.ro'
export const NAME = 'Asociația pentru Conservarea Diversității Biologice'
export const NAME_EN = 'Association for the Conservation of Biological Diversity'
/** The day the official website was last read for this proposal. */
export const CHECKED = { ro: '22 decembrie 2026', en: '22 December 2026' }

export const PHONE = { label: '0337\u00a0109\u00a0662', href: 'tel:+40337109662' }
export const EMAIL = 'office@acdb.ro'
export const ADDRESS = 'Str. Ion Creangă nr.\u00a012, Focșani, județul\u00a0Vrancea'
/** ACDB's own place on Google Maps, from the map on its contact page. */
export const MAP = 'https://www.google.com/maps?cid=12486524545062194608'
export const FACEBOOK = 'https://www.facebook.com/OrganizatiaACDB/'
export const YOUTUBE = 'https://www.youtube.com/channel/UCQeucLzEiJOYaRsG5UvFd-w'

export const CIF = 'RO15641623'
export const IBAN = 'RO05 CARP 0400 0133 0624 RO01'
export const PAGO = 'https://doneaza.pago.ro/acdb/'
export const TEAMING = 'https://www.teaming.net/centrulpentrureabilitareafauneis%C4%83lbatice-acdb'
export const FORM230 = 'https://formular230.ro/acdb'
export const CONTRACT = 'https://docs.google.com/document/d/1iQgxSnQ9NQC8QqhaIPtPheyaN_yHA2ts/edit'
export const CARD = [
  ['50 lei', 'http://mpy.ro/24umfev'],
  ['100 lei', 'http://mpy.ro/24umgev'],
  ['150 lei', 'http://mpy.ro/24umhev'],
] as const
export const CARD_OTHER = 'http://mpy.ro/24umier'

export const CENTRE = '/centrul-pentru-reabilitarea-faunei-salbatice'
export const HELP = '/cum-procedezi-daca-gasesti-un-animal-salbatic-in-dificultate'
export const CENTRE_OFFICIAL = `${OFFICIAL}${CENTRE}`

export const cta = (l: Lang): MenuLink =>
  l === 'ro' ? { label: 'Susține ACDB!', href: '/sustine' } : { label: 'Support ACDB', href: '/en/get-involved' }

/** The official website's menu, with the same groups, order and labels. */
export const menuRo = (projects: Project[], species: Species[]): MenuItem[] => [
  {
    label: 'Cine suntem',
    children: [
      { label: 'Despre ACDB', href: '/despre-noi' },
      { label: 'Echipa noastră', href: '/echipa-noastra' },
      { label: 'Parteneri ACDB', href: '/parteneri' },
      { label: 'Susține ACDB!', href: '/sustine' },
    ],
  },
  {
    label: 'Ce facem',
    children: [
      { label: 'Ce facem, pe scurt', href: '/ce-facem' },
      {
        label: 'Proiecte ACDB',
        children: [
          { label: 'Toate proiectele', href: '/proiecte' },
          ...projects.filter((p) => p.inMenu).map((p) => ({ label: p.menu, href: `/proiecte/${p.slug}` })),
        ],
      },
      {
        label: 'Specii cheie',
        children: [
          { label: 'Toate speciile', href: '/specii-cheie' },
          ...species.map((s) => ({ label: s.name, href: `/specii-cheie/${s.slug}` })),
        ],
      },
      { label: 'Arii protejate', href: '/arii-protejate' },
      { label: 'Implică-te!', href: '/sustine#voluntariat' },
    ],
  },
  {
    label: 'Centru reabilitare',
    children: [
      { label: 'Despre Centru', href: CENTRE },
      { label: 'Animal în dificultate', href: HELP },
      { label: 'Povești de succes', href: `${CENTRE}/povesti-de-succes` },
      { label: 'Vino voluntar!', href: `${CENTRE}#vino-voluntar` },
      { label: 'Donează hrană!', href: `${CENTRE}#doneaza-hrana` },
      { label: 'Donează cu PAGO!', href: PAGO, external: true },
      { label: 'Noutăți', href: '/stiri/centru-reabilitare' },
    ],
  },
  {
    label: 'Blog',
    children: [
      { label: 'Noutăți', href: '/stiri' },
      { label: 'Recomandări', href: '/stiri/recomandari' },
      { label: 'Rapoarte anuale', href: '/stiri/rapoarte-anuale' },
      { label: 'Newsletter', href: '/newsletter' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export const menuEn = (projects: Project[], species: Species[]): MenuItem[] => [
  {
    label: 'Who we are',
    children: [
      { label: 'About ACDB', href: '/en/about-us' },
      { label: 'ACDB team', href: '/en/about-us#team' },
      { label: 'Partners', href: '/en/about-us#partners' },
      { label: 'Get involved', href: '/en/get-involved' },
    ],
  },
  {
    label: 'What we do',
    children: [
      { label: 'What we do, in short', href: '/en/what-we-do' },
      {
        label: 'ACDB projects',
        children: [
          { label: 'All projects', href: '/en/projects' },
          ...projects.filter((p) => p.en.menu).map((p) => ({ label: p.en.menu!, href: `/en/projects#${p.slug}` })),
        ],
      },
      {
        label: 'Key species',
        children: [
          { label: 'All species', href: '/en/key-species' },
          ...species.map((s) => ({ label: s.en.name, href: `/en/key-species#${s.slug}` })),
        ],
      },
      { label: 'Protected areas', href: '/en/protected-areas' },
      { label: 'Volunteering', href: '/en/get-involved#volunteering' },
    ],
  },
  {
    label: 'Rehabilitation Centre',
    children: [
      { label: 'About the Centre', href: '/en/rehabilitation-centre' },
      { label: 'Animal in difficulty', href: '/en/animal-in-difficulty' },
      { label: 'Success stories', href: '/en/rehabilitation-centre#success-stories' },
      { label: 'Come as a volunteer!', href: '/en/rehabilitation-centre#volunteer' },
      { label: 'Donate food!', href: '/en/rehabilitation-centre#donate-food' },
      { label: 'Donate with PAGO!', href: PAGO, external: true },
    ],
  },
  {
    label: 'Blog',
    children: [
      { label: 'News', href: '/en/news' },
      { label: 'Annual reports', href: '/en/news#annual-reports' },
      { label: 'Newsletter', href: '/en/news#newsletter' },
    ],
  },
  { label: 'Contact', href: '/en/contact' },
]

/** The same page in the other language, for the language switch. */
export const PAIRS: [string, string][] = [
  ['/', '/en'],
  ['/despre-noi', '/en/about-us'],
  ['/echipa-noastra', '/en/about-us#team'],
  ['/parteneri', '/en/about-us#partners'],
  ['/ce-facem', '/en/what-we-do'],
  ['/proiecte', '/en/projects'],
  ['/specii-cheie', '/en/key-species'],
  ['/arii-protejate', '/en/protected-areas'],
  [`${CENTRE}/povesti-de-succes`, '/en/rehabilitation-centre#success-stories'],
  [CENTRE, '/en/rehabilitation-centre'],
  [HELP, '/en/animal-in-difficulty'],
  ['/sustine', '/en/get-involved'],
  ['/newsletter', '/en/news#newsletter'],
  ['/stiri', '/en/news'],
  ['/contact', '/en/contact'],
]
