import React from 'react'
import { LintelDrawing } from '@/components/Drawings'
import { Md } from '@/components/Md'
import { CompareTable } from './Compare'

/** The space needed above the opening: a drawing beside the figures. */
export const Lintel: React.FC<{ title: string; id?: string; text: string[]; columns: string[]; rows: { label: string; values: string[] }[]; tone?: 'pale' }> = ({ title, id, text, columns, rows, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{title}</h2>
        {text.map((t) => (
          <p key={t}>
            <Md>{t}</Md>
          </p>
        ))}
        <CompareTable columns={columns} label={title} rows={rows} />
      </div>
      <figure>
        <LintelDrawing />
      </figure>
    </div>
  </section>
)
