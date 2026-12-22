import React from 'react'
import { Photos } from '@/components/Photos'
import { getCompany } from '@/data/site'
import type { Media } from '@/types'

type Group = { id: string; title: string; images: Media[] }

/** One category: its groups of photos, with links to each group at the top. */
export const Catalog = async ({ groups }: { groups: Group[] }) => {
  const { company } = await getCompany()
  return (
    <div className="wrap catalog">
      {groups.length > 1 && (
        <nav aria-label="Pe această pagină" className="jump">
          <ul>
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {groups.map((g) => (
        <section id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          <Photos email={company.email} images={g.images} />
        </section>
      ))}
    </div>
  )
}
