export type Lang = 'ro' | 'en'
export type Both<T = string> = Record<Lang, T>

/** One piece of a product text or article. Exactly one of the keys h/p/ul/dl is present. */
export type Node = { h: 2 | 3 | 4; t: string } | { p: string } | { ul: string[] } | { dl: { l: string; t: string }[] }

export type Block = { title: Both; id: Both; nodes: Both<Node[]> }
export type Item = { title: Both; slug: Both; lead: Both; nodes: Both<Node[]>; official: string; blocks: Block[] }
export type Group = Omit<Item, 'blocks'> & { id: number; items: Item[] }

export type Media = { id: number; key: string; alt: string; altEn: string; url: string; width: number; height: number }
export type Place = Both<string[]> & { map: string }
export type Company = {
  name: string
  legalName: string
  phone: { label: string; href: string }
  fax: { label: string; href: string }
  email: string
  official: string
  office: Place
  warehouse: Place
}
export type Article = {
  id: number
  date: string
  slug: string
  official: string
  pdf: string
  /** Portfolio page (Romanian address) this article is about. */
  see: string
  title: Both
  summary: Both
  body: Node[]
}
export type Home = Record<
  Lang,
  {
    title: string
    lead: string
    find: { title: string; text: string }
    partners: { title: string; symrise: { title: string; text: string }; stern: { title: string; text: string }; more: string }
    services: { title: string; more: string }
    news: { title: string; more: string }
    contact: { title: string; text: string }
  }
>
export type Services = Record<
  Lang,
  { title: string; lead: string; items: { title: string; text: string }[]; delivery: { title: string; text: string; note: string } }
>
export type About = Record<
  Lang,
  {
    title: string
    lead: string
    history: { year: string; title: string; text: string; photos?: boolean }[]
    symrise: { title: string; text: string }
    chain: { title: string; text: string }
  }
>
export type Archive = { items: { date: string; href: string; ro: string; en: string }[] }
