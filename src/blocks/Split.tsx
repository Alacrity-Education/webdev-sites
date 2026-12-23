import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { type Row, RowList } from './Rows'

/** The company: photo and text beside the list of what it does. */
export const Split: React.FC<{ title: string; image: Media; caption: string; text: string[]; rows: Row[] }> = ({ title, image, caption, text, rows }) => (
  <section className="band band-top">
    <div className="wrap split">
      <figure>
        <Picture media={image} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
      <div className="split-text">
        <h2>{title}</h2>
        <Paragraphs text={text} />
      </div>
      <RowList items={rows} />
    </div>
  </section>
)
