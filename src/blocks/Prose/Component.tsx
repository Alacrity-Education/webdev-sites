import React from 'react'
import type { Action } from '@/types'
import { A, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

export const ProseBlock: React.FC<SectionProps & { text: string[]; actions?: Action[] }> = ({ text, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
    </div>
    {!!actions?.length && (
      <p className="actions">
        {actions.map((a, i) => (
          <A key={a.href} href={a.href} className={`arrow ${i ? 'arrow-line' : ''}`}>
            {a.label}
          </A>
        ))}
      </p>
    )}
  </Section>
)
