import type { MenuItem, MenuLink } from '@/components/SiteMenu'

import type { Edition } from './data'

export const OFFICIAL = 'https://luceafarul-theatre.ro'
export const TICKETS = 'https://www.bilet.ro/promoter/teatrul-luceafarul-iasi'
export const SITE = 'Teatrul Luceafărul Iași'
export const FULL_NAME = 'Teatrul pentru Copii și Tineret „Luceafărul” Iași'
export const EMAIL = 'teatrul_luceafarul@yahoo.com'
export const PHONES = ['0232 212 662', '0232 256 022', '0332 407 218', '0332 407 219']
export const MAP = 'https://www.openstreetmap.org/search?query=Teatrul%20Luceaf%C4%83rul%2C%20Strada%20Grigore%20Ureche%2C%20Ia%C8%99i'
export const FACEBOOK = 'https://www.facebook.com/Teatrul-Luceafarul-Iasi-642322409713689'
export const TIKTOK = 'https://www.tiktok.com/@teatrul.luceafarul.iasi'
export const PRIVACY = `${OFFICIAL}/teatrul-pentru-copii-si-tineret-iasi-politica-de-confidentialitate/`
/** Archives by theme, from the tabs on the official home page. */
export const ARCHIVES: MenuLink[] = [
  { label: 'Participări la festivaluri', href: `${OFFICIAL}/category/participari-la-festivaluri/`, external: true },
  { label: 'Premiere', href: `${OFFICIAL}/category/premiere/`, external: true },
  { label: 'Turnee în străinătate', href: `${OFFICIAL}/category/turnee-in-strainatate/`, external: true },
  { label: 'Premii', href: `${OFFICIAL}/category/premii/`, external: true },
]
export const CTA: MenuLink = { label: 'Bilete', href: '/bilete' }

/** The groups and order of the official menu. "Home" is the logo. */
export const menu = (editions: Edition[]): MenuItem[] => [
  { label: 'Program', href: '/program' },
  {
    label: 'Noutăți',
    children: [
      { label: 'Toate noutățile', href: '/noutati' },
      { label: 'Activitate artistică', href: '/noutati/activitate-artistica' },
      { label: 'Anunțuri de interes public', href: '/noutati/anunturi-de-interes-public' },
      { label: 'Apariții în presă', href: '/noutati/aparitii-in-presa' },
    ],
  },
  {
    label: 'Repertoriu',
    section: '/spectacole/',
    children: [
      { label: 'Tot repertoriul', href: '/repertoriu' },
      { label: 'Pentru copii, sala mare', href: '/repertoriu/sala-mare' },
      { label: 'Pentru copii, sala mică', href: '/repertoriu/sala-mica' },
      { label: 'Spectacole pentru tineret', href: '/repertoriu/tineret' },
      { label: 'Video', href: '/repertoriu/video' },
    ],
  },
  { label: 'Echipa', href: '/echipa' },
  {
    label: 'FITPTI',
    children: [
      { label: 'Despre festival', href: '/fitpti' },
      { label: 'FITPTI 2026', href: '/fitpti/2026' },
      ...editions
        .filter((e) => e.url && !e.dates.endsWith('2026'))
        .map((e) => ({ label: `${e.dates.endsWith('2015') ? 'FITPT' : 'FITPTI'} ${e.dates.slice(-4)}`, href: e.url!, external: true })),
    ],
  },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]
