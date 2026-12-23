'use client'

import React, { useState } from 'react'
import type { Contact, Model, Style } from '@/types'
import { offerMail } from '@/utilities/mail'

const STYLES: [Style, string][] = [
  ['moderna', 'Modern'],
  ['clasica', 'Clasic'],
]

/** Choose the style and the variant of a pergola and see the company's picture of it.
 *  Every combination that can be chosen is a product on the company's own list. */
export function Picker({ models, contact, start, children }: { models: Model[]; contact: Contact; start: number; children: React.ReactNode }) {
  const [model, setModel] = useState(() => models.find((m) => m.id === start)!)
  const variants = [...new Set(models.map((m) => m.variant))]
  const find = (style: Style, variant: string) => models.find((m) => m.style === style && m.variant === variant)
  const missing = variants.some((v) => !find(model.style, v))

  // The other pictures are fetched when the visitor starts to choose, so each change is immediate.
  const [warm, setWarm] = useState(false)

  return (
    <div className="wrap picker">
      <div className="picker-text">
        {children}
        <form aria-label="Alegeți o pergolă" onFocus={() => setWarm(true)} onPointerEnter={() => setWarm(true)} onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>Stilul pergolei</legend>
            <div className="chips">
              {STYLES.map(([style, label]) => (
                <label key={style}>
                  <input checked={model.style === style} name="stil" onChange={() => setModel(find(style, model.variant) ?? find(style, 'Simplă')!)} type="radio" value={style} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset aria-describedby={missing ? 'doar-moderne' : undefined}>
            <legend>Varianta</legend>
            <div className="chips">
              {variants.map((v) => {
                const m = find(model.style, v)
                return (
                  <label key={v}>
                    <input checked={model.variant === v} disabled={!m} name="varianta" onChange={() => m && setModel(m)} type="radio" value={v} />
                    <span>{v}</span>
                  </label>
                )
              })}
            </div>
            <p className="picker-note" id="doar-moderne">
              {missing ? 'Firma arată parasolare numai la modele moderne.' : ''}
            </p>
          </fieldset>
        </form>
        <p className="actions">
          <a className="btn" href={offerMail(contact, model)}>
            Cereți ofertă pentru model
          </a>
          <a className="btn btn-line" href={`/pergole-aluminiu#${model.style === 'moderna' ? 'moderne' : 'clasice'}`}>
            Toate pergolele
          </a>
        </p>
      </div>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={model.image.alt} fetchPriority="high" height={model.image.height} src={model.image.url} style={model.focus ? { objectPosition: model.focus } : undefined} width={model.image.width} />
        <figcaption aria-live="polite">{model.name}</figcaption>
      </figure>
      {warm && (
        <div aria-hidden="true" hidden>
          {models.map((m) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" key={m.id} src={m.image.url} />
          ))}
        </div>
      )}
    </div>
  )
}
