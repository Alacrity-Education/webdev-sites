import React from 'react'
import { DataTable, type TableData } from '@/components/DataTable'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & TableData & { image: Media; standard: string[]; luxTitle: string; lux: string[] }

/** One type of reel: photo, sizes, and what the two versions include. */
export const Model: React.FC<Props> = ({ image, columns, rows, standard, luxTitle, lux, ...section }) => (
  <Section {...section}>
    <div className="model">
      <Picture media={image} />
      <DataTable caption={`${section.title}: dimensiuni`} columns={columns} rows={rows} />
    </div>
    <div className="folds">
      <details>
        <summary>Varianta Standard cuprinde</summary>
        <Bullets items={standard} />
      </details>
      <details>
        <summary>{luxTitle}</summary>
        <Bullets items={lux} />
      </details>
    </div>
  </Section>
)
