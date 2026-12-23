import React from 'react'
import type { Range } from '@/types'
import { Crumbs } from './Crumbs'
import { A, joined } from './Md'
import { OrderButtons } from './OrderButtons'
import { Picture } from './Picture'

const LEVELS = Array.from({ length: 13 }, (_, i) => i + 1)

/** A coffee range (photo, taste and packing per item) or a complementary product (lists). */
export const RangePage: React.FC<{ range: Range }> = ({ range: r }) => (
  <>
    <section className="hero hero-bar">
      <div className="wrap range-head">
        <div className="hero-text">
          {r.machines.length > 0 && <Crumbs items={[{ label: 'Pentru office', href: '/pentru-office' }, { label: 'Pentru HoReCa', href: '/pentru-horeca' }].filter((c) => (r.slug.includes('capsule') ? c.href.includes('office') : r.slug.includes('piantagioni') ? c.href.includes('horeca') : true))} />}
          <h1>{joined(r.title)}</h1>
          <p className="lead">{joined(r.lead)}</p>
          <OrderButtons subject={`Comandă: ${r.order}`} />
        </div>
        <Picture media={r.image} priority />
      </div>
    </section>
    <section className="band">
      <div className="wrap stack">
        {r.items && (
          <ul className="cards">
            {r.items.map((i) => (
              <li className="card" key={i.name}>
                <Picture alt="" media={i.image} />
                <h2>{i.name}</h2>
                <p>{joined(i.text)}</p>
                {i.intensity && (
                  <span aria-hidden="true" className="intensity">
                    {LEVELS.map((l) => (
                      <i data-on={l <= i.intensity! || undefined} key={l} />
                    ))}
                  </span>
                )}
                <dl>
                  {i.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{joined(f.value)}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        )}
        {r.lists && (
          <div className="lists">
            {r.lists.map((l) => (
              <section key={l.title}>
                <h2>{l.title}</h2>
                {l.note && <p className="note">{joined(l.note)}</p>}
                <ul>
                  {l.items.map((i) => (
                    <li key={i.name}>
                      <span>{joined(i.name)}</span>
                      {i.code && <span className="code">{joined(i.code)}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
        {r.note && <p className="section-head">{joined(r.note)}</p>}
        <p className="note">Prețurile și disponibilitatea se confirmă la telefon.</p>
        {r.machines.length > 0 && (
          <p>
            Se folosește cu:{' '}
            {r.machines.map((m, i) => (
              <React.Fragment key={m.href}>
                {i > 0 && ', '}
                <A href={m.href}>{m.label}</A>
              </React.Fragment>
            ))}
          </p>
        )}
      </div>
    </section>
  </>
)
