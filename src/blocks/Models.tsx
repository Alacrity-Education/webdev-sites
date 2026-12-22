import React from 'react'
import { A, Md } from '@/components/Md'
import { ModelGrid } from '@/components/ModelGrid'
import { getCompany, getModels } from '@/data/site'
import type { Model } from '@/types'
import { tel } from '@/utilities/siteMetadata'
import { Section, type SectionProps } from './Section'

/** All the models of one line, or only the given codes with a link to the rest. */
export const Models = async ({ line, codes, link, note, title, ...section }: SectionProps & { line: Model['line']; codes?: string[]; link?: { label: string; href: string }; note?: string }) => {
  const [all, c] = await Promise.all([getModels(line), getCompany()])
  const models = codes ? codes.map((code) => all.find((m) => m.code === code)!) : all
  return (
    <Section {...section}>
      {title && (
        <div className="models-head">
          <h2>{title}</h2>
          {link && (
            <A className="more" href={link.href}>
              {link.label}
            </A>
          )}
        </div>
      )}
      <ModelGrid email={c.email} models={models} phone={c.phones[0]!} tel={tel(c.phones[0]!)} />
      {note && (
        <p className="after">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
