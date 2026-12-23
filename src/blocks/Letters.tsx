import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Letter = { title: string; by: string; date?: string; text?: string; quote?: string; quoteLang?: string; image: Media; open: string }

/** Scanned letters and certificates, each with what it says and a link to the full scan. */
export const Letters: React.FC<SectionProps & { items: Letter[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="letters">
      {items.map((l) => (
        <li key={l.title}>
          <Picture media={l.image} />
          <div>
            <h3>{joined(l.title)}</h3>
            <p className="fine">
              {joined(l.by)}
              {l.date && (
                <>
                  <br />
                  {joined(l.date)}
                </>
              )}
            </p>
            {l.text && (
              <p>
                <Md>{l.text}</Md>
              </p>
            )}
            {l.quote && (
              <blockquote lang={l.quoteLang}>
                <p>{joined(l.quote)}</p>
              </blockquote>
            )}
            <p>
              <A href={l.image.url}>{l.open}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
