import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'

type Doc = { title: string; images: PhotoData[]; facts: Fact[] }

/** Scanned documents: the scan opens at full size, the facts stand beside it as text. */
export const Documents: React.FC<{ items: Doc[] }> = ({ items }) => (
  <section className="band">
    <ul className="wrap documents">
      {items.map((d) => (
        <li key={d.title}>
          <div className="scans">
            {d.images.map((i) => (
              <a href={i.url} key={i.url}>
                <Photo photo={i} />
                <span className="sr"> (deschide documentul mărit)</span>
              </a>
            ))}
          </div>
          <div>
            <h2>{joined(d.title)}</h2>
            <FactList items={d.facts} />
          </div>
        </li>
      ))}
    </ul>
  </section>
)
