import { href, T, type Lang } from './i18n'
import type { MenuItem, MenuLink } from './SiteMenu'

/** The theatre's own menu, in its order; the groups are the sections of its long pages. */
export const nav = (lang: Lang): MenuItem[] => {
  const t = T[lang]
  return [
    { label: t.home, href: href(lang, 'home') },
    {
      label: t.about,
      children: [
        { label: t.aboutTam, href: href(lang, 'about') },
        { label: t.halls, href: href(lang, 'halls') },
        { label: t.team, href: href(lang, 'team') },
        { label: t.info, href: href(lang, 'info') },
      ],
    },
    {
      label: t.programme,
      children: [
        { label: t.monthly, href: href(lang, 'programme') },
        { label: t.shows, href: href(lang, 'shows') },
        { label: t.festivals, href: href(lang, 'festivals') },
      ],
    },
    { label: t.archive, href: href(lang, 'archive') },
    { label: t.press, href: href(lang, 'press') },
    { label: t.contact, href: href(lang, 'contact') },
  ]
}
export const cta = (lang: Lang): MenuLink => ({ label: T[lang].tickets, href: href(lang, 'tickets') })
