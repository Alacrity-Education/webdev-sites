import Link from 'next/link'
import React from 'react'
import { Source } from '@/blocks/Section'
import { getClinic, serviceHref } from '@/data/site'
import type { Group, Service } from '@/types'
import { Hero } from './Hero'
import { A, joined, Paragraphs } from './Md'
import { Phones } from './Phones'

export const ServicePage: React.FC<{ group: Group; service: Service }> = async ({ group, service }) => {
  const { checked } = await getClinic()
  const others = group.services.filter((s) => s !== service)
  return (
    <>
      <Hero hero={{ title: service.title, lead: service.lead }}>
        <nav aria-label="Unde vă aflați" className="trail">
          <Link href="/servicii">Servicii oferite</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/servicii#${group.slug}`}>{group.name}</Link>
        </nav>
      </Hero>
      <section className="band">
        <div className="wrap article">
          <aside className="aside">
            {service.facts.length > 0 && (
              <div>
                <h2>Pe scurt</h2>
                <dl className="short">
                  {service.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{joined(f.text)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div>
              <h2>Consultație cu programare</h2>
              <Phones />
              <p className="actions">
                <Link className="btn" href="/contact#programare">
                  Cum vă programați
                </Link>
              </p>
            </div>
          </aside>
          <div className="prose">
            {service.sections.map((s) => (
              <section className="stack" key={s.title}>
                <h2>{s.title}</h2>
                <Paragraphs text={s.text} />
              </section>
            ))}
            <Source>
              Text de pe <A href={service.source}>pagina oficială</A>, prescurtat, citit la {checked}. Sunt informații generale; ce vi se
              potrivește stabiliți cu medicul, la consultație.
            </Source>
          </div>
        </div>
      </section>
      <section className="band pale">
        <div className="wrap">
          <h2>Alte servicii: {group.name}</h2>
          <ul className="links">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
