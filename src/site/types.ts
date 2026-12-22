/** Shapes of the content files this site reads. Text fields accept the inline
 *  marks handled by <Rich>: [text](url), **bold**, {{placeholder}}. */
export type Size = { url: string; width: number; height?: number }
/** content/media: one photo. `variants` are smaller copies of the same photo. */
export type Img = {
  id?: number
  url: string
  alt: string
  width: number
  height: number
  /** CSS object-position used when the photo is cropped. */
  focus?: string
  variants?: Size[]
}
export type LinkItem = { label: string; href: string }

/** content/artists: one person of the ensemble, today or in earlier years. */
export type Artist = {
  id: number
  order: number
  name: string
  role: string
  group: 'dirijori' | 'vocali' | 'instrumentisti' | 'coregrafi' | 'dansatori' | 'papusari'
  era: 'azi' | 'ieri'
  image?: Img
  /** Only the vocal soloists of today have a page of their own. */
  slug?: string
  profile?: {
    lead: string
    text: string[]
    albums?: { title: string; year?: string; note?: string }[]
    albumsNote?: string
    gallery?: GalleryPhoto[]
    source: string
  }
}
export type Track = { title: string; artist?: string; length: string; src: string }
/** content/albums */
export type Album = {
  id: number
  slug: string
  title: string
  year?: string
  part?: string
  text: string
  cover?: Img
  discs: { title?: string; tracks: Track[] }[]
  todo?: string
  source: string
}
export type GalleryPhoto = Img & { large: string }
/** content/galleries */
export type Gallery = {
  id: number
  slug: string
  title: string
  text?: string
  /** Upright photos and posters: the grid crops them to 4:5 instead of 3:2. */
  tall?: boolean
  photos: GalleryPhoto[]
  source: string
}
export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
/** content/globals/header.json */
export type NavItem = { label: string; href?: string; children?: LinkItem[] }
export type Nav = { items: NavItem[] }
export type FooterDoc = { links: LinkItem[] }
