export type Lang = 'ro' | 'en'
/** Pages that exist in both languages share a key; the language switch uses it. */
export type PageKey = 'home' | 'gallery' | 'building' | 'location' | 'contact'
export type Text = Record<Lang, string>
export type Media = {
  id: number
  alt: string | Text
  url: string
  width: number
  height: number
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Shot = Omit<Media, 'alt'> & { alt: string }
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  key: PageKey
  /** The address, "/" first. */
  path: string
  title: string
  hero: { title: string; lead: string; image?: Media; actions?: Action[] }
  layout: Block[]
  meta: { title: string; description: string }
}
/** Areas in m², as the company publishes them. */
export type Level = {
  id: string
  /** Storeys the entry stands for; 0 or less in `depth` means below ground. */
  storeys: number
  below?: boolean
  name: Text
  usable: number
  rentable?: number
  parking?: number
  terrace?: number
  terraceNote?: Text
  toilets?: boolean
  plan: Media
}
export type Site = {
  menu: Action[]
  cta: Action
  menuStrings: { nav: string; open: string; close: string; external: string }
  other: { label: string; short: string; aria: string }
  ui: Record<
    | 'skip' | 'home' | 'homeAria' | 'call' | 'phone' | 'email' | 'marketing' | 'fax' | 'address' | 'map' | 'toFill' | 'pages'
    | 'level' | 'usable' | 'rentable' | 'parking' | 'spaces' | 'terrace' | 'also' | 'technical' | 'toilets' | 'plan'
    | 'enlarge' | 'fullSize' | 'previous' | 'next' | 'closeViewer' | 'of' | 'levels' | 'mapAlt' | 'external',
    string
  >
  notice: string
}
export type Company = { name: string; street: Text; city: Text; phone: string; marketing: string; fax: string; email: string; map: string }
