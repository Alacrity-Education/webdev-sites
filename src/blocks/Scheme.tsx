import React from 'react'
import { joined } from '@/components/Md'
import { SchemeDrawing } from './SchemeDrawing'

type Item = { key: string; title: string; text: string }

/** The six disciplines on one drawing: the chosen one is red. Radio buttons and CSS, no script. */
export const Scheme: React.FC<{ title: string; note: string; items: Item[] }> = ({ title, note, items }) => (
  <section aria-label={title} className="scheme">
    <div className="wrap">
      <div className="scheme-view">
        <SchemeDrawing />
      </div>
      <fieldset>
        <legend>{title}</legend>
        <div className="scheme-items">
          {items.map((i, n) => (
            <label key={i.key}>
              <input className="sr" defaultChecked={n === 0} id={`d-${i.key}`} name="discipline" type="radio" value={i.key} />
              <b>{i.title}</b>
              <span>{joined(i.text)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="scheme-note">{note}</p>
    </div>
  </section>
)
