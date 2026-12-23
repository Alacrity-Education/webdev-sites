import React from 'react'
import { Photo, PhotoRow } from '@/components/Photo'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the firm makes. It stands on the ground of the drawing above. */
export const Equipment: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section} className="equipment">
    <ul>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  </Section>
)

export const Works: React.FC<SectionProps & { photos: Media[] }> = ({ photos, ...section }) => (
  <Section {...section} className="works">
    <PhotoRow lang={section.lang} photos={photos} />
  </Section>
)

export const Services: React.FC<{
  lang: SectionProps['lang']
  title: string
  text: string
  items: string[]
  photo: Media
  note: string
}> = ({ lang, title, text, items, photo, note }) => (
  <section className="band pale services">
    <div className="wrap split">
      <Photo lang={lang} media={photo} />
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p>{note}</p>
      </div>
    </div>
  </section>
)
