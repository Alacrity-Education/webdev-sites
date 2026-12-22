import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import { Estimate as EstimateForm } from '@/site/Estimate'
import { Finder, FinderShort } from '@/site/Finder'
import type { Action, Contact, Media, Network, Shape } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Fact = { label: string; value: string }
const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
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
)

/** Labels and values. */
export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
  </Section>
)

/** Products: photo on white, name, text. The card leads to its page. */
export const Catalog: React.FC<SectionProps & { items: { title: string; href: string; text: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            {section.title ? <h3>{i.title}</h3> : <h2 className="as-h3">{i.title}</h2>}
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

/** The pieces of a roof, each with its published figures. */
export const Parts: React.FC<SectionProps & { items: { title: string; images: Media[]; facts: Fact[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards parts">
      {items.map((i) => (
        <li className="card" key={i.title}>
          <span className="pair">
            {i.images.map((m) => (
              <Picture key={m.id} media={m} />
            ))}
          </span>
          <h3>{i.title}</h3>
          <FactList items={i.facts} />
        </li>
      ))}
    </ul>
  </Section>
)

/** Photographed colour samples. */
export const Swatches: React.FC<SectionProps & { items: { name: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="swatches">
      {items.map((i) => (
        <li key={i.name}>
          <Picture cover media={i.image} />
          {i.name}
        </li>
      ))}
    </ul>
  </Section>
)

/** A photo beside text. */
export const Split: React.FC<SectionProps & { image: Media; cover?: boolean; /** A square photo, not enlarged past its size. */ small?: boolean; under?: Media; text: string[]; list?: string[]; actions?: Action[] }> = ({ image, cover, small, under, text, list, actions, title, ...section }) => (
  <Section {...section}>
    <div className={small ? 'split split-small' : 'split'}>
      <Picture cover={cover} media={image} />
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        {under && <Picture media={under} />}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Wide, low photos of roofs, never larger than published. */
export const Strips: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <ul className="strips">
      {images.map((m) => (
        <li key={m.id}>
          <Picture cover media={m} />
        </li>
      ))}
    </ul>
  </Section>
)

/** Documents on imcop.ro. */
export const Documents: React.FC<SectionProps & { items: { label: string; href: string; note: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{d.label}</A>
          <span className="muted">{joined(d.note)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

export const Estimate: React.FC<SectionProps & { note: string }> = ({ note, ...section }) => (
  <Section {...section}>
    <EstimateForm />
    <p className="note muted">
      <Md>{note}</Md>
    </p>
  </Section>
)

const network = () => Promise.all([getGlobal<Network>('network'), getGlobal<Shape[]>('map')])

export async function Partners(section: SectionProps) {
  const [{ counties, reps }, shapes] = await network()
  return (
    <Section {...section}>
      <Finder counties={counties} reps={reps} shapes={shapes} />
    </Section>
  )
}

export async function PartnersShort(section: SectionProps) {
  const [{ counties }, shapes] = await network()
  return (
    <Section {...section}>
      <FinderShort counties={counties.map((c) => ({ slug: c.slug, name: c.name, dealers: c.dealers.length }))} shapes={shapes} />
    </Section>
  )
}

/** The five area representatives with their counties. */
export async function Representatives(section: SectionProps) {
  const { reps, counties } = await getGlobal<Network>('network')
  return (
    <Section {...section}>
      <ul className="cards reps">
        {reps.map((r) => (
          <li className="card" key={r.name}>
            <h2 className="as-h3">{r.name}</h2>
            <p>
              <a className="big" href={tel(r.phone)}>
                {r.phone}
              </a>
              <br />
              <a href={`mailto:${r.email}`}>{r.email}</a>
            </p>
            <p>
              {r.counties.map((c, i) => (
                <React.Fragment key={c.slug}>
                  {i > 0 && ', '}
                  <A href={`/parteneri#${c.slug}`}>{joined(c.name)}</A>
                </React.Fragment>
              ))}
            </p>
          </li>
        ))}
        <li className="card">
          <h2 className="as-h3">Alte județe</h2>
          <p>
            <a className="big" href={tel('0264 414 041')}>
              0264 414 041
            </a>
            <br />
            Sediul din Cluj-Napoca
          </p>
          <p>
            {counties
              .filter((c) => c.rep === null)
              .map((c) => c.name)
              .join(', ')}
            : fără reprezentant zonal.
          </p>
        </li>
      </ul>
    </Section>
  )
}

/** The office and the factory. */
export async function Places(section: SectionProps) {
  const { places } = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <ul className="cards places">
        {places.map((p) => (
          <li className="card" id={p.id} key={p.id}>
            {section.title ? <h3>{p.title}</h3> : <h2 className="as-h3">{p.title}</h2>}
            <p>
              {p.lines.map((l) => (
                <React.Fragment key={l}>
                  {joined(l)}
                  <br />
                </React.Fragment>
              ))}
            </p>
            <p>
              Tel./fax:{' '}
              <a className="big" href={tel(p.phone)}>
                {p.phone}
              </a>
            </p>
            <p>
              <A href={p.map}>Caută adresa pe hartă</A>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
