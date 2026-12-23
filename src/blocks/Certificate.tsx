import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { A, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Props = { title: string; text: string[]; image: Media; items: Fact[] }

/** A certificate: the scan, and what it says as text. */
export const Certificate: React.FC<Props> = ({ title, text, image, items }) => (
  <section className="band">
    <div className="wrap certificate">
      <figure>
        <Picture media={image} />
        <figcaption>
          <A href={image.url}>Deschideți imaginea</A>
        </figcaption>
      </figure>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <FactList items={items} />
      </div>
    </div>
  </section>
)
