import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Module = { name: string; units: string; detail?: string; who: string }

/** The five course modules: which units each one is for and who attends. A table on wide screens, stacked on phones. */
export const Modules: React.FC<SectionProps & { items: Module[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <table className="modules">
      <thead>
        <tr>
          <th scope="col">Modul</th>
          <th scope="col">Pentru ce unități</th>
          <th scope="col">Cine participă</th>
        </tr>
      </thead>
      <tbody>
        {items.map((m) => (
          <tr key={m.name}>
            <th scope="row">{joined(m.name)}</th>
            <td>
              <strong>{joined(m.units)}</strong>
              {m.detail && <span>{joined(m.detail)}</span>}
            </td>
            <td data-label="Cine participă">
              <Md>{m.who}</Md>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)

/** Counties served: a list, with or without the map. The map file marks exactly the counties of the home page list. */
export const Counties: React.FC<SectionProps & { items: string[]; map?: boolean; text?: string[]; actions?: Action[] }> = ({ items, map, text, actions, ...section }) => (
  <Section {...section}>
    <div className={map ? 'counties with-map' : 'counties'}>
      {map && (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="Harta României: județele din listă sunt colorate în albastru închis" height={708} loading="lazy" src="/judete.svg" width={1002} />
      )}
      <div>
        <ul className="county-list">
          {items.map((c) => (
            <li key={c}>{joined(c)}</li>
          ))}
        </ul>
        {text && (
          <div className="note">
            <Paragraphs text={text} />
          </div>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** The company's badge beside its statement about the approvals. */
export const Approval: React.FC<{ title: string; id?: string; tone?: 'pale'; text: string[]; missing: string; actions?: Action[] }> = ({ title, id, tone, text, missing, actions }) => (
  <Section id={id} tone={tone}>
    <div className="approval">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="Insigna Best Profi: „Avizat de Ministerul Sănătății și Ministerul Educației, Cercetării, Tineretului și Sportului”"
        height={1461}
        loading="lazy"
        src="/insigna.svg"
        width={1461}
      />
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <p className="placeholder">
          <Md>{missing}</Md>
        </p>
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

type Fact = { label: string; value: string }

/** Labels and values. */
export const Facts: React.FC<SectionProps & { items: Fact[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{joined(f.label)}</dt>
          <dd>
            <Md>{f.value}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)

/** Legal acts: number first, then what each one is about. */
export const Acts: React.FC<SectionProps & { items: { act: string; about: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="acts">
      {items.map((a) => (
        <li key={a.act}>
          <strong>{joined(a.act)}</strong>
          <span>{joined(a.about)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

/** The partners' names, as text. */
export const Names: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  </Section>
)

/** Phone and e-mail, large, at the end of a page. */
export async function Order({ title, text }: { title: string; text: string[] }) {
  const { phone, email } = await getGlobal<Contact>('contact')
  return (
    <section className="order">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <div>
          <p className="phone">
            <a href={tel(phone)}>{phone}</a>
          </p>
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}

/** Everything needed to reach the company. */
export async function ContactCard(section: SectionProps) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <dl className="contact-card">
        <div>
          <dt>Telefon mobil</dt>
          <dd className="phone">
            <a href={tel(c.phone)}>{c.phone}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Punct de lucru</dt>
          <dd>
            {c.address.map((l) => (
              <React.Fragment key={l}>
                {joined(l)}
                <br />
              </React.Fragment>
            ))}
            <A href={c.map.href}>{c.map.label}</A>
          </dd>
        </div>
        <div>
          <dt>Firma</dt>
          <dd>{c.company}</dd>
        </div>
      </dl>
    </Section>
  )
}
