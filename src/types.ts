export const LANGS = ['ro', 'hu', 'it', 'uk', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** content/media. `subject` names the caption in content/globals/<lang>.json; `alt` is the Romanian one. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; subject?: string }
/** A photo in a page: the media alone (captioned by its subject) or with its own caption. */
export type PhotoRef = Media | { image: Media; caption: string }
export type Photo = { id: number; url: string; width: number; height: number; alt: string; caption: string }
export type Action = { label: string; href: string }

/** content/globals/contact.json: the same in every language. */
export type Contact = {
  company: string
  phone: string
  phoneIntl: string
  phoneHref: string
  fax: string
  faxIntl: string
  faxHref: string
  email: string
  street: string
  town: string
  map: string
  cui: string
  reg: string
}

/** content/globals/<lang>.json: menu, labels and photo captions. */
export type Ui = {
  menu: { label: string; href?: string; children?: { label: string; href: string }[] }[]
  strings: Record<
    | 'skip' | 'home' | 'nav' | 'open' | 'close' | 'external' | 'languages' | 'call' | 'write' | 'phone' | 'fax' | 'email' | 'address' | 'mapLink'
    | 'slogan' | 'country' | 'notice' | 'missing' | 'offerTitle' | 'offerText' | 'mailSubject' | 'zoom' | 'photo' | 'prev' | 'next' | 'of',
    string
  >
  /** The questions already written in the offer e-mail. */
  mail: string[]
  photos: Record<string, string>
}

export type Hero = { title: string; lead?: string; actions?: Action[]; strip?: PhotoRef[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** The same in all languages; the language switch uses it. */
  key: string
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
