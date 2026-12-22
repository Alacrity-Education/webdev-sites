import type { Metadata } from 'next'
import React from 'react'
import { Out, PageHead, Tel } from '@/components/Bits'
import { company, pages, shop } from '@/site/company'

export const metadata: Metadata = {
  title: 'Cere ofertă pentru piese sau service',
  description: 'Ofertă pentru piese auto sau reparații la AD Paneuro Pitești: piese 0726 196 051, service 0747 054 530, sau formularul firmei.',
}

export default function Quote() {
  return (
    <>
      <PageHead title="Cere ofertă">
        <p>Căutați o piesă auto sau un service? Sunați, ori completați formularul și vă contactează firma.</p>
      </PageHead>

      <section className="wrap calls">
        <div>
          <h2>Piese auto</h2>
          <p>Piese pentru toate mărcile.</p>
          <Tel className="big" to={company.parts} />
        </div>
        <div>
          <h2>Reparații</h2>
          <p>Mecanică, electrică, tinichigerie, vopsitorie.</p>
          <Tel className="big" to={company.service} />
        </div>
      </section>

      <section className="wrap block">
        <h2>Prin formular</h2>
        <p>
          Formularul este pe site-⁠ul firmei. Vă cere numele, telefonul, adresa de e-⁠mail, marca, modelul, submodelul și anul de
          fabricație, apoi piesa sau lucrarea de care aveți nevoie.
        </p>
        <Out className="button" href={pages.quote}>
          Formularul pentru ofertă
        </Out>
      </section>

      <section className="tint" id="magazin">
        <div className="wrap split">
          <div>
            <h2>Magazin online</h2>
            <p>
              Site-⁠ul firmei trimite la magazinul de piese advira.ro. La <span className="nb">22 decembrie 2026</span> era în mentenanță și
              afișa numai datele de contact.
            </p>
            <Out className="button" href={shop.url}>
              Deschideți advira.ro
            </Out>
          </div>
          <div>
            <h3>Contactele afișate de magazin</h3>
            <ul className="lines">
              {shop.phones.map((p) => (
                <li key={p.show}>
                  <Tel to={p} />
                </li>
              ))}
              {shop.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`}>{e}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
