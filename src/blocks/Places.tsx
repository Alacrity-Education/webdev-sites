import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Phones, address and opening hours. `full` adds the form and Facebook. */
export async function Places({ full, ...section }: SectionProps & { full?: boolean }) {
  const c = await getContact()
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="places">
        <div>
          <H className="as-h3">Telefon</H>
          {c.phones.map((p) => (
            <p className="place-phone" key={p.href}>
              <a href={p.href}>{p.label}</a> <span className="muted">{p.kind}</span>
            </p>
          ))}
        </div>
        <div>
          <H className="as-h3">Adresă</H>
          <address>
            {joined(c.address)}, {c.town}
          </address>
          <p>
            <A href={c.map.href}>{c.map.label}</A>
          </p>
          <H className="as-h3 next">E-mail</H>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <div>
          <H className="as-h3">Program de lucru</H>
          <p>{c.hours}</p>
          <p className="muted">Confirmați la telefon înainte de a veni.</p>
          {full && (
            <>
              <H className="as-h3 next">Online</H>
              <p>
                <A href={c.form.href}>{c.form.label}</A>
              </p>
              <p>
                <A href={c.facebook.href}>{c.facebook.label}</A>
              </p>
            </>
          )}
        </div>
      </div>
    </Section>
  )
}
