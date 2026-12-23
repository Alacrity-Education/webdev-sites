/** The shapes of the content files. One page per language, in content/pages/. */
export type Media = { url: string; small?: string; alt: string; width: number; height: number }
export type Text = { id: string; title: string; text: string[] }
export type Number = { national: string; international: string; href?: string }

export type Contact = {
  name: string
  email: string
  mobile: Number
  phone: Number
  fax: Number
  faxToMail: Number
  map: string
}

export type Page = {
  id: number
  slug: string
  lang: string
  locale: string
  /** The language's own name, shown in the menu. */
  title: string
  /** The same page on the company's own site. */
  official: string
  meta: { title: string; description: string }
  nav: { label: string; id: string }[]
  call: string
  offer: { label: string; href: string }
  hero: { title: string; lead: string; image: Media; alt: string }
  products: Text & { items: [string, string, string]; note: string; image: Media; alt: string }
  supply: Text
  trade: Text
  contact: {
    id: string
    title: string
    lead: string
    labels: Record<'mobile' | 'phone' | 'fax' | 'faxToMail' | 'email' | 'place', string>
    place: string
    map: string
    form: string
    missing: { title: string; text: string }
  }
  footer: { notice: string; pages: string }
  ui: Record<'skip' | 'home' | 'nav' | 'open' | 'close' | 'external' | 'language', string>
}
