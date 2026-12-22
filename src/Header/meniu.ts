import { resolveLinkHref, type CMSLinkType } from '@/components/Link'
import { getCachedGlobal } from '@/utilities/getGlobals'

export type Legatura = { href: string; label: string }
/** A plain link, or a group that opens a panel of links. */
export type Element = { label: string; href?: string; linkuri?: Legatura[] }

type Link = CMSLinkType
type HeaderJson = {
  navItems: { itemType: 'link' | 'parent'; link?: Link; label?: string; columns?: { links: { link: Link }[] }[] }[]
  highlightButton: { link: Link }
}

const legatura = (l: Link): Legatura => {
  const href = resolveLinkHref(l)
  if (!href || !l.label) throw new Error(`header.json: link without address or label: ${JSON.stringify(l)}`)
  return { href, label: l.label }
}

/** The menu in content/globals/header.json. The footer repeats its groups as columns. */
export const citesteMeniul = async (): Promise<{ elemente: Element[]; buton: Legatura }> => {
  const { navItems, highlightButton } = (await getCachedGlobal('header', 1)()) as unknown as HeaderJson
  return {
    elemente: navItems.map((i) =>
      i.itemType === 'parent'
        ? { label: i.label ?? '', linkuri: (i.columns ?? []).flatMap((c) => c.links.map((x) => legatura(x.link))) }
        : legatura(i.link!),
    ),
    buton: legatura(highlightButton.link),
  }
}
