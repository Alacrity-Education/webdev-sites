import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Model = { name: string; note?: string; href?: string }
type Group = { id?: string; name: string; image?: Media; text?: string; items?: Model[]; more?: { label: string; href: string } }

/** Ranges of products: photo, what the range is for, and its models. Each model leads to its page in the full catalogue. */
export const Catalogue: React.FC<SectionProps & { groups: Group[]; note?: string }> = ({ groups, note, ...section }) => (
  <Section {...section}>
    <div className="ranges">
      {groups.map((g) => (
        <div className={g.image ? 'range' : 'range range-plain'} id={g.id} key={g.name}>
          {g.image && <Picture media={g.image} />}
          <div className="stack-s">
            <h3>{joined(g.name)}</h3>
            {g.text && (
              <p>
                <Md>{g.text}</Md>
              </p>
            )}
            {g.items && (
              <ul className={g.items.length > 4 ? 'models models-2' : 'models'}>
                {g.items.map((m) => (
                  <li key={m.name}>
                    {m.href ? (
                      <a href={m.href}>
                        {joined(m.name)}
                        <span className="sr"> (fișa, pe alt site)</span>
                      </a>
                    ) : (
                      <strong>{joined(m.name)}</strong>
                    )}
                    {m.note && <span>{joined(m.note)}</span>}
                  </li>
                ))}
              </ul>
            )}
            {g.more && (
              <p>
                <A href={g.more.href}>{g.more.label}</A>
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
