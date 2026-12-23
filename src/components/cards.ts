import type { Lang, Product } from '@/types'
import { CATS, fullName, KINDS, plain, productHref, T } from '@/utilities/labels'
import type { Card } from './ProductCard'

export const kindLabel = (lang: Lang, p: Product) => (p.kind ? KINDS[p.kind]?.[lang] : CATS.find((c) => c.id === p.cat)?.[lang])

export const toCard = (lang: Lang, p: Product, full = false): Card => ({
  href: productHref(lang, p),
  code: p.code,
  name: p[lang].name,
  sub: p.group === 'haine' ? undefined : kindLabel(lang, p),
  cls: p.cls,
  img: p.image,
  noPhoto: p.image ? undefined : T[lang].noPhoto,
  kind: p.kind,
  ...(full && {
    hay: plain([fullName(lang, p), kindLabel(lang, p), CATS.find((c) => c.id === p.cat)?.[lang], p.cls, ...p[lang].specs].join(' ')),
  }),
})
