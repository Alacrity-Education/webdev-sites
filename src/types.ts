export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
/** `device` names a drawing in src/components/Device.tsx; `page` is set when the service has its own page. */
export type Service = { id: string; device: string; name: string; text?: string; page?: string }
export type Contact = {
  legal: string
  admin: string
  phone: { value: string; href: string }
  email: string
  address: string[]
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
