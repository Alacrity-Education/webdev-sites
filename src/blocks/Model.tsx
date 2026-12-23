import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Links } from './Docs'
import { Section, type SectionProps } from './Section'

/** One machine: text, its features and its documents, beside the picture at its own size. */
export const Model: React.FC<SectionProps & { text?: string[]; list?: string[]; image?: Media; links?: Action[] }> = ({ text, list, image, links, ...section }) => (
  <Section {...section}>
    <div className={image ? 'model model-pictured' : 'model'}>
      {image && (
        <div className="model-pic">
          <Picture media={image} />
        </div>
      )}
      <div className="prose">
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l, i) => (
              <li key={i}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        {links && <Links items={links} />}
      </div>
    </div>
  </Section>
)
