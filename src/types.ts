import type { MenuLink } from '@/Header/SiteMenu'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }

export type Firm = {
  name: string
  legal: string
  official: { url: string; label: string }
  phone: string
  email: string
  address: { street: string; town: string }
  register: string
  taxId: string
}

export type FooterData = { notice: string; links: MenuLink[] }

export type Hero = { title: string; lead?: string; actions?: Action[]; drawing?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
