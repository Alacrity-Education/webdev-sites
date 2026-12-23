import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'
import { Map } from './Map'

/** Where the workshop is and how to write to it, beside the map. */
export async function Visit({ title, text, actions }: { title: string; text?: string; actions?: Action[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band tone-pale">
      <div className="wrap visit">
        <div>
          <h2>{title}</h2>
          <address className="lines">
            {c.workshop.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </address>
          <p>
            <a className="mail" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
          {text && <p>{joined(text)}</p>}
          <Buttons actions={actions} />
        </div>
        <Map />
      </div>
    </section>
  )
}
