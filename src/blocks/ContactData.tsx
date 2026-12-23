import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

/** Contact and invoicing data, with a photo beside them. */
export const ContactData: React.FC<{ groups: { title: string; items: Fact[] }[]; photo: Photo }> = ({ groups, photo }) => (
  <section className="band">
    <div className="wrap split contact">
      <div>
        {groups.map((g) => (
          <div className="group" key={g.title}>
            <h2>{g.title}</h2>
            <FactList items={g.items} />
          </div>
        ))}
      </div>
      <Picture focus={photo.focus} media={photo.image} priority />
    </div>
  </section>
)
