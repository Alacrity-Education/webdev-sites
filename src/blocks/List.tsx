import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** A ruled list: in columns across the page, or in one column beside a photo. */
export const List: React.FC<SectionProps & { items: string[]; columns?: 1 | 3; image?: Media; actions?: Action[] }> = ({
  items,
  columns = 1,
  image,
  actions,
  ...section
}) => {
  const list = (
    <ul className={columns === 3 ? 'rules rules-3' : 'rules'}>
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  )
  return (
    <Section {...section}>
      {image ? (
        <div className="list-photo">
          <div>
            {list}
            <Buttons actions={actions} />
          </div>
          <Picture media={image} />
        </div>
      ) : (
        <>
          {list}
          <Buttons actions={actions} />
        </>
      )}
    </Section>
  )
}
