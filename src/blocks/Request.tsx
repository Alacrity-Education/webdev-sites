import React from 'react'
import { Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { RequestList } from './RequestList'

/** /cere-oferta: the list, and the other ways to ask. */
export async function Request() {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band band-first">
      <div className="wrap shop">
        <RequestList email={c.email} whatsapp={c.whatsappHref} />
        <aside className="shop-side ways">
          <h2>La telefon</h2>
          <p>
            <Md>{`[${c.phone}](${c.phoneHref})`}</Md>
          </p>
          <p>
            {c.hours.map((h) => (
              <React.Fragment key={h.days}>
                {h.days}: {h.time}
                <br />
              </React.Fragment>
            ))}
            {c.hoursNote}
          </p>
          <h2>Cu formular</h2>
          <p>
            <Md>{`Pentru un deviz sau o listă în fișier, folosiți [formularul firmei](${c.form}).`}</Md>
          </p>
        </aside>
      </div>
    </section>
  )
}
