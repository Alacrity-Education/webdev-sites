import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { A } from './Md'
import { mailto } from './Plate'

/** Under every list of products: what to do when the part is not in it, or its price is not. */
export const Ask: React.FC<{ about: string; official: string; models?: boolean }> = async ({ about, official, models }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <div className="band" data-tone="pale">
      <div className="wrap">
        <h2>Nu găsiți piesa?</h2>
        <p className="band-text">{models && 'Lista unui model poate fi incompletă sau goală. '}Sunați ori scrieți-ne. Prețul și disponibilitatea se confirmă înainte de comandă.</p>
        <p className="actions">
          <A className="btn btn-dark" href={c.phone.href}>
            Sunați: {c.phone.label}
          </A>
          <A className="btn btn-line" href={mailto(c.email, about)}>
            Scrieți un e-mail
          </A>
          <A className="btn btn-line" href={official}>
            Catalogul cromix.ro
          </A>
        </p>
      </div>
    </div>
  )
}
