import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type List = { title: string; items: string[] }
type Props = SectionProps & { text: string[]; lists?: List[]; specsTitle?: string; specs?: Fact[]; drawing?: { image: Media; caption: string }; note?: string }

/** One product: what it is for, its technical data as rows, its parts as short lists. */
export const Product: React.FC<Props> = ({ text, lists, specsTitle, specs, drawing, note, ...section }) => (
  <Section
    {...section}
    aside={
      drawing && (
        <figure className="drawing">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={drawing.image.alt} decoding="async" height={drawing.image.height} loading="lazy" src={drawing.image.url} width={drawing.image.width} />
          <figcaption>{drawing.caption}</figcaption>
        </figure>
      )
    }
    beside
  >
    <div className="product">
      <Paragraphs text={text} />
      {specs && (
        <div>
          {specsTitle && <h3>{joined(specsTitle)}</h3>}
          <FactList items={specs} />
        </div>
      )}
      {lists && (
        <div className="product-lists">
          {lists.map((l) => (
            <div key={l.title}>
              <h3>{joined(l.title)}</h3>
              <ul className="dashes">
                {l.items.map((i) => (
                  <li key={i}>{joined(i)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </div>
  </Section>
)
