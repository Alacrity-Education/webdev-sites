import type { MenuGroup, MenuItem, MenuLink } from '@/components/SiteMenu'

import { href, OFFICIAL, SEAT_PLAN, type Lang, type PageKey } from './routes'
import { t } from './strings'

/** The menu of filarmonicaarad.ro, in its order and with its labels. The header, the phone list and the footer all read it. */
export const menu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const ro = lang === 'ro'
  const s = t(lang)
  const page = (key: PageKey, label = s.nav[key], hash = ''): MenuLink => ({ label, href: href(key, lang) + hash })
  const official = (label: string, path: string): MenuLink => ({ label, href: OFFICIAL + path, external: true })
  const group = (label: string, children: (MenuLink | MenuGroup)[]): MenuItem => ({ label, children })
  return {
    cta: page('tickets', ro ? 'Bilete' : 'Tickets'),
    items: [
      group(s.about, (['history', 'orchestra', 'choir', 'management', 'conductors', 'careers'] as const).map((k) => page(k))),
      group(s.nav.events, [
        page('events', ro ? 'Calendar evenimente' : 'Calendar'),
        page('tickets'),
        page('tickets', ro ? 'Orar casierie' : 'Box office hours', '#orar'),
        { label: ro ? 'Harta sălii (PDF)' : 'Seating plan (PDF)', href: SEAT_PLAN, external: true },
        official(ro ? 'Festivaluri' : 'Festivals', '/categorie-evenimente/festivaluri/'),
        official(ro ? 'Concursuri' : 'Competitions', '/categorie-evenimente/concursuri/'),
      ]),
      page('news'),
      page('projects'),
      page('education'),
      group(s.nav.info, [
        page('info', ro ? 'Anunțuri și documente' : 'Notices and documents'),
        page('hire'),
        official(ro ? 'Declarații de avere și de interese' : 'Declarations of assets and interests', '/declaratii/'),
      ]),
      page('contact'),
    ],
  }
}

export const legal = (lang: Lang): MenuLink[] => [
  { label: lang === 'ro' ? 'Politica de confidențialitate' : 'Privacy policy', href: `${OFFICIAL}/politica-de-confidentialitate/`, external: true },
  { label: lang === 'ro' ? 'Politica de cookies' : 'Cookie policy', href: `${OFFICIAL}/politica-de-cookies/`, external: true },
]
