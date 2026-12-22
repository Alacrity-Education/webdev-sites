import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { id: string; title: string; text: string; view?: string }

/** Kinds of installation. With `view`, each shows its part of the drawing (x,y,width,height in public/cladire.svg);
 *  without it, a plain list of links to the same entry on "Servicii". */
export const Services: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className={items[0]?.view ? 'services' : 'services-short'}>
      {items.map((s) =>
        s.view ? (
          <li id={s.id} key={s.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={300} loading="lazy" src={`/cladire.svg#svgView(viewBox(${s.view}))`} width={400} />
            <div>
              <h3>{joined(s.title)}</h3>
              <p>
                <Md>{s.text}</Md>
              </p>
            </div>
          </li>
        ) : (
          <li key={s.id}>
            <h3>
              <Link href={`/servicii#${s.id}`}>{joined(s.title)}</Link>
            </h3>
            <p>
              <Md>{s.text}</Md>
            </p>
          </li>
        ),
      )}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
