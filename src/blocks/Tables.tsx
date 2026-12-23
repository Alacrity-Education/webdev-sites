import React from 'react'
import { DataTable, type TableData } from '@/components/DataTable'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = TableData & { title: string; detail?: string }

export const Table: React.FC<SectionProps & TableData> = ({ columns, rows, ...section }) => (
  <Section {...section}>
    <DataTable caption={section.title ?? ''} columns={columns} rows={rows} />
  </Section>
)

/** Several tables: side by side, or folded one under the other when they are long. */
export const Tables: React.FC<SectionProps & { items: Item[]; folded?: boolean; note?: string }> = ({ items, folded, note, ...section }) => (
  <Section {...section}>
    <div className={folded ? 'folds folds-one' : 'columns'}>
      {items.map((t) =>
        folded ? (
          <details key={t.title}>
            <summary>
              {t.title} <span>{t.detail}</span>
            </summary>
            <DataTable caption={t.title} columns={t.columns} rows={t.rows} />
          </details>
        ) : (
          <div key={t.title}>
            <h3>{t.title}</h3>
            <DataTable caption={t.title} columns={t.columns} rows={t.rows} />
          </div>
        ),
      )}
    </div>
    {note && (
      <p>
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
