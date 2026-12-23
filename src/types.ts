export type Lang = 'ro' | 'en'
export type Text = Record<Lang, string>
export type Media = { id: number; alt: Text; caption: Text; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** The three fields the firm designs for. Each has a drawing in components/FieldDrawing.tsx. */
export type Field = 'cladiri' | 'apa' | 'drumuri'
export type Project = {
  id: number
  /** Address of the project's page. Without it the project stands only in the list. */
  slug?: Text
  group: string
  /** Place inside the group. */
  order: number
  fields: Field[]
  title: Text
  programme?: Text
  beneficiary: Record<Lang, string[]>
  designer?: Text
  /** What EBC did, for lists, when it was a part of the project. */
  part?: Text
  role?: Text
  status?: 'done' | 'running'
  value?: Text
  /** A shorter value, for lists. */
  short?: Text
  items?: Record<Lang, string[]>
}
export type Group = { id: string; title: Text; text?: Text }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** '' is the language's home page. */
  slug: string
  /** The same page in the other language. */
  other: string
  title: string
  hero: { title: string; lead?: string }
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  legalName: string
  phone: string
  phoneHref: string
  email: string
  address: Record<Lang, string[]>
  fiscal: Record<Lang, string[]>
  map: string
  /** The contact form on the firm's own site, in each language. */
  form: Text
}
