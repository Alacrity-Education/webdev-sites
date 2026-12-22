import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { cercuri, cluburi, domenii } from '@/site/date'
import { getCachedGlobal } from '@/utilities/getGlobals'

/**
 * The menu from content/globals/header.json. "@cercuri" and "@cluburi" stand for
 * the groups of circles, which come from content/cercuri.json and cluburi.json.
 */
type Brut = { label: string; href?: string; children?: (MenuLink | string)[] }

export const citesteMeniul = async (): Promise<{ items: MenuItem[]; cta: MenuLink }> => {
  const { items, cta } = (await getCachedGlobal('header', 1)()) as unknown as { items: Brut[]; cta: MenuLink }
  return {
    cta,
    items: items.map((i) => ({
      ...i,
      children: i.children?.flatMap((c): NonNullable<MenuItem['children']> => {
        if (c === '@cercuri')
          return domenii.map((d) => ({
            label: d.scurt,
            children: cercuri.filter((x) => x.domeniu === d.id).map((x) => ({ label: x.nume, href: `/cercuri/${x.slug}` })),
          }))
        if (c === '@cluburi')
          return cluburi.map((k) => ({
            label: k.nume,
            children: [
              { label: `Clubul din ${k.nume}`, href: `/cluburi/${k.slug}` },
              ...k.cercuri.map((x) => ({ label: x.nume, href: `/cluburi/${k.slug}#${x.slug}` })),
            ],
          }))
        if (typeof c === 'string') throw new Error(`header.json: unknown entry "${c}"`)
        return [c]
      }),
    })),
  }
}
