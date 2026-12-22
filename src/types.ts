/** Shapes of the files in content/, after src/data/site.ts has filled in addresses and dates. */
export type Lang = 'ro'

/** Written by .claude/workflows/parts/add-photos.mjs. */
export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Where the crop is centred, as in CSS object-position. */
  focus?: string
  /** The same photo at smaller widths. */
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: string
  slug: string
  title: string
  description: string
  lead?: string
  layout: Block[]
}
export type Phone = { label: string; number: string }
export type Site = {
  name: string
  /** The organisation's own website. */
  official: string
  officialLabel: string
  /** Day on which the official pages were read. */
  checked: string
  home: string
  logo: { src: string; light: string; width: number; height: number }
  address: string[]
  /** The company behind the guest house, one line each. */
  company: string[]
  mapUrl: string
  gps: string
  phones: Phone[]
  /** Which of `phones` the header shows. */
  headerPhone: number
  /** The first one is shown in the footer. */
  emails: string[]
  notFound: Action[]
}
