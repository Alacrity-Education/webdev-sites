import React from 'react'
import { A, joined, List, Md, More, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getContact, getProjects } from '@/data/site'
import type { Block, Contact, Lang, Project } from '@/types'

const T = {
  ro: {
    call: 'Sunați', write: 'Scrieți', visit: 'Adresa', map: 'Vedeți pe hartă', phone: 'Telefon', technical: 'serviciul tehnic', mail: 'E-mail',
    hours: 'Program', days: 'Luni–vineri, 9:00–17:00.', confirm: 'Sunați înainte de a veni.', always: 'Întrebați la telefon dacă linia de asistență de 24 de ore este activă.', firm: 'Date de identificare', reg: 'Registrul Comerțului',
    todo: 'De completat:', offer: 'Pentru oferte și comenzi', service: 'Pentru intervenții la generatoare',
  },
  en: {
    call: 'Call', write: 'Write', visit: 'Address', map: 'See it on the map', phone: 'Telephone', technical: 'technical service', mail: 'E-mail',
    hours: 'Opening hours', days: 'Monday to Friday, 9:00–17:00.', confirm: 'Please call before you come.', always: 'Please ask by phone whether the 24-hour assistance line is active.', firm: 'Company details', reg: 'Trade Register',
    todo: 'To be completed:', offer: 'For offers and orders', service: 'For work on generators',
  },
}

type Props = { block: Block; lang: Lang; c: Contact; projects: Project[] }

const Address: React.FC<{ c: Contact; lang: Lang }> = ({ c, lang }) => (
  <>
    {c.address.map((l) => (
      <p key={l}>{joined(l)}</p>
    ))}
    <p>
      <A className="more" href={c.map} lang={lang}>
        {T[lang].map}
      </A>
    </p>
  </>
)
const Mail: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={`mailto:${c.email}`}>
      {c.email}
    </a>
  </p>
)

const Body: React.FC<Props> = ({ block: b, lang, c, projects }) => {
  const t = T[lang]
  switch (b.blockType) {
    case 'services':
      return (
        <ul className="services">
          {b.items.map((i) => (
            <li key={i.label}>
              <a href={i.href}>
                <h3>{i.label}</h3>
                <strong>{joined(i.value)}</strong>
                <span>{joined(i.text)}</span>
              </a>
            </li>
          ))}
        </ul>
      )
    case 'countries':
      return (
        <ul className="countries">
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case 'projects':
      return (
        <ul className="projects">
          {b.pick.map((id) => projects.find((p) => p.id === id)!).map((p) => {
            const x = p[lang]
            return (
              <li key={p.id}>
                <Picture lang={lang} media={p.image} />
                <div>
                  <p className="place">{x.place}</p>
                  <h3>{joined(x.title)}</h3>
                  {b.full && (
                    <>
                      {x.client && <p className="client">{x.client}</p>}
                      {x.text && <p>{joined(x.text)}</p>}
                      <List items={x.list} lang={lang} />
                    </>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.items.map((s) => (
            <section id={s.id} key={s.title}>
              {b.title ? <h3>{s.title}</h3> : <h2>{s.title}</h2>}
              <Paragraphs lang={lang} text={s.text} />
              <List items={s.list} lang={lang} />
              <More lang={lang} links={s.links} />
            </section>
          ))}
        </div>
      )
    case 'table':
      return (
        <>
          <table>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r.join()}>
                  {r.map((v, i) => (
                    <td key={i}>{joined(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.note && (
            <p className="note">
              <Md lang={lang}>{b.note}</Md>
            </p>
          )}
        </>
      )
    case 'photos':
      return (
        <ul className="photos">
          {b.items.map((m) => (
            <li key={m.id}>
              <Picture lang={lang} media={m} />
            </li>
          ))}
        </ul>
      )
    case 'placeholder':
      return (
        <div className="placeholder">
          <strong>{t.todo}</strong>
          <List items={b.items} lang={lang} />
        </div>
      )
    case 'offer':
      return (
        <div className="columns">
          <section>
            <h3>{t.call}</h3>
            <p>
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
            </p>
            <p>
              {t.days} {t.confirm}
            </p>
          </section>
          <section>
            <h3>{t.write}</h3>
            <Mail c={c} />
          </section>
          <section>
            <h3>{t.visit}</h3>
            <Address c={c} lang={lang} />
          </section>
        </div>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>{t.phone}</h2>
            <p>
              {t.offer}
              <br />
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
            </p>
            <p>
              {t.service}
              <br />
              <a className="big" href={c.technical.href}>
                {c.technical.label}
              </a>
            </p>
            <p>Fax {c.fax}</p>
          </section>
          <section>
            <h2>{t.mail}</h2>
            <Mail c={c} />
            <h2>{t.hours}</h2>
            <p>
              {t.days} {t.confirm}
            </p>
            <p>{t.always}</p>
          </section>
          <section>
            <h2>{t.visit}</h2>
            <Address c={c} lang={lang} />
            <h2>{t.firm}</h2>
            <p>
              {c.name}
              <br />
              {t.reg}: {c.registration}
            </p>
          </section>
        </div>
      )
    default:
      return null
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = async ({ blocks, lang }) => {
  const [c, projects] = await Promise.all([getContact(lang), getProjects()])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={'tone' in b ? b.tone : undefined} id={b.id} key={i}>
      {b.blockType === 'feature' ? (
        <div className="wrap feature" data-flip={b.flip || undefined}>
          <figure>
            <Picture lang={lang} media={b.image} />
            {b.caption && <figcaption>{b.caption}</figcaption>}
          </figure>
          <div>
            <h2>{b.title}</h2>
            <Paragraphs lang={lang} text={b.text} />
            <List items={b.list} lang={lang} />
            <More lang={lang} links={b.links} />
          </div>
        </div>
      ) : (
        <div className="wrap">
          {b.title && (
            <div className="band-head">
              <h2>{b.title}</h2>
              <Paragraphs lang={lang} text={b.text} />
            </div>
          )}
          <Body block={b} c={c} lang={lang} projects={projects} />
          {b.links && (
            <div className="after">
              <More lang={lang} links={b.links} />
            </div>
          )}
        </div>
      )}
    </div>
  ))
}
