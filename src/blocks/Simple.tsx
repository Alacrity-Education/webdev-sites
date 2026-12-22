import Link from 'next/link'
import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The office's services, and the kinds of building it works on. */
export const Services: React.FC<
  SectionProps & {
    services: string[]
    fieldsTitle: string
    fields: { label: string; href?: string }[]
    source?: string
  }
> = ({ services, fieldsTitle, fields, source, ...section }) => (
  <Section {...section}>
    <div className="services">
      <ul className="ruled">
        {services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div>
        <h3>{fieldsTitle}</h3>
        <ul className="fields">
          {fields.map((f) => (
            <li key={f.label}>{f.href ? <Link href={f.href}>{f.label}</Link> : f.label}</li>
          ))}
        </ul>
      </div>
    </div>
    {source && (
      <p className="source">
        <Md>{source}</Md>
      </p>
    )}
  </Section>
)

/** Titles on the left, text on the right. */
export const Rows: React.FC<
  SectionProps & {
    items: { title: string; text?: string[]; list?: string[] }[]
    source?: string
    missing?: string
  }
> = ({ items, source, missing, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{i.title}</h3>
          <div className="stack">
            <Paragraphs text={i.text} />
            {i.list && (
              <ul className="bullets">
                {i.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
    {missing && (
      <p className="source">
        <span className="todo">{missing}</span>
      </p>
    )}
    {source && (
      <p className="source">
        <Md>{source}</Md>
      </p>
    )}
  </Section>
)

export const Text: React.FC<SectionProps & { body: string[]; actions?: Action[] }> = ({
  body,
  actions,
  title,
  ...section
}) => (
  <Section {...section}>
    <div className="about">
      {title && <h2>{title}</h2>}
      <div className="stack">
        <Paragraphs text={body} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Company data, as on the official website. */
export async function CompanyData({
  rows,
  certificates,
  certificatesNote,
  source,
  ...section
}: SectionProps & {
  rows: [string, string][]
  certificates: string[]
  certificatesNote: string
  source: string
}) {
  const c = await getCompany()
  return (
    <Section {...section}>
      <div className="data">
        <dl className="facts">
          <div>
            <dt>Company</dt>
            <dd>{c.legalName}</dd>
          </div>
          <div>
            <dt>Place of business</dt>
            <dd>
              {c.street}, {c.city}
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>Fax</dt>
            <dd className="nowrap">{c.fax}</dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="stack">
          <h3>Management system certificates</h3>
          <ul className="bullets">
            {certificates.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>{certificatesNote}</p>
        </div>
      </div>
      <p className="source">
        <Md>{source}</Md>
      </p>
    </Section>
  )
}

export async function ContactDetails({ map, services }: { map: string; services: string[] }) {
  const c = await getCompany()
  return (
    <section className="wrap contact">
      <dl className="contact-list">
        <div>
          <dt>Phone</dt>
          <dd>
            <a className="nowrap" href={`tel:${c.phoneHref}`}>
              {c.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>
            {c.street}
            <br />
            {c.city}
          </dd>
          <dd className="more">
            <A href={map}>Search for the address in Google Maps</A>
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd className="nowrap">{c.fax}</dd>
        </div>
        <div>
          <dt>Opening hours</dt>
          <dd className="more">
            <span className="todo">To be supplied by the office</span> Please phone before you
            visit.
          </dd>
        </div>
      </dl>
      <div className="stack contact-side">
        <h2>What you can ask for</h2>
        <ul className="ruled">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          For an offer, phone or write to <a href={`mailto:${c.email}`}>{c.email}</a>.
        </p>
        <p className="source">
          Contact details and services as on the <A href={c.source}>official website</A>, read on 22
          December 2026.
        </p>
      </div>
    </section>
  )
}
