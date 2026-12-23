import type { IconName } from '@/components/Icon'

export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the seven services beside the title. */
  services?: boolean
  /** Service pages: the picture of the service, as on the front page. */
  icon?: IconName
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

/** content/globals/firm.json */
export type Firm = {
  name: string
  legal: string
  city: string
  official: { url: string; label: string }
  phone: string
  email: string
  address: { street: string; town: string }
}

/** content/globals/services.json, in the firm's own order */
export type Service = {
  id: string
  icon: IconName
  /** The firm's title of the service. */
  title: string
  /** The same, short enough for the front page. */
  short: string
  text?: string
  /** Only for services with a page of their own. */
  href?: string
}

/** content/media/*.json */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
