import React from 'react'
import { Brands } from '@/components/Brands'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Message } from '@/components/Message'
import { getGlobal } from '@/data/site'
import type { Block, Contact, Offer } from '@/types'

type Props = { block: Block; c: Contact; offer: Offer; home?: boolean }

const Missing: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{children}</Md>
    </p>
  ) : null

const Phone: React.FC<{ c: Contact }> = ({ c }) => (
  <p className="phone">
    <a href={c.phone.href}>{c.phone.label}</a>
  </p>
)

const Render: React.FC<Props> = ({ block: b, c, offer, home }) => {
  switch (b.blockType) {
    case 'brands':
      return (
        <>
          <h2>{b.title}</h2>
          <Brands brands={offer.brands} logos={offer.logos} />
          <Missing>{b.missing}</Missing>
        </>
      )
    case 'groups': {
      const Title = b.title ? 'h3' : 'h2'
      return (
        <>
          {b.title && <h2>{b.title}</h2>}
          <ul className="groups">
            {offer.groups.map((g) => (
              <li id={g.id} key={g.id}>
                <img alt={g.photo.alt} height={g.photo.height} src={g.photo.url} width={g.photo.width} />
                <Title>{g.title}</Title>
                <a href={`/contact#mesaj-${g.id}`}>
                  Cereți o ofertă<span className="sr"> pentru {g.title.toLowerCase()}</span>
                </a>
              </li>
            ))}
          </ul>
          {home && (
            <p className="after">
              <A href="/produse">Produse și parteneri</A>
            </p>
          )}
        </>
      )
    }
    case 'about':
      return (
        <div className="split">
          <section>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            <p>
              <A href={b.link.href}>{b.link.label}</A>
            </p>
          </section>
          <section>
            <h2>Comenzi și oferte</h2>
            <Phone c={c} />
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="muted">Programul de lucru nu este publicat. Sunați înainte de a veni.</p>
          </section>
        </div>
      )
    case 'text':
      return (
        <section className="row">
          <h2>{b.title}</h2>
          <div>
            <Paragraphs text={b.text} />
            <Missing>{b.missing}</Missing>
          </div>
        </section>
      )
    case 'facts':
      return (
        <section className="row">
          <h2>{b.title}</h2>
          <div>
            <dl className="facts">
              {b.items.map((i) => (
                <div key={i.label}>
                  <dt>{i.label}</dt>
                  <dd>
                    <Md>{i.value}</Md>
                  </dd>
                </div>
              ))}
            </dl>
            <Missing>{b.missing}</Missing>
          </div>
        </section>
      )
    case 'placeholder':
      return <Missing>{b.text}</Missing>
    case 'contact':
      return (
        <div className="split">
          <section>
            <h2>Telefon și e-mail</h2>
            <Phone c={c} />
            <p className="mail">
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>Fax: {c.fax}</p>
          </section>
          <section>
            <h2>Sediu</h2>
            <address>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </address>
            <p className="muted">{joined(c.addressNote)}</p>
            <p>
              <A href={c.map}>Căutați adresa pe hartă</A>
            </p>
            <Missing>programul de lucru și confirmarea adresei.</Missing>
          </section>
        </div>
      )
    case 'message':
      return (
        <>
          <h2>Cereți o ofertă</h2>
          <Message email={c.email} groups={offer.groups.map(({ id, title }) => ({ id, title }))} />
        </>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[]; home?: boolean }> = async ({ blocks, home }) => {
  const [c, offer] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Offer>('offer')])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} id={b.blockType === 'message' ? 'mesaj' : b.blockType === 'text' ? b.id : undefined} key={i}>
      <div className="wrap">
        <Render block={b} c={c} home={home} offer={offer} />
      </div>
    </div>
  ))
}
