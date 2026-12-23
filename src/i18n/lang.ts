import { cache } from 'react'
import type { Lang } from '@/types'

/** The language of the page being rendered. Layouts and pages set it first; components read it. */
const store = cache((): { lang: Lang } => ({ lang: 'ro' }))
export const setLang = (lang: Lang) => {
  store().lang = lang
}
export const getLang = () => store().lang

const words = {
  ro: {
    skip: 'Sari la conținut',
    home: 'pagina de început',
    call: 'Sunați la',
    pages: 'Pagini',
    external: 'pe alt site',
    missing: 'De completat',
    manual: 'Manual de utilizare (PDF, în engleză)',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  },
  en: {
    skip: 'Skip to content',
    home: 'home page',
    call: 'Call',
    pages: 'Pages',
    external: 'on another site',
    missing: 'To be completed',
    manual: 'User guide (PDF)',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
  },
}
export const t = () => words[getLang()]
