export type Role = 'agent' | 'distribuitor'
export type Brand = { id: number; slug: string; name: string; role: Role; url?: string }
export type Action = { label: string; href: string }
export type Place = { label: string; street: string; city: string; map?: string }
export type Company = {
  name: string
  taxId: string
  showroom: Place
  seat: Place
  phone: string
  marketing: string[]
  fax: string
  email: string
}
export type Block =
  | { blockType: 'rack'; title: string; text: string; actions: Action[]; note: string }
  | { blockType: 'visit'; title: string; text: string }
  | { blockType: 'head'; title: string; text?: string }
  | { blockType: 'brands'; title: string; role: Role }
  | { blockType: 'contact'; showroomText: string; todo: { title: string; items: string[] } }
  | { blockType: 'todo'; title: string; items: string[] }
export type Page = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title: string; description: string }
}
