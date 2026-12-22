import { data } from '@/data'
import type { MenuItem } from './SiteMenu'

/** The menu tree from content/globals/header.json, for the header and the footer. */
export const getMenu = async (): Promise<MenuItem[]> =>
  ((await data.findGlobal({ slug: 'header' })) as unknown as { menu: MenuItem[] }).menu
