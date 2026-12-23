import type { Lang, Product } from '@/types'
import { CATS, fullName, KINDS, plain, productHref } from '@/utilities/labels'
import type { Card } from './ProductCard'

export const kindLabel = (lang: Lang, p: Product) => (p.kind ? KINDS[p.kind]?.[lang] : CATS.find((c) => c.id === p.cat)?.[lang])

export const toCard = (lang: Lang, p: Product, full = false): Card => ({
  href: productHref(lang, p),
  code: p.code,
  name: p[lang].name,
  sub: p.group === 'haine' ? undefined : kindLabel(lang, p),
  cls: p.cls,
  img: p.image,
  kind: p.kind,
  ...(full && {
    hay: plain([fullName(lang, p), kindLabel(lang, p), CATS.find((c) => c.id === p.cat)?.[lang], p.cls, ...p[lang].specs].join(' ')),
  }),
})
