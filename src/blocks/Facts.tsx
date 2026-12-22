import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined } from '@/components/Md'
import type { Action, Doc } from '@/types'
import { FileList } from './Files'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: Fact[]; files?: Doc[]; note?: string; actions?: Action[] }

/** Labels and values, then the documents they come from. */
export const Facts: React.FC<Props> = ({ items, files, note, actions, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
    {files && <h3>Documente</h3>}
    {files && <FileList items={files} />}
    {note && <p className="note">{joined(note)}</p>}
    <Buttons actions={actions} />
  </Section>
)
