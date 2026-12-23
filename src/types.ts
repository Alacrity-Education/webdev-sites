import type { Lang } from '@/i18n'

/** content/globals/contact.json */
export type Contact = { company: string; phone: string; phoneHref: string; fax: string; email: string; address: string; town: string; map: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
/** content/pages/*.json. Pages with the same `key` are the two languages of one page. */
export type Page = { id: number; key: string; lang: Lang; slug: string; title: string; hero: Hero; layout: Block[]; meta: { title?: string; description: string } }

/** content/catalog/<lang>.json. A row is an article: code, packaging, pieces per box. */
export type Row = [code: string, pack: string, pieces: string]
export type Product = { id: number; name: string; text: string; specs: [string, string][]; rows: Row[]; note?: string }
export type Group = { title?: string; items: Product[] }
/** `key` names the category in both languages and its drawing in public/desene. */
export type Category = { key: string; slug: string; name: string; groups: Group[] }
