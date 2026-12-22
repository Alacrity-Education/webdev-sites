import React from 'react'
import { Categories } from '@/components/Categories'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RequestList } from '@/components/RequestList'
import { getGlobal } from '@/data/site'
import type { Block, Contact } from '@/types'

const OFFICIAL_FORM = 'https://messystech.ro/contact.php'
const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Bloc R10, Șoseaua Virtuții 22, București')

const Phones: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    {c.phones.map((p) => (
      <p key={p.href}>
        <a className="big" href={p.href}>
          {p.label}
        </a>
        {p.fax && <span className="muted"> telefon și fax</span>}
      </p>
    ))}
  </>
)

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'categories':
      return (
        <>
          <div className="find">
            <div>
              <h2>{b.title}</h2>
              <p>
                <Md>{b.text}</Md>
              </p>
            </div>
            <form action="/produse" className="search" role="search">
              <label htmlFor="q">Căutați în produse</label>
              <div>
                <input autoComplete="off" id="q" name="q" placeholder="de exemplu: presostat" type="search" />
                <button className="btn" type="submit">
                  Căutați
                </button>
              </div>
            </form>
          </div>
          <Categories />
        </>
      )
    case 'photos':
      return (
        <>
          <h2>{b.title}</h2>
          <ul className="photos">
            {b.items.map((i) => (
              <li key={i.href}>
                <A href={i.href}>
                  <Picture media={i.image} />
                  <span>{i.label}</span>
                </A>
              </li>
            ))}
          </ul>
        </>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              <h2>{col.title}</h2>
              <Paragraphs text={col.text} />
              {col.list && (
                <ul className="dots">
                  {col.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
              {col.link && (
                <p>
                  <A className="more" href={col.link.href}>
                    {col.link.label}
                  </A>
                </p>
              )}
            </section>
          ))}
        </div>
      )
    case 'facts':
      return (
        <>
          <h2>{b.title}</h2>
          <dl className="facts">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{joined(f.value)}</dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'placeholder':
      return (
        <p className="placeholder">
          <strong>De completat:</strong> <Md>{b.text}</Md>
        </p>
      )
    case 'order':
      return (
        <>
          <h2>{b.title}</h2>
          <div className="columns">
            <section>
              <h3>Sunați</h3>
              <Phones c={c} />
            </section>
            <section>
              <h3>Scrieți</h3>
              <p>
                <a className="big" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </p>
              <p>
                Puteți <A href="/produse">alege produsele din listă</A> și le trimiteți într-un singur <A href="/contact#cerere">e-mail</A>.
              </p>
            </section>
            <section>
              <h3>Adresa</h3>
              {c.address.map((l) => (
                <p key={l}>{joined(l)}</p>
              ))}
            </section>
          </div>
        </>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon</h2>
            <Phones c={c} />
            <p className="muted">
              În antetul site-ului oficial apar și numerele <a href="tel:+40214441435">021 444 14 35</a> și <a href="tel:+40217775953">021 777 59 53</a> (de confirmat).
            </p>
            <h2>E-mail</h2>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </section>
          <section>
            <h2>Adresa</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={MAP}>Vedeți pe hartă</A>
            </p>
            <h2>Program</h2>
            <p className="placeholder">
              <strong>De completat:</strong> programul de lucru. Sunați înainte de a veni.
            </p>
          </section>
          <section>
            <h2>Formular</h2>
            <p>Pe site-ul oficial, cererile trimise prin formular primesc răspuns în cel mult 24 de ore. Cele trimise vinerea după ora 12:00 primesc răspuns cel mai târziu luni.</p>
            <p>
              <A href={OFFICIAL_FORM}>Formularul de pe messystech.ro</A>
            </p>
            <h2>Date de identificare</h2>
            <p>
              {c.name}
              <br />
              Registrul Comerțului: {c.registration}
              <br />
              CUI: {c.cui.replace(' ', '\u00a0')}
            </p>
          </section>
        </div>
      )
    case 'request':
      return (
        <>
          <h2>Cererea dumneavoastră</h2>
          <RequestList email={c.email} />
        </>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.blockType === 'request' ? 'pale' : b.tone} id={b.blockType === 'request' ? 'cerere' : undefined} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
