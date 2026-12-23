export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: { url: string; width: number }[] }
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
  image?: Media
  /** Wordmark of the product range, above the title. */
  mark?: Media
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

/** content/globals/company.json: the one place for phones, e-mail and addresses. */
export type Company = { name: string; phones: Action[]; emails: string[]; office: string; site: string }
