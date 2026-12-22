import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import type { Block } from '@/blocks/RenderBlocks'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/baroulcalarasi.md. */
export type Img = { id: number; alt: string; url: string; width: number; height: number; focus?: string }
export type LinkItem = { label: string; href: string }
export type PageDoc = { slug: string; title: string; layout: Block[] }

export const pathOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

export const findPages = async (where?: Record<string, unknown>) => {
  const res = await data.find({ collection: 'pages', pagination: false, limit: 0, depth: 3, sort: 'id', where: where as never })
  return res.docs as unknown as PageDoc[]
}

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getMenu = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')

export type FooterDoc = {
  address: string[]
  phones: { label: string; href: string }[]
  emails: string[]
  official: string
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
