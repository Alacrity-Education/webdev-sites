import React from 'react'
import { Products, Specials } from '@/components/Lists'
import { A, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RequestList } from '@/components/RequestList'
import { getGlobal } from '@/data/site'
import type { Block, Contact } from '@/types'

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'uses':
      return (
        <>
          <div className="intro">
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
          </div>
          <ul className="tiles">
            {b.items.map((i) => (
              <li key={i.href}>
                <A href={i.href}>
                  <Picture alt="" media={i.image} />
                  <strong>{joined(i.label)}</strong>
                </A>
              </li>
            ))}
          </ul>
          <p>
            <A className="more" href={b.link.href}>
              {b.link.label}
            </A>
          </p>
        </>
      )
    case 'split':
      return (
        <div className="split">
          <div>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            {b.list && (
              <ul className="ticks">
                {b.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
            {b.link && (
              <p>
                <A className="more" href={b.link.href}>
                  {b.link.label}
                </A>
              </p>
            )}
          </div>
          {b.image && <Picture media={b.image} />}
        </div>
      )
    case 'products':
      return (
        <>
          <div className="intro">
            <h2>{b.title}</h2>
            <Paragraphs text={[b.text]} />
          </div>
          <Products level="h3" />
        </>
      )
    case 'specials':
      return <Specials />
    case 'about':
      return (
        <div className="about">
          <div>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
          </div>
          <div>
            <h3>Partenerii noștri</h3>
            <dl>
              {b.partners.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.country}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )
    case 'price':
      return (
        <>
          <h2>{b.title}</h2>
          <div className="columns">
            <section>
              <h3>Sunați</h3>
              <p>
                <a className="big" href={c.phone.href}>
                  {c.phone.label}
                </a>
              </p>
              <p>Departamentul de vânzări</p>
            </section>
            <section>
              <h3>Trimiteți o cerere</h3>
              <p>
                <a className="big" href={`mailto:${c.email}`}>
                  {c.email}
                </a>
              </p>
              <p>
                Puteți alege dimensiunile din <A href="/produse">produse</A> și le trimiteți într-un singur <A href="/contact#cerere">e-mail</A>.
              </p>
            </section>
            <section>
              <h3>Intrați în cont</h3>
              <p>Clienții cu cont văd stocul și prețurile pe quidt.ro.</p>
              <p>
                <A href={c.login}>Autentificare</A>
              </p>
              <p>
                <A href={c.register}>Înregistrare cont</A>
              </p>
            </section>
          </div>
        </>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Vânzări</h2>
            <dl className="lines">
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a className="big" href={c.phone.href}>
                    {c.phone.label}
                  </a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a className="big" href={`mailto:${c.email}`}>
                    {c.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Fax</dt>
                <dd>{c.fax}</dd>
              </div>
            </dl>
          </section>
          <section>
            <h2>Adresă și program</h2>
            <p className="placeholder">
              <strong>De completat:</strong> adresa și programul de lucru. Sunați înainte de a veni.
            </p>
          </section>
          <section>
            <h2>Cont client</h2>
            <p>Stocul și prețurile se văd după autentificare, pe quidt.ro.</p>
            <p>
              <A href={c.login}>Autentificare</A>
            </p>
            <p>
              <A href={c.register}>Înregistrare cont</A>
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
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.blockType === 'request' ? 'cerere' : b.id} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
