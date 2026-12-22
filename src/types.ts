import type { MenuItem, MenuLink } from '@/Header/SiteMenu'

export type Lang = 'ro' | 'en' | 'fr'
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** One of our drawings in public/, without ".svg". "peisaj" fills the whole first screen. */
  drawing?: string
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Nav = { home: string; items: MenuItem[]; cta: MenuLink; strings: { nav: string; open: string; close: string; external: string }; language: string }
export type FooterData = { address: string; phone: string; pages: string; notice: string }
export type Company = { name: string; street: string; town: string; phone: string; /** As dialled from other countries. */ phoneAbroad: string; emails: string[]; route: string }
