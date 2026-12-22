'use client'
import React, { useEffect, useState } from 'react'

/** Writes an e-mail from the ticked materials and the text. Nothing is sent from this page. */
export const Message: React.FC<{ email: string; ranges: { id: string; title: string }[] }> = ({ email, ranges }) => {
  const [picked, setPicked] = useState<string[]>([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [copied, setCopied] = useState<'da' | 'nu' | null>(null)

  // /contact#mesaj-sanitare comes from the product list, with that line already ticked.
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.replace('#mesaj-', '')
      if (ranges.some((r) => r.id === id)) {
        setPicked((p) => (p.includes(id) ? p : [...p, id]))
        document.getElementById('mesaj')?.scrollIntoView()
      }
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [ranges])

  const list = ranges.filter((r) => picked.includes(r.id)).map((r) => `- ${r.title}`)
  const body = [
    'Bună ziua,',
    list.length ? `Mă interesează:\n${list.join('\n')}` : '',
    text.trim(),
    name.trim(),
  ]
    .filter(Boolean)
    .join('\n\n')
  const href = `mailto:${email}?subject=${encodeURIComponent('Cerere de pe site')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

  return (
    <div className="message">
      <fieldset>
        <legend>Ce materiale vă interesează?</legend>
        {ranges.map((r) => (
          <label className="tick" id={`mesaj-${r.id}`} key={r.id}>
            <input
              checked={picked.includes(r.id)}
              onChange={(e) => {
                setCopied(null)
                setPicked(e.target.checked ? [...picked, r.id] : picked.filter((x) => x !== r.id))
              }}
              type="checkbox"
            />
            <span>{r.title}</span>
          </label>
        ))}
      </fieldset>
      <div className="fields">
        <label htmlFor="nume">Nume</label>
        <input autoComplete="name" id="nume" onChange={(e) => (setName(e.target.value), setCopied(null))} type="text" value={name} />
        <label htmlFor="text">Mesajul dumneavoastră</label>
        <textarea id="text" onChange={(e) => (setText(e.target.value), setCopied(null))} rows={6} value={text} />
        <p className="actions">
          <a className="btn" href={href}>
            Deschideți e-mailul
          </a>
          <button
            className="btn btn-line"
            onClick={() =>
              navigator.clipboard.writeText(body).then(
                () => setCopied('da'),
                () => setCopied('nu'),
              )
            }
            type="button"
          >
            Copiați textul
          </button>
        </p>
        <p aria-live="polite" className="muted">
          {copied === 'da'
            ? `Text copiat. Trimiteți-l la ${email}.`
            : copied === 'nu'
              ? `Textul nu a putut fi copiat. Scrieți direct la ${email}.`
              : 'Mesajul se deschide în programul dumneavoastră de e-mail și îl trimiteți de acolo.'}
        </p>
      </div>
    </div>
  )
}
