export type Media = {
  /** Shown on the photo: when it was taken. */
  caption?: string
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
/** `status` is a framed line, for example that nothing is free at the moment. */
export type Hero = { title: string; lead?: string; image?: Media; status?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = { name: string; street: string; city: string; phones: string[]; map: string }
