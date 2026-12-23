export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** One stretch of the drawn landscape on the home page, with the activity it stands for. */
export type SceneLink = { scene: string; title: string; text: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; scenes?: SceneLink[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  title: string
  hero: Hero
  /** Beside the text, never larger than the original. */
  photos?: Media[]
  layout: Block[]
  meta: { title?: string; description: string }
}
