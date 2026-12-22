import type { PageKey } from '@/site/routes'
import type { ImageKey } from './images'

export type Row = [label: string, value: string]
export type Block =
  | { kind: 'text'; id?: string; title?: string; body?: string[]; list?: string[]; img?: ImageKey[] }
  | { kind: 'features'; id?: string; title: string; items: { text: string; img?: ImageKey }[] }
  | { kind: 'cards'; id?: string; title: string; intro?: string; items: { name: string; text?: string; list?: string[]; rows: Row[]; img?: ImageKey }[]; note?: string }
  | { kind: 'items'; items: { id: string; name: string; body: string[]; rows: Row[]; img: ImageKey }[] }
  | { kind: 'specs'; id?: string; title: string; rows: Row[]; img?: ImageKey[]; note?: string }
  | { kind: 'gallery'; title?: string; img: ImageKey[] }
  | { kind: 'todo'; id?: string; title: string; text: string }

export type Page = {
  title: string
  /** Short name in the menu, the tabs and the lists. */
  name: string
  description: string
  lead: string
  img?: ImageKey
  blocks: Block[]
}
export type Pages = Partial<Record<PageKey, Page>>
