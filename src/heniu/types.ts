/** Text fields accept the inline marks handled by <Rich>:
 *  [text](url), **bold**, {{placeholder}}. */
export type LinkItem = { label: string; href: string }
export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Category = {
  id: number
  code: 'B' | 'C' | 'CE' | 'D'
  name: string
  vehicles: string
}
/** content/globals/header.json; the footer repeats it. */
export type Nav = { items: LinkItem[]; cta: LinkItem }
