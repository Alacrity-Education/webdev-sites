import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'

type Route = { title: string; text: string[]; actions?: Action[]; phones?: boolean }

/** The ways to ask for an offer. */
export async function Routes({ routes }: { routes: Route[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band">
      <ul className="wrap routes">
        {routes.map((r, i) => (
          <li key={r.title}>
            <h2>{joined(r.title)}</h2>
            <Paragraphs text={r.text} />
            {r.phones && <Phones phones={c.phones} />}
            <Buttons actions={r.actions} quiet={i > 0} />
          </li>
        ))}
      </ul>
    </section>
  )
}
