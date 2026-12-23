'use client'
import React, { useState } from 'react'
import { whatsapp } from '@/utilities/whatsapp'

/** Writes a request for a part. It opens in WhatsApp or in the e-mail program; nothing is sent from this page. */
export const Message: React.FC<{ email: string; number: string }> = ({ email, number }) => {
  const [v, setV] = useState({ vehicul: '', piesa: '' })
  const set = (f: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [f]: e.target.value })
  const body = ['Bună ziua, caut o piesă.', `Vehiculul: ${v.vehicul.trim()}`, `Piesa sau codul: ${v.piesa.trim()}`].join('\n')
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de piesă')}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
  return (
    <div className="message">
      <p>
        <label htmlFor="vehicul">Vehiculul</label>
        <input aria-describedby="vehicul-ajutor" id="vehicul" onChange={set('vehicul')} type="text" value={v.vehicul} />
        <span className="muted" id="vehicul-ajutor">
          Marca, modelul și anul. La remorci, și marca axei.
        </span>
      </p>
      <p>
        <label htmlFor="piesa">Piesa sau codul</label>
        <textarea aria-describedby="piesa-ajutor" id="piesa" onChange={set('piesa')} rows={3} value={v.piesa} />
        <span className="muted" id="piesa-ajutor">
          Codul de pe piesa veche, dacă îl aveți, și câte bucăți vă trebuie.
        </span>
      </p>
      <p className="actions">
        <a className="btn" href={whatsapp(number, body)}>
          Deschideți în WhatsApp
        </a>
        <a className="btn btn-line" href={mail}>
          Deschideți în e-mail
        </a>
      </p>
      <p className="muted">Mesajul se deschide gata scris. Îl trimiteți dumneavoastră, de acolo.</p>
    </div>
  )
}
