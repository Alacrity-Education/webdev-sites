import Link from 'next/link'
import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Tooth } from '@/components/Tooth'
import { getServices } from '@/data/site'

/** The page with every service, in the order of the row of teeth on the front page. */
export const Services: React.FC = async () => {
  const services = await getServices()
  return (
    <div className="wrap services">
      <nav aria-label="Pe această pagină" className="jump">
        <ul>
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.short}</a>
            </li>
          ))}
        </ul>
      </nav>
      {services.map((s) => (
        <section className="service" id={s.id} key={s.id}>
          <Tooth kind={s.tooth} />
          <div className="stack">
            <h2>{s.title}</h2>
            <Paragraphs text={s.text} />
            {s.lists && (
              <div className="pair">
                {s.lists.map((l) => (
                  <div key={l.title}>
                    <h3>{l.title}</h3>
                    <ul className="dots">
                      {l.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            <p>
              <Link href={s.prices.href}>{s.prices.label}</Link>
            </p>
          </div>
        </section>
      ))}
    </div>
  )
}
