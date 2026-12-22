import { en } from '@content/en'
import { ro } from '@content/ro'
import { GROUPS, type GroupId, path, type PageId, TOP } from '@content/routes'
import type { Lang } from '@content/site'

import type { MenuItem, MenuLink } from './SiteMenu'

export const PAGES = { ro, en }

const OWN: Record<Lang, Record<GroupId, string>> = {
  ro: { casa: 'Toate locurile de priveghi', cimitire: 'Toate cimitirele', articole: 'Despre articole', servicii: 'Toate serviciile' },
  en: { casa: 'All wake locations', cimitire: 'All cemeteries', articole: 'About the articles', servicii: 'All services' },
}
const INTERIOR = { ro: 'Interior capelă', en: 'Chapel interior' }

/** The pages of a group as links, its own page first. */
export const groupLinks = (g: GroupId, lang: Lang): MenuLink[] =>
  (GROUPS[g] as readonly PageId[]).flatMap((id, i) => {
    const link = { label: i ? PAGES[lang][id].nav : OWN[lang][g], href: path(id, lang) }
    // "Interior Capelă" is a top-level item on the official site; here it is a part of the chapels page.
    return id === 'capele' ? [link, { label: INTERIOR[lang], href: `${path(id, lang)}#interior` }] : [link]
  })

export const menu = (lang: Lang): MenuItem[] =>
  TOP.map((id) => (id in GROUPS
    ? { label: PAGES[lang][id].nav, children: groupLinks(id as GroupId, lang) }
    : { label: PAGES[lang][id].nav, href: path(id, lang) }))
