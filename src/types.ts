export type Action = { label: string; href: string }
/** `services` is for the front page: `id` names both the drawing and the section of /servicii. */
export type Hero = { title: string; lead?: string; actions?: Action[]; emblem?: boolean; services?: { id: string; label: string; text: string }[] }
export type Contact = { legal: string; phones: { label: string; value: string; href: string }[]; email: string; address: string[]; hours: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
