import Link from 'next/link'
import React from 'react'
import type { Model } from '@/types'
import { Img } from './Img'

/** One finished monument: photo, name, place. No data reader here, so client components can use it. */
export const ModelCard: React.FC<{ model: Model }> = ({ model: m }) => (
    <li className="card">
      {m.photos.length ? (
        <Img focus={m.focus} m={{ ...m.photos[m.cover ?? 0]!, alt: '' }} sizes="(min-width: 68rem) 19rem, (min-width: 44rem) 33vw, 50vw" />
      ) : (
        <span aria-hidden="true" className={`card-stone stone-${m.colours[0] ?? 'gri'}`} />
      )}
      <h3>
        <Link href={`/produse/${m.stone}/${m.slug}`}>{m.name}</Link>
      </h3>
      <p>{m.place}</p>
    </li>
)
