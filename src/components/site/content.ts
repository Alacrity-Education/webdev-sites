import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/asptmr.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
}
export type LinkItem = { label: string; href: string }

export type ProjectData = {
  /** Year or years shown in the list, for example "2013–2015". */
  years: string
  /** One sentence for the list. */
  summary: string
  facts: { label: string; value: string }[]
  goalsTitle?: string
  goals: string[]
  resultsTitle?: string
  results: string[]
  note?: string
  links?: LinkItem[]
}
export type ProjectDoc = ProjectData & { title: string; href: string }

/** Every page under /proiecte, in the order of the menu on the official site. */
export const getProjects = async (): Promise<ProjectDoc[]> => {
  const res = await data.find({ collection: 'pages', pagination: false, limit: 0, depth: 2, sort: 'id' })
  return (res.docs as unknown as { slug: string; title: string; layout: ({ blockType: string } & ProjectData)[] }[])
    .filter((p) => p.slug.startsWith('proiecte/'))
    .map((p) => ({
      ...p.layout.find((b) => b.blockType === 'project')!,
      title: p.title,
      href: `/${p.slug}`,
    }))
}

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[] }>('header')
export type FooterDoc = {
  contact: {
    address: string[]
    phone: string
    phoneHref: string
    email: string
    map: LinkItem
    social: MenuLink[]
  }
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
