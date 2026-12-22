import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The metallising service: text beside the materials the company names. */
export const Metal: React.FC<{ title: string; id?: string; text: string[]; label: string; materials: string[]; actions?: Action[] }> = ({
  title,
  id,
  text,
  label,
  materials,
  actions,
}) => (
  <section className="band tone-pale" id={id}>
    <div className="wrap metal">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div>
        <p className="metal-label">{label}</p>
        <ul className="materials">
          {materials.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)
