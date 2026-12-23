import Link from 'next/link'
import React from 'react'
import { GroupDrawing } from '@/components/Drawings'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { getGlobal, getGroups } from '@/data/site'
import type { Block, Contact, Fact, Group } from '@/types'

const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>
          <Md>{f.value}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

export const Placeholder: React.FC<{ children: string }> = ({ children }) => (
  <p className="placeholder">
    <strong>De completat:</strong> <Md>{children}</Md>
  </p>
)

/** The three ways to reach the company, with the form it already uses. */
const Offer: React.FC<{ c: Contact }> = ({ c }) => (
  <div className="ways">
    <section>
      <h3>Telefon</h3>
      <p>
        <a className="big" href={c.phone.href}>
          {c.phone.label}
        </a>
      </p>
    </section>
    <section>
      <h3>E-mail</h3>
      <p>
        <a className="big" href={`mailto:${c.email}`}>
          {c.email}
        </a>
      </p>
      <p>
        <A href="/produse">Bifați produsele din listă</A> {joined('și le trimiteți într-un singur mesaj.')}
      </p>
    </section>
    <section>
      <h3>Formular</h3>
      <p>
        <A className="big" href={c.form}>
          Cere ofertă
        </A>
      </p>
      <p>Nume, telefon, e-mail și mesaj. Se deschide pe EmailMeForm.</p>
    </section>
  </div>
)

const Render: React.FC<{ block: Block; c: Contact; groups: Group[] }> = ({ block: b, c, groups }) => {
  switch (b.blockType) {
    case 'text':
      return (
        <div className={b.facts ? 'split' : 'prose'}>
          <div className="prose">
            {b.title && <h2>{joined(b.title)}</h2>}
            <Paragraphs text={b.text} />
            {b.link && (
              <p>
                <A className="more" href={b.link.href}>
                  {b.link.label}
                </A>
              </p>
            )}
          </div>
          {b.facts && <Facts items={b.facts} />}
        </div>
      )
    case 'intro':
      return (
        <div className="intro">
          <h2>{b.title}</h2>
          <Paragraphs text={b.text} />
          <p>
            <A className="more" href={b.link.href}>
              {b.link.label}
            </A>
          </p>
        </div>
      )
    case 'groups':
      return (
        <>
          <h2>{b.title}</h2>
          {b.text && <p>{b.text}</p>}
          <ul className="cards">
            {groups.map((g) => (
              <li key={g.slug}>
                <Link className="card" href={`/produse#${g.slug}`}>
                  <GroupDrawing slug={g.slug} />
                  <h3>{g.title}</h3>
                  <p>{g.short}</p>
                </Link>
              </li>
            ))}
            <li className="card card-ask">
              <h3>Aveți nevoie de o ofertă?</h3>
              <p>
                <a className="big" href={c.phone.href}>
                  {c.phone.label}
                </a>
              </p>
              <p>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </p>
            </li>
          </ul>
        </>
      )
    case 'offer':
      return (
        <>
          <h2>{b.title}</h2>
          <Offer c={c} />
        </>
      )
    case 'banner':
      return (
        <>
          <h2>{b.title}</h2>
          {b.text && (
            <p>
              <Md>{b.text}</Md>
            </p>
          )}
          <a className="banner" href={b.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={b.image.alt} decoding="async" height={b.image.height} loading="lazy" src={b.image.url} width={b.image.width} />
          </a>
          {/* The words of the banner, for screens on which the picture is too small to read. */}
          <div className="banner-text">
            <p>Finanțat de Uniunea Europeană NextGenerationEU</p>
            <p>Guvernul României</p>
            <p>Planul Național de Redresare și Reziliență</p>
            <p>
              <strong>„PNRR: Fonduri pentru România modernă și reformată!”</strong>
            </p>
            <p>
              Website - <A href="https://mfe.gov.ro/pnrr/">https://mfe.gov.ro/pnrr/</A>
            </p>
            <p>
              Facebook - <A href="https://www.facebook.com/PNRROficial">https://www.facebook.com/<wbr />PNRROficial</A>
            </p>
            <p>
              <A href={b.href}>Află mai multe</A>
            </p>
          </div>
          {b.link && (
            <p>
              <A className="more" href={b.link.href}>
                {b.link.label}
              </A>
            </p>
          )}
        </>
      )
    case 'placeholder':
      return <Placeholder>{b.text}</Placeholder>
    case 'contact':
      return (
        <div className="split">
          <div className="prose">
            <h2>Adresa</h2>
            <p>
              <strong>{c.name}</strong>
              <br />
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {joined(l)}
                  <br />
                </React.Fragment>
              ))}
              Fax: {c.fax}
            </p>
            <p>
              <A className="more" href={c.map}>
                Căutați adresa pe hartă
              </A>
            </p>
          </div>
          <div className="prose">
            <h2>Program</h2>
            <Placeholder>programul de lucru. Sunați înainte de a veni.</Placeholder>
          </div>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, groups] = await Promise.all([getGlobal<Contact>('contact'), getGroups()])
  return blocks.map((b, i) => (
    <div className="band" data-tone={b.tone} key={i}>
      <div className="wrap">
        <Render block={b} c={c} groups={groups} />
      </div>
    </div>
  ))
}
