import Link from 'next/link'
import React from 'react'
import { Picture } from '@/components/Picture'
import { getFleet } from '@/data/fleet'

/** Every published photo, at most at its own size; each one leads to the machine's data. */
export async function Gallery() {
  const groups = await getFleet()
  return (
    <ul className="wrap gallery">
      {groups.flatMap((g) =>
        g.items.map((m) => (
          <li key={m.id}>
            <Link href={`/portofoliu#${m.id}`}>
              <span className={m.image.height > m.image.width ? 'photo photo-tall' : 'photo'}>
                <Picture media={{ ...m.image, alt: '' }} />
              </span>
              <strong>{m.name}</strong>
              <span>{g.one}</span>
            </Link>
          </li>
        )),
      )}
    </ul>
  )
}
