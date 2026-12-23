import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The delivery area: text beside a drawing of the two counties. */
export const Delivery: React.FC<{ id?: string; title: string; figure: string; figureText: string; text: string[]; actions?: Action[] }> = ({
  id,
  title,
  figure,
  figureText,
  text,
  actions,
}) => (
  <section className="band" id={id}>
    <div className="wrap delivery">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <p className="figure">
          <strong>{figure}</strong> {figureText}
        </p>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <svg aria-label="Harta județelor Satu Mare și Maramureș, cu municipiul Satu Mare marcat" className="map" role="img" viewBox="60 0 805 345">
          <use className="map-sm" href="/images/judete.svg#satu-mare" />
          <use className="map-mm" href="/images/judete.svg#maramures" />
          <text x="215" y="228">
            Satu Mare
          </text>
          <text x="560" y="180">
            Maramureș
          </text>
          <circle cx="265" cy="144" r="9" />
        </svg>
        <figcaption>
          <span className="legend">Municipiul Satu Mare, unde este sediul firmei</span>
          Contururi simplificate după <A href="https://www.geoboundaries.org/">geoBoundaries</A>, licența <A href="https://creativecommons.org/licenses/by/4.0/deed.ro">CC BY 4.0</A>
        </figcaption>
      </figure>
    </div>
  </section>
)
