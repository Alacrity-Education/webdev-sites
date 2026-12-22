'use client'
import React, { useEffect, useState } from 'react'

type Item = { id: string; name: string; grains: string[] }
type Props = { lang: 'ro' | 'en'; email: string; products: Item[]; others: string[] }

const words = {
  ro: {
    product: 'Produs',
    choose: 'Alegeți produsul',
    others: 'Alte produse',
    grain: 'Granulație',
    any: 'Nu știu încă',
    colour: 'Culoare',
    quantity: 'Cantitate',
    place: 'Localitatea de livrare',
    details: 'La ce folosiți produsul și alte detalii',
    subject: 'Cerere de ofertă',
    hello: 'Bună ziua,\n\nVă rog să îmi trimiteți o ofertă pentru:',
    preview: 'Mesajul',
    send: 'Deschide în e-mail',
    copy: 'Copiază mesajul',
    copied: 'Mesajul a fost copiat.',
    to: 'Către',
  },
  en: {
    product: 'Product',
    choose: 'Choose the product',
    others: 'Other products',
    grain: 'Grain size',
    any: 'I do not know yet',
    colour: 'Colour',
    quantity: 'Quantity',
    place: 'Place of delivery',
    details: 'What you need it for, and other details',
    subject: 'Request for an offer',
    hello: 'Hello,\n\nPlease send me an offer for:',
    preview: 'The message',
    send: 'Open in e-mail',
    copy: 'Copy the message',
    copied: 'The message has been copied.',
    to: 'To',
  },
}

/** Writes the message for the visitor's own e-mail program. There is no server behind it. */
export const OfferForm: React.FC<Props> = ({ lang, email, products, others }) => {
  const w = words[lang]
  const [v, setV] = useState({ product: '', grain: '', colour: '', quantity: '', place: '', details: '' })
  const [copied, setCopied] = useState(false)
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => {
    setCopied(false)
    setV((o) => ({ ...o, [k]: e.target.value, ...(k === 'product' ? { grain: '' } : {}) }))
  }
  // Product pages lead here with ?p=<id>.
  useEffect(() => {
    const p = products.find((x) => x.id === new URLSearchParams(location.search).get('p'))
    if (p) setV((o) => ({ ...o, product: p.name }))
  }, [products])

  const grains = products.find((p) => p.name === v.product)?.grains ?? []
  const lines = (['product', 'grain', 'colour', 'quantity', 'place', 'details'] as const).filter((k) => v[k]).map((k) => `${w[k]}: ${v[k]}`)
  const body = `${w.hello}\n\n${lines.join('\n') || `${w.product}: …`}`
  const subject = v.product ? `${w.subject}: ${v.product}` : w.subject

  return (
    <div className="offer">
      <div className="fields">
        <label>
          {w.product}
          <select onChange={set('product')} value={v.product}>
            <option value="">{w.choose}</option>
            {products.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
            <optgroup label={w.others}>
              {others.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </optgroup>
          </select>
        </label>
        {grains.length > 0 && (
          <label>
            {w.grain}
            <select onChange={set('grain')} value={v.grain}>
              <option value="">{w.any}</option>
              {grains.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          {w.colour}
          <input onChange={set('colour')} type="text" value={v.colour} />
        </label>
        <label>
          {w.quantity}
          <input onChange={set('quantity')} type="text" value={v.quantity} />
        </label>
        <label>
          {w.place}
          <input onChange={set('place')} type="text" value={v.place} />
        </label>
        <label className="wide">
          {w.details}
          <textarea onChange={set('details')} rows={3} value={v.details} />
        </label>
      </div>
      <div className="message">
        <h3>{w.preview}</h3>
        <p className="small">
          {w.to}: {email}
        </p>
        <pre>{body}</pre>
        <p className="buttons">
          <a className="button" href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`}>
            {w.send}
          </a>
          <button
            className="button button-line"
            onClick={() => navigator.clipboard?.writeText(body).then(() => setCopied(true), () => undefined)}
            type="button"
          >
            {w.copy}
          </button>
        </p>
        <p aria-live="polite" className="small">
          {copied && w.copied}
        </p>
      </div>
    </div>
  )
}
