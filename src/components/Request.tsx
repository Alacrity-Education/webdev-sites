'use client'
import React, { useEffect, useRef, useState } from 'react'

/** Wraps the product list. The ticked lines become one e-mail, written in the visitor's own mail program. */
export const Request: React.FC<{ email: string; children: React.ReactNode }> = ({ email, children }) => {
  const form = useRef<HTMLFormElement>(null)
  const [items, setItems] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const read = () => {
    setItems(form.current ? (new FormData(form.current).getAll('produs') as string[]) : [])
    setCopied(false)
  }
  // The browser may bring ticks back after "Back" or a reload.
  useEffect(read, [])
  const body = ['Bună ziua,', '', 'Vă rog să îmi trimiteți o ofertă pentru:', ...items.map((i) => `- ${i}`), '', 'Cantități și detalii: ', '', 'Nume: ', 'Unitatea medicală: ', 'Telefon: '].join('\n')
  const n = items.length
  return (
    <form onChange={read} onReset={() => setTimeout(read)} onSubmit={(e) => e.preventDefault()} ref={form}>
      {children}
      <div aria-live="polite" className="request" hidden={!n}>
        <p>
          <strong>{n === 1 ? 'O poziție aleasă' : `${n}${n % 100 > 19 || n % 100 === 0 ? ' de' : ''} poziții alese`}</strong>
          {copied && <span>. Lista este copiată. Trimiteți-o la {email}.</span>}
        </p>
        <div>
          <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`}>
            Cereți ofertă prin e-mail
          </a>
          <button className="btn btn-line" onClick={() => navigator.clipboard.writeText(body).then(() => setCopied(true), () => setCopied(false))} type="button">
            Copiați lista
          </button>
          <button className="plain" type="reset">
            Goliți
          </button>
        </div>
      </div>
    </form>
  )
}
