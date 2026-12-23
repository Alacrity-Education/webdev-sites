import Link from 'next/link'
import React from 'react'
import type { Media, Product } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'
import { RequestButton } from './RequestButton'

/** What goes into the visitor's list and e-mail. */
export const requestName = (p: Product) => (p.own ? p.name : `${p.name} (${p.type[0]!.toLowerCase()}${p.type.slice(1)})`)

/** The photo area every card shares. The photo repeats the title beside it, so it is silent for screen readers. */
export const CardPhoto: React.FC<{ media?: Media }> = ({ media }) => (
  <span className={media?.cover ? 'card-photo cover' : 'card-photo'}>
    {media ? <Picture media={{ ...media, alt: '' }} /> : <span className="card-empty">Fotografie la cerere</span>}
  </span>
)

export const ProductCard: React.FC<{ p: Product; id?: string; level?: 'h2' | 'h3' }> = ({ p, id, level: H = 'h2' }) => (
  <li className="card" id={id}>
    <Link className="card-link" href={`/produs/${p.slug}`}>
      <CardPhoto media={p.photos[0]} />
      <H>{joined(p.type)}</H>
      {!p.own && <span lang="en">{p.name}</span>}
    </Link>
    <RequestButton item={requestName(p)} />
  </li>
)

/** A menu entry the company lists without products of its own. */
export const AskCard: React.FC<{ title: string; id: string; phone: { label: string; href: string }; level?: 'h2' | 'h3' }> = ({ title, id, phone, level: H = 'h2' }) => (
  <li className="card card-ask" id={id}>
    <H>{joined(title)}</H>
    <p>
      Detalii la cerere, la telefon <a href={phone.href}>{phone.label}</a>.
    </p>
  </li>
)
