import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action, Lang } from '@/types'
import { Section, type SectionProps } from './Section'

/** A subject the company explains by phone, with what it still has to supply marked under it. */
export const Ask: React.FC<SectionProps & { actions?: Action[]; missing?: string; lang: Lang }> = ({ actions, missing, lang, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
    {missing && (
      <p className="placeholder">
        <strong>{lang === 'en' ? 'To be supplied:' : 'De completat:'}</strong> <Md>{missing}</Md>
      </p>
    )}
  </Section>
)
