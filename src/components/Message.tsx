'use client'
import React, { useEffect, useState } from 'react'

type Field = 'nume' | 'companie' | 'telefon' | 'mesaj'
const EMPTY: Record<Field, string> = { nume: '', companie: '', telefon: '', mesaj: '' }

/** Writes an e-mail with the fields of the company's own contact form. Nothing is sent from this page. */
export const Message: React.FC<{ email: string; groups: { id: string; title: string }[] }> = ({ email, groups }) => {
  const [picked, setPicked] = useState<string[]>([])
  const [v, setV] = useState(EMPTY)
  const [copied, setCopied] = useState<'da' | 'nu' | null>(null)

  // /contact#mesaj-discuri comes from the product groups, with that group already ticked.
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.replace('#mesaj-', '')
      if (groups.some((g) => g.id === id)) {
        setPicked((p) => (p.includes(id) ? p : [...p, id]))
        document.getElementById('mesaj')?.scrollIntoView()
      }
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [groups])

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV({ ...v, [f]: e.target.value })
    setCopied(null)
  }
  const list = groups.filter((g) => picked.includes(g.id)).map((g) => `- ${g.title}`)
  const sender = [v.nume, v.companie, v.telefon && `Telefon: ${v.telefon}`].map((s) => s.trim()).filter(Boolean)
  const body = ['Bună ziua,', list.length ? `Doresc o ofertă pentru:\n${list.join('\n')}` : '', v.mesaj.trim(), sender.join('\n')]
    .filter(Boolean)
    .join('\n\n')
  const href = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

  return (
    <div className="message">
      <fieldset>
        <legend>Ce vă interesează?</legend>
        {groups.map((g) => (
          <label className="tick" id={`mesaj-${g.id}`} key={g.id}>
            <input
              checked={picked.includes(g.id)}
              onChange={(e) => {
                setCopied(null)
                setPicked(e.target.checked ? [...picked, g.id] : picked.filter((x) => x !== g.id))
              }}
              type="checkbox"
            />
            <span>{g.title}</span>
          </label>
        ))}
      </fieldset>
      <div className="fields">
        <p>
          <label htmlFor="nume">Nume și prenume</label>
          <input autoComplete="name" id="nume" onChange={set('nume')} type="text" value={v.nume} />
        </p>
        <p>
          <label htmlFor="companie">Companie</label>
          <input autoComplete="organization" id="companie" onChange={set('companie')} type="text" value={v.companie} />
        </p>
        <p>
          <label htmlFor="telefon">Telefon</label>
          <input autoComplete="tel" id="telefon" onChange={set('telefon')} type="tel" value={v.telefon} />
        </p>
        <p className="wide">
          <label htmlFor="mesaj-text">Mesaj</label>
          <textarea aria-describedby="mesaj-ajutor" id="mesaj-text" onChange={set('mesaj')} rows={5} value={v.mesaj} />
          <span className="muted" id="mesaj-ajutor">
            Scrieți produsul, mărimea și cantitatea.
          </span>
        </p>
        <p className="actions wide">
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
        <p aria-live="polite" className="muted wide">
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
