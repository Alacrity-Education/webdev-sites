/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { say, type Lang, type Text } from '@/lib/i18n'
import type { Menu, NavKey, Site, Texts } from '@/types'
import { data } from '.'

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getSite = async (lang: Lang): Promise<Site> => {
  const site = await getGlobal<Omit<Site, 'phone'> & { phone: Text }>('site')
  return { ...site, phone: say(site.phone, lang) }
}
export const getMenu = () => getGlobal<Menu>('menu')
export const getTexts = (lang: Lang) => getGlobal<Texts>(`text-${lang}`)

/** Which categories of the menu each page shows. The soup stands under pasta and under salads, as on the official site. */
export const SECTIONS: Record<Exclude<NavKey, 'contact'>, string[]> = {
  nou: ['nou'],
  pizza: ['pizza'],
  paste: ['paste', 'supa'],
  salate: ['salate', 'supa'],
  desert: ['desert'],
  bauturi: ['cafea', 'racoritoare', 'bere', 'vin', 'spirtoase'],
}
export const MENU_PAGES = Object.keys(SECTIONS) as (keyof typeof SECTIONS)[]
