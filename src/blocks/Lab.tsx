import React from 'react'
import { CaseList } from '@/components/CaseList'
import { DiplomaGrid } from '@/components/DiplomaGrid'
import { MapFrame } from '@/components/MapFrame'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { TeethRow } from '@/components/TeethRow'
import { getCases, getCompany, getGlobal } from '@/data/site'
import type { Diplomas, Offer, ShownPhoto } from '@/types'
import { Section, type SectionProps } from './Section'

/** Delivery times of the milling centre, after the steps for sending a file. */
export const Times: React.FC<SectionProps & { list?: string[] }> = async ({ list, ...section }) => {
  const { times } = await getGlobal<Offer>('offer')
  return (
    <Section {...section}>
      {list && (
        <ol className="steps">
          {list.map((l, i) => (
            <li key={i}>
              <Md>{l}</Md>
            </li>
          ))}
        </ol>
      )}
      <dl className="times">
        {times.map((t) => (
          <div key={t.what}>
            <dt>{joined(t.what)}</dt>
            <dd>
              {joined(t.when)}
              {t.note && <span>{t.note}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export const Prices: React.FC<SectionProps & { notes: string[] }> = async ({ notes, ...section }) => {
  const { groups } = await getGlobal<Offer>('offer')
  const price = (p: string) => (p ? `${p} €` : <><span aria-hidden="true">–</span><span className="sr">fără preț în ofertă</span></>)
  return (
    <Section {...section}>
      {groups.map((g) => (
        <table className="prices" key={g.title}>
          <thead>
            <tr>
              <th scope="col">{g.title}</th>
              <th scope="col">Din STL</th>
              <th scope="col">Pe model</th>
            </tr>
          </thead>
          <tbody>
            {g.rows.map(([name, stl, model]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{price(stl)}</td>
                <td>{price(model)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
      <ul className="bullets">
        {notes.map((n, i) => (
          <li key={i}>
            <Md>{n}</Md>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** What the laboratory makes, beside one photo of its work. */
export const Makes: React.FC<{ title: string; items: string[]; photo: ShownPhoto; caption: string; note: string }> = ({ title, items, photo, caption, note }) => (
  <section className="band pale">
    <div className="wrap split">
      <div className="flow">
        <h2>{title}</h2>
        <ul className="rows">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <p>
          <Md>{note}</Md>
        </p>
      </div>
      <figure>
        <Photo photo={photo} />
        <figcaption>
          <Md>{caption}</Md>
        </figcaption>
      </figure>
    </div>
  </section>
)

export const Story: React.FC<{ photo: ShownPhoto; text: string[]; missing: string; source: string }> = ({ photo, text, missing, source }) => (
  <section className="band">
    <div className="wrap story">
      <Photo eager photo={photo} />
      <div className="flow">
        <div className="stack">
          <Paragraphs text={text} />
        </div>
        <p className="placeholder">
          <strong>De completat:</strong> {missing}
        </p>
        <p className="source">
          <Md>{source}</Md>
        </p>
      </div>
    </div>
  </section>
)

/** A few cases on the front page: the last photo of each. */
export const CaseCards: React.FC<SectionProps & { show: number[] }> = async ({ show, ...section }) => {
  const { base, cases } = await getCases()
  return (
    <Section {...section} wide>
      <ul className="cards">
        {show
          .map((n) => cases.find((c) => c.n === n)!)
          .map((c) => (
            <li key={c.n}>
              <Photo photo={{ src: base + c.photos.at(-1)!.file, alt: `Cazul ${c.n}, după`, width: 1200, height: 678 }}>
                <span className="photo-gone">Fotografia nu s-a încărcat</span>
              </Photo>
              <TeethRow teeth={c.teeth} />
              <h3>
                <A href={`/cazuistica#caz-${c.n}`}>{joined(c.title)}</A>
              </h3>
            </li>
          ))}
      </ul>
    </Section>
  )
}

export const Cases: React.FC = async () => {
  const { base, cases } = await getCases()
  return (
    <section className="band">
      <div className="wrap">
        <CaseList base={base} cases={cases} />
        <p className="source">
          Titlurile și fotografiile sunt de pe <A href={`${base}cazuri.html`}>pagina oficială „Cazuistică”</A>, citită la 23 decembrie 2026.
        </p>
      </div>
    </section>
  )
}

export const DiplomaGroups: React.FC = async () => {
  const { base, groups } = await getGlobal<Diplomas>('diplomas')
  return (
    <>
      {groups.map((g, i) => (
        <section className={i % 2 ? 'band pale' : 'band'} id={g.id} key={g.id}>
          <div className="wrap flow">
            <h2>{g.title}</h2>
            <DiplomaGrid base={base} items={g.items} />
            {i === groups.length - 1 && (
              <p className="source">
                Documentele sunt de pe <A href={`${base}diplome.html`}>pagina oficială „Diplome și certificări”</A>, citită la 23 decembrie 2026. Datele sunt cele scrise pe ele.
              </p>
            )}
          </div>
        </section>
      ))}
    </>
  )
}

const Details: React.FC = async () => {
  const { phones, email, sinter, facebook } = await getCompany()
  return (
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
        <dt>Fișiere STL</dt>
        <dd>
          <a href={`mailto:${sinter}`}>{sinter}</a>
        </dd>
      </div>
      <div>
        <dt>Facebook</dt>
        <dd>
          <A href={facebook}>laboratorconstanta</A>
        </dd>
      </div>
    </dl>
  )
}

const Place: React.FC = async () => {
  const { address, map } = await getCompany()
  return (
    <>
      <address>
        {joined(address.street)}
        <br />
        {address.town}
      </address>
      <div className="actions">
        <A className="btn btn-line" href={`https://www.google.com/maps/dir/?api=1&destination=${map.lat}%2C${map.lng}`}>
          Traseu
        </A>
        <MapFrame lat={map.lat} lng={map.lng} title={`${address.street}, ${address.town}`} />
      </div>
    </>
  )
}

/** The end of the front page. */
export const Reach: React.FC<{ title: string }> = ({ title }) => (
  <section className="band">
    <div className="wrap split">
      <div className="flow">
        <h2>{title}</h2>
        <Details />
      </div>
      <div className="stack">
        <h2>Unde suntem</h2>
        <Place />
      </div>
    </div>
  </section>
)

/** Everything from the official contact page. Its form stays there. */
export const Contact: React.FC = async () => {
  const { official, checked } = await getCompany()
  return (
    <section className="band">
      <div className="wrap split">
        <div className="flow">
          <Details />
          <p>
            Formularul de mesaje este pe <A href={official.contact}>pagina oficială de contact</A>.
          </p>
          <p className="placeholder">
            <strong>De completat:</strong> programul de lucru. Site-ul oficial nu îl publică; sunați înainte să veniți.
          </p>
        </div>
        <div className="stack">
          <h2>Adresă</h2>
          <Place />
          <p className="source">Harta marchează clădirea cu nr.&nbsp;68, după OpenStreetMap. Datele de contact sunt cele de pe site-ul oficial la {joined(checked)}.</p>
        </div>
      </div>
    </section>
  )
}
