import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Matrix, Profiles, RimSheet } from '@/components/Rims'
import { getGlobal, getRims } from '@/data/site'
import type { Block, Contact, Rim } from '@/types'

const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Sântuhalm 35A, Deva 330004')

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list">
    {items.map((l) => (
      <li key={l}>{joined(l)}</li>
    ))}
  </ul>
)
const Phone: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={c.phone.href}>
      {c.phone.label}
    </a>
  </p>
)
const Mail: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={`mailto:${c.email}`}>
      {c.email}
    </a>
  </p>
)
const Address: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    {c.address.map((l) => (
      <React.Fragment key={l}>
        {joined(l)}
        <br />
      </React.Fragment>
    ))}
  </p>
)

const Render: React.FC<{ block: Block; c: Contact; rims: Rim[] }> = ({ block: b, c, rims }) => {
  switch (b.blockType) {
    case 'profiles':
    case 'matrix':
      return (
        <>
          <div className="intro">
            <h2>{b.title}</h2>
            <p>
              <Md>{b.text}</Md>
            </p>
          </div>
          {b.blockType === 'profiles' ? <Profiles rims={rims} /> : <Matrix rims={rims} />}
        </>
      )
    case 'rims':
      return rims.map((r) => <RimSheet key={r.slug} rim={r} />)
    case 'split':
      return (
        <div className="split">
          <Picture media={b.image} sizes="(min-width: 60rem) 34rem, 100vw" />
          <div>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            <List items={b.list} />
            <p>
              <A className="more" href={b.link.href}>
                {b.link.label}
              </A>
            </p>
          </div>
        </div>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              <h2>{col.title}</h2>
              <Paragraphs text={col.text} />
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
    case 'prose':
      return (
        <div className="prose">
          {b.sections.map((s) => (
            <section data-picture={!!s.image || undefined} id={s.id} key={s.title}>
              <h2>{s.title}</h2>
              <div>
                <Paragraphs text={s.text} />
                {s.list && <List items={s.list} />}
              </div>
              {s.image && <Picture media={s.image} sizes="14rem" />}
            </section>
          ))}
        </div>
      )
    case 'request':
      return (
        <div className="prose">
          <section>
            <h2>{b.title}</h2>
            <List items={b.list} />
          </section>
        </div>
      )
    case 'note':
      return (
        <p className="note">
          <Md>{b.text}</Md>
        </p>
      )
    case 'order':
      return (
        <div className="order">
          <h2>{b.title}</h2>
          <Phone c={c} />
          <Mail c={c} />
          <Buttons actions={[{ label: 'What to send us', href: '/contact#request' }]} />
        </div>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Phone and e-mail</h2>
            <Phone c={c} />
            <Mail c={c} />
          </section>
          <section>
            <h2>Address</h2>
            <p>{c.name}</p>
            <Address c={c} />
            <p>
              <A className="more" href={MAP}>
                Search for the address on Google Maps
              </A>
            </p>
          </section>
          <section>
            <h2>Opening hours</h2>
            <p className="placeholder">
              <strong>To be completed:</strong> opening hours. Please call before you visit.
            </p>
          </section>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, rims] = await Promise.all([getGlobal<Contact>('contact'), getRims()])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.blockType === 'request' ? 'request' : undefined} key={i}>
      <div className="wrap">
        <Render block={b} c={c} rims={rims} />
      </div>
    </div>
  ))
}
