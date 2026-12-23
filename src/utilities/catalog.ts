import type { Model } from '@/types'

export const CATALOG = 'https://www.cromix.ro/'

export const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** The address of a model in the company's catalogue. Most slugs are the name itself, so only the others are stored. */
export const modelHref = ([name, id, slug]: Model) =>
  `${CATALOG}produse/${id}/${
    slug ??
    plain(name)
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
  }/1/`

export const searchHref = (q: string) => `${CATALOG}cautare?q=${encodeURIComponent(q.trim())}`
