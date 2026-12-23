import React from 'react'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { Buttons, joined } from './Md'

/** Phone and e-mail at the end of every page except Contact. */
export async function ContactBand() {
  const c = await getGlobal<{ title: string; text: string; actions: Action[] }>('contact')
  return (
    <section className="contact-band">
      <div className="wrap">
        <div>
          <h2>{c.title}</h2>
          <p>{joined(c.text)}</p>
        </div>
        <Buttons actions={c.actions} />
      </div>
    </section>
  )
}
