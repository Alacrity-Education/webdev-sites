import React from 'react'
import { A, Md } from '@/components/Md'
import { Photos } from '@/components/Photos'
import { getCompany } from '@/data/site'
import type { Action, Media } from '@/types'

type Group = { id: string; title: string; images: Media[]; product?: Action; more: Action }

/** Presentation pictures by product. They are not presented as the company's own works. */
export const Gallery = async ({ groups, note }: { groups: Group[]; note: string }) => {
  const { emails } = await getCompany()
  return (
    <div className="wrap gallery">
      <p className="note">
        <Md>{note}</Md>
      </p>
      {groups.map((g) => (
        <section id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          <Photos email={emails[0]!} images={g.images} />
          <p className="project-links">
            {g.product && <A href={g.product.href}>{g.product.label}</A>}
            <A href={g.more.href}>{g.more.label}</A>
          </p>
        </section>
      ))}
    </div>
  )
}
