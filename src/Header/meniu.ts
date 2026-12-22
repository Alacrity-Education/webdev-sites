import { resolveLinkHref, type CMSLinkType } from '@/components/Link'
import type { MenuGroup, MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { getCachedGlobal } from '@/utilities/getGlobals'

type Coloana = { title?: string; links: { link: CMSLinkType }[] }
type HeaderJson = {
  navItems: { itemType: 'link' | 'parent'; link?: CMSLinkType; label?: string; columns?: Coloana[] }[]
  highlightButton: { link: CMSLinkType }
}

export const legatura = (l: CMSLinkType): MenuLink => {
  const href = resolveLinkHref(l)
  if (!href || !l.label) throw new Error(`Menu link without address or label: ${JSON.stringify(l)}`)
  return { href, label: l.label, ...(href.startsWith('http') ? { external: true } : {}) }
}

/** The menu in content/globals/header.json. A column with a title becomes a titled group. */
export const citesteMeniul = async (): Promise<{ items: MenuItem[]; cta: MenuLink }> => {
  const { navItems, highlightButton } = (await getCachedGlobal('header', 1)()) as unknown as HeaderJson
  return {
    items: navItems.map((i) =>
      i.itemType === 'parent'
        ? {
            label: i.label ?? '',
            children: (i.columns ?? []).flatMap((c): (MenuLink | MenuGroup)[] => {
              const links = c.links.map((x) => legatura(x.link))
              return c.title ? [{ label: c.title, children: links }] : links
            }),
          }
        : legatura(i.link!),
    ),
    cta: legatura(highlightButton.link),
  }
}
