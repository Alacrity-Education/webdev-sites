'use client'
import React, { useEffect, useState } from 'react'
import type { Action, Foil } from '@/types'
import { Door, foilName } from './Door'
import { FoilChoice, standard } from './FoilChoice'

/** Every built door model in the chosen colour. The chosen door goes into an e-mail that is ready to send. */
export function DoorModels({ models, foils, email, phone }: { models: string[]; foils: Foil[]; email: string; phone: Action }) {
  const [value, setValue] = useState('alb')
  const [model, setModel] = useState<string | null>(null)
  const foil = foils.find((f) => f.id === value)

  // The front page links to one door: /modele-usi-construite#model-18
  useEffect(() => {
    const read = () => {
      const m = location.hash.match(/^#model-(\d+)$/)?.[1]
      if (m && models.includes(m)) setModel(m)
    }
    read()
    addEventListener('hashchange', read)
    return () => removeEventListener('hashchange', read)
  }, [models])

  const text = model && `Model ${model}, ${foilName(foil)}`
  const mail = text && `mailto:${email}?subject=${encodeURIComponent(`Cerere ofertă: ușă ${text}`)}&body=${encodeURIComponent(`Bună ziua,\r\n\r\nDoresc o ofertă pentru ușa ${text}.\r\n\r\nNume:\r\nLocalitate:\r\nTelefon:\r\nDimensiuni (lățime x înălțime):`)}`
  return (
    <div className="models">
      <FoilChoice choices={standard(foils)} legend="Culoare" name="culoare" onChange={setValue} value={value} />
      <ul className="models-grid">
        {models.map((m) => (
          <li id={`model-${m}`} key={m}>
            <button aria-pressed={model === m} onClick={() => setModel(model === m ? null : m)} type="button">
              <Door foil={foil} model={m} />
              <span>Model {m}</span>
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="models-choice" data-on={text ? '' : undefined}>
        {text && (
          <>
            <p>
              <span className="muted">Ați ales:</span> <strong>{text}</strong>
            </p>
            <p className="actions">
              <a className="btn" href={mail!}>
                Cereți ofertă
              </a>
              <a className="btn btn-line" href={phone.href}>
                {phone.label}
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
