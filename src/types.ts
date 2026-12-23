export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Links to sections of the page. */ jump?: Action[]; /** Front page only: a key of photos.json. */ photo?: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/company.json */
export type Company = {
  name: string
  kind: string
  slogan: string
  city: string
  official: { url: string; label: string }
  phones: string[]
  email: string
  address: { street: string; town: string }
  /** A search for the street: the number is not on the public maps. */
  map: string
  hours: string
  courier: string
  values: string[]
}

/** content/globals/photos.json: photos linked from the laboratory's website, none enlarged past `width`. */
export type ShownPhoto = { src: string; alt: string; width: number; height: number; caption?: string; /** Cuts the white margin that some files have. */ crop?: { width: number; height: number; zoom: number } }
export type Photos = { base: string; photos: Record<string, Omit<ShownPhoto, 'src'> & { file: string }> }

/** content/globals/offer.json: the table of works and execution times, in working days. */
export type Stage = { label: string; days: number }
export type Offer = {
  note: string
  fixed: { title: string; groups: { title: string; items: string[] }[]; times: { label: string; parts: Stage[] }[] }
  short: { days: number; items: string[] }
  staged: { id: string; title: string; items: string[]; stages: Stage[] }[]
}

/** content/globals/materials.json */
export type Material = { id: string; name: string; type?: string; maker: string; text?: string[]; items?: string[]; after?: string[]; photo?: string }
export type Materials = { groups: { title: string; materials: Material[] }[] }
