import type { Lang } from '@/types'

/** Words of the interface. The text of the pages is in content/. */
export const STRINGS = {
  ro: {
    skip: 'Sari la conținut',
    home: 'Casa de Traduceri, pagina de început',
    call: 'Sunați la',
    external: 'pe alt site',
    missing: 'De completat:',
    other: 'English',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  },
  en: {
    skip: 'Skip to content',
    home: 'Casa de Traduceri, home page',
    call: 'Call',
    external: 'on another site',
    missing: 'To be completed:',
    other: 'Română',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
  },
} satisfies Record<Lang, unknown>

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
