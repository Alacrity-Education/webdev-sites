import React from 'react'
import { Machines, Parts } from '@/components/Machines'
import { A, Ext, joined, Md, Paragraphs } from '@/components/Md'
import { Open } from '@/components/Open'
import { Picture } from '@/components/Picture'
import { mailto, Plate } from '@/components/Plate'
import { getGlobal, getWorks } from '@/data/site'
import type { Block, Contact, Work } from '@/types'

const Cards: React.FC<{ works: Work[] }> = ({ works }) => (
  <ul className="cards">
    {works.map((w) => (
      <li key={w.id}>
        <a href={w.href}>
          <Picture media={w.photo} />
          <span>
            {w.title}
            <Ext />
          </span>
        </a>
      </li>
    ))}
  </ul>
)

const Hours: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <p className="big">{c.hours}</p>
    <p>
      <Open />
    </p>
    <p>Sunați înainte de a veni.</p>
  </>
)

const Render: React.FC<{ block: Block; c: Contact; works: Work[] }> = ({ block: b, c, works }) => {
  switch (b.blockType) {
    case 'machines':
      return <Machines />
    case 'parts':
      return <Parts />
    case 'works':
      if (b.ids)
        return (
          <>
            <Cards works={b.ids.map((i) => works.find((w) => w.id === i)!)} />
            {b.link && (
              <p className="after">
                <A className="btn btn-dark" href={b.link.href}>
                  {b.link.label}
                </A>
              </p>
            )}
          </>
        )
      return [...new Set(works.map((w) => w.group))].map((g) => (
        <section className="work-group" key={g}>
          <h3>{g}</h3>
          <Cards works={works.filter((w) => w.group === g)} />
        </section>
      ))
    case 'offer':
      return (
        <div className="offer">
          <Plate />
          <div>
            <ul className="dots">
              <li>Denumirea piesei și codul ei, dacă îl știți.</li>
              <li>Datele utilajului: denumire, model, serii.</li>
              <li>Numele și telefonul dumneavoastră.</li>
            </ul>
            <p className="actions">
              <A className="btn btn-dark" href={c.phone.href}>
                Sunați: {c.phone.label}
              </A>
              <A className="btn btn-line" href={mailto(c.email)}>
                Scrieți un e-mail
              </A>
              <A className="btn btn-line" href={c.form}>
                Formular de cerere
              </A>
            </p>
            <p>E-mailul se deschide cu lista de mai sus deja scrisă; completați ce știți.</p>
          </div>
        </div>
      )
    case 'where':
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h3>Telefon</h3>
            <p>
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
            </p>
            {b.blockType === 'contact' && <p>Fax: {c.fax.label}</p>}
            <h3>E-mail</h3>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </section>
          <section>
            <h3>Adresa</h3>
            {c.address.map((l, i) => (
              <p className={i ? undefined : 'big'} key={l}>
                {joined(l)}
              </p>
            ))}
            <p>
              <A href={c.map}>Vedeți pe hartă</A>
            </p>
          </section>
          <section>
            <h3>Program</h3>
            <Hours c={c} />
          </section>
          {b.blockType === 'contact' && (
            <section className="wide">
              <h3>Date de facturare</h3>
              <dl className="facts">
                {[
                  ['Firma', c.name],
                  ['CUI', c.cui],
                  ['Registrul Comerțului', c.registration],
                  ['Banca', c.bank],
                  ['IBAN', c.iban],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              <h3>{col.title}</h3>
              <Paragraphs text={col.text} />
              {col.list && (
                <ul className="dots">
                  {col.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )
    case 'names':
      return (
        <ul className="names">
          {b.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )
    case 'links':
      return (
        <ul className="link-list">
          {b.links.map((l) => (
            <li key={l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
      )
    case 'placeholder':
      return null
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, works] = await Promise.all([getGlobal<Contact>('contact'), getWorks()])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        {b.blockType === 'placeholder' ? (
          <p className="placeholder">
            <strong>De completat:</strong> <Md>{b.text!}</Md>
          </p>
        ) : (
          <>
            {b.title && <h2>{joined(b.title)}</h2>}
            {b.text && (
              <p className="band-text">
                <Md>{b.text}</Md>
              </p>
            )}
            <Render block={b} c={c} works={works} />
          </>
        )}
      </div>
    </div>
  ))
}
