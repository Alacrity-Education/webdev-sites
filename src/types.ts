export type Lang = 'ro' | 'hu'
export type Media = { id: number; alt: string; altHu?: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }

export type Block = { blockType: string } & Record<string, unknown>

/** One page in one language. `slug` is the address without the first slash ("home" is /), `pair` the same page in the other language. */
export type Page = {
  id: number
  lang: Lang
  slug: string
  pair: string
  title: string
  hero: { title: string; lead?: string; actions?: Action[]; photo?: Media; caption?: string }
  layout: Block[]
  meta: { title?: string; description: string }
}

type Text = { slug: string; name: string; specs: string[]; sizes?: string }

/** One product. The texts are in both languages, the codes, norms and measures are shared. */
export type Product = {
  id: string
  code: string
  group: 'haine' | 'echipamente' | 'scaune'
  cat?: string
  kind?: string
  /** Protection class of the shoe: S1, S1P, S2, S3, S5. */
  cls?: string
  norms?: string[]
  /** Only where the Hungarian catalogue words them differently. */
  normsHu?: string[]
  /** Chairs, in cm, as text: back width, seat depth, total height. Load in kg, warranty in months. */
  dims?: { back?: string; seat?: string; height?: string; load?: string; warranty?: string }
  /** Left out when there is no photo of the company's own to show. */
  image?: { url: string; width: number; height: number }
  ro: Text
  hu: Text
}

export type Company = {
  name: string
  street: string
  town: string
  county: string
  hours: string
  phone: string
  tel: string
  email: string
  map: string
}
