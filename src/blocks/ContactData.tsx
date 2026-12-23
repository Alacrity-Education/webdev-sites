import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'

/** Contact data, with a photo beside it. */
export const ContactData: React.FC<{ items: Fact[]; after?: string[]; photo: Photo }> = ({ items, after, photo }) => (
  <section className="band">
    <div className="wrap contact">
      <div className="stack">
        <FactList items={items} />
        <div className="prose">
          <Paragraphs text={after} />
        </div>
      </div>
      <Picture focus={photo.focus} media={photo.image} priority sizes="(min-width: 60rem) 36rem, 100vw" />
    </div>
  </section>
)
