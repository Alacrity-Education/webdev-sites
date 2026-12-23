import React from 'react'
import { Bar, inDays, Stages } from '@/components/Days'
import { Figure, Figures } from '@/components/Figure'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { getCompany, getMaterials, getOffer } from '@/data/site'
import type { Material } from '@/types'
import { Section, type SectionProps } from './Section'

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="bullets">
    {items.map((t) => (
      <li key={t}>
        <Md>{t}</Md>
      </li>
    ))}
  </ul>
)

/** Stands above every table of terms. */
const Confirm: React.FC = async () => {
  const { phones } = await getCompany()
  return (
    <p className="prose">
      <strong>Confirmați termenul la telefon înainte de a trimite lucrarea:</strong>{' '}
      <A href={`tel:${phones[0]}`}>{phones[0]!}</A> sau <A href={`tel:${phones[1]}`}>{phones[1]!}</A>.
    </p>
  )
}

/** The kinds of work, one row each, on the front page. */
export const Works: React.FC<SectionProps & { items: { title: string; text: string; href: string; photo: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {items.map((w) => (
        <li key={w.title}>
          <Figure caption={false} photo={w.photo} />
          <div>
            <h3>
              <A href={w.href}>{w.title}</A>
            </h3>
            <p>{joined(w.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Text, a list and photos in the order in which the laboratory tells them. */
type Part = { title?: string; id?: string; text?: string[]; steps?: string[]; items?: string[]; photos?: string[] }
export const Article: React.FC<SectionProps & { parts: Part[]; captions?: boolean }> = ({ parts, captions, ...section }) => (
  <Section {...section}>
    {parts.map((p, i) => (
      <div className="stack part" id={p.id} key={i}>
        {p.title && <h3>{joined(p.title)}</h3>}
        {p.text && (
          <div className="prose stack">
            <Paragraphs text={p.text} />
          </div>
        )}
        {p.steps && (
          <ol className="steps">
            {p.steps.map((s) => (
              <li key={s}>
                <Md>{s}</Md>
              </li>
            ))}
          </ol>
        )}
        {p.items && <Bullets items={p.items} />}
        {p.photos && <Figures caption={captions} photos={p.photos} />}
      </div>
    ))}
  </Section>
)

/** Front page: only the terms of the fixed works and the short ones. */
export const TermsShort: React.FC<SectionProps> = async (section) => {
  const { note, fixed, short } = await getOffer()
  return (
    <Section {...section}>
      <Confirm />
      <div className="terms">
        {fixed.times.map((t) => (
          <Bar key={t.label} label={`${fixed.title}, ${t.label}`} parts={t.parts} />
        ))}
        <Bar label={short.items.join(', ').replaceAll('Gutiere', 'gutiere')} parts={[{ label: 'pentru oricare dintre ele', days: short.days }]} />
      </div>
      <p className="note">{joined(note)}</p>
    </Section>
  )
}

/** The laboratory's whole table of works and terms. */
export const Terms: React.FC<SectionProps> = async (section) => {
  const { note, fixed, short, staged } = await getOffer()
  return (
    <Section {...section} wide>
      <Confirm />
      <p className="note">{joined(note)}</p>
      <div className="term-group">
        <h3>{fixed.title}</h3>
        <div className="kinds">
          {fixed.groups.map((g) => (
            <div key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>
                    <Md>{i}</Md>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="terms two">
          {fixed.times.map((t) => (
            <Bar key={t.label} label={t.label} parts={t.parts} />
          ))}
        </div>
      </div>
      <div className="term-group short">
        <h3>În {joined(inDays(short.days))}</h3>
        <ul className="rows">
          {short.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      <div className="staged">
        {staged.map((s) => (
          <div className="term-group" key={s.id}>
            <h3>{s.title}</h3>
            <ul className="bullets">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <Stages stages={s.stages} />
          </div>
        ))}
      </div>
    </Section>
  )
}

const MaterialIndex: React.FC<{ base: string }> = async ({ base }) => (
  <div className="kinds">
    {(await getMaterials()).groups.map((g) => (
      <div key={g.title}>
        <h3>{g.title}</h3>
        <ul>
          {g.materials.map((m) => (
            <li key={m.id}>
              <A href={`${base}#${m.id}`}>{m.name}</A><span>, {[m.maker, m.type].filter(Boolean).join(', ')}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)

export const MaterialsShort: React.FC<SectionProps> = (section) => (
  <Section {...section} wide>
    <MaterialIndex base="/materiale" />
  </Section>
)

const MaterialText: React.FC<{ m: Material }> = ({ m }) => (
  <article className="material" id={m.id}>
    <div>
      <h3>{m.name}</h3>
      <p className="note">
        {m.maker}
        {m.type && `, ${m.type}`}
      </p>
    </div>
    <div className="stack">
      <Paragraphs text={m.text} />
      {m.items && <Bullets items={m.items} />}
      {m.photo && <Figure photo={m.photo} />}
      <Paragraphs text={m.after} />
    </div>
  </article>
)

export const MaterialList: React.FC = async () => (
  <>
    <section className="band pale">
      <div className="wrap">
        <h2 className="sr">Lista materialelor</h2>
        <MaterialIndex base="" />
      </div>
    </section>
    {(await getMaterials()).groups.map((g) => (
      <section className="band" key={g.title}>
        <div className="wrap">
          <h2>{g.title}</h2>
          {g.materials.map((m) => (
            <MaterialText key={m.id} m={m} />
          ))}
        </div>
      </section>
    ))}
  </>
)

export const Album: React.FC<{ groups: { title: string; text?: string[]; even?: boolean; large?: boolean; photos: string[] }[] }> = ({ groups }) => (
  <>
    {groups.map((g, i) => (
      <section className={i % 2 ? 'band pale' : 'band'} key={g.title}>
        <div className="wrap flow">
          <h2>{joined(g.title)}</h2>
          {g.text && (
            <div className="prose stack">
              <Paragraphs text={g.text} />
            </div>
          )}
          <Figures even={g.even} large={g.large} photos={g.photos} />
        </div>
      </section>
    ))}
  </>
)

/** The courier's line, then every way to reach the laboratory. */
export const Contact: React.FC<SectionProps> = async (section) => {
  const { phones, email, address, map, hours, courier } = await getCompany()
  return (
    <Section {...section}>
      <p className="courier">{courier}</p>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd className="phones">
            {phones.map((p) => (
              <A href={`tel:${p}`} key={p}>
                {p}
              </A>
            ))}
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {joined(address.street)}, {address.town}
            <br />
            <A href={map}>Căutați strada pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            {joined(hours)}
            <br />
            Sunați înainte de a veni, ca să confirmați programul.
          </dd>
        </div>
      </dl>
    </Section>
  )
}
