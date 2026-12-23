export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = { name: string; phone: Action; email: string; address: string[]; map: string }
export type Group = { label: string; names: string[] }
export type Fact = { label: string; value: string }
export type Block = { id?: string; title?: string; tone?: 'pale' | 'dark' } & (
  | { blockType: 'brands'; groups: Group[]; note: string }
  | { blockType: 'partners'; groups: Group[] }
  | { blockType: 'order'; text: string; placeholder: string }
  | { blockType: 'columns'; columns: { title: string; text: string[]; link?: Action }[] }
  | { blockType: 'project'; text: string[]; items: Fact[]; link: Action; small: string }
  | { blockType: 'statements'; items: { title: string; text: string }[] }
  | { blockType: 'departments'; items: string[] }
  | { blockType: 'text'; text: string[]; placeholder?: string }
  | { blockType: 'facts'; items: Fact[] }
  | { blockType: 'contact'; placeholder: string }
)
export type Page = { id: number; slug: string; title: string; meta: { title?: string; description: string }; hero: Hero; layout: Block[] }
