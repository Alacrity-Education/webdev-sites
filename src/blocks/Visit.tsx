import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'
import { Sketch } from './Sketch'

/** The three ways to buy, beside the sketch of the road to the depot. */
export const Visit = async (section: SectionProps) => {
  const c = await getContact()
  return (
    <Section {...section}>
      <div className="visit">
        <dl>
          <div>
            <dt>La telefon</dt>
            <dd>
              <a className="visit-big" href={c.mobileHref}>
                {c.mobile}
              </a>
              <p>7 zile din 7, 24 de ore pe zi</p>
            </dd>
          </div>
          <div>
            <dt>Prin e-mail</dt>
            <dd>
              <a className="visit-big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
              <p>Scrieți ce produse vă trebuie și în ce cantitate.</p>
            </dd>
          </div>
          <div>
            <dt>La depozit</dt>
            <dd>
              <p>
                <strong>{joined(c.address)}</strong>
              </p>
              <p>
                {c.hours.map((h) => (
                  <React.Fragment key={h.days}>
                    {h.days}: {h.time}
                    <br />
                  </React.Fragment>
                ))}
                {c.callFirst}
              </p>
            </dd>
          </div>
        </dl>
        <figure>
          <Sketch />
          <figcaption>
            Schiță, nu este la scară. <A href="/contact#harta">Cum ajungeți la depozit</A>
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
