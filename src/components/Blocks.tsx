import { Fragment, type ReactNode } from 'react'

import { company, photosOf, products, quotes } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Block, Piece } from '@/lib/types'
import { MapFrame } from './MapFrame'
import { Photo } from './Photo'
import { Photos } from './Photos'
import { Stone } from './Stone'
import { Actions, Inline, Paragraphs, SmartLink } from './Text'

type Of<K extends Block['blockType']> = Extract<Block, { blockType: K }> & { lang: Lang }

const Section = ({ title, id, pale, children }: { title?: string; id?: string; pale?: boolean; children: ReactNode }) => (
  <section id={id} className={pale ? 'section pale' : 'section'}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  </section>
)

const size = (p: Piece) => <span className="size">{p.size}{' '}cm</span>

const Contacts = ({ lang }: { lang: Lang }) => (
  <p className="actions">
    <a className="button strong" href={company.phone.href}>{T[lang].call}: {company.phone.label}</a>
    <a className="button" href={`mailto:${company.email}?subject=${encodeURIComponent(T[lang].subject)}`}>{T[lang].write}</a>
  </p>
)

/** The first picture is the drawing of every standard piece side by side, at one scale. */
const Hero = ({ lang, title, lead, drawing, actions }: Of<'hero'>) => (
  <div className="hero">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead"><Inline lang={lang} text={lead} /></p>
      <Actions lang={lang} links={actions} />
      <ul className="lineup">
        {products.cobbles.map((p) => <li key={p.size}><Stone size={p.size} />{size(p)}</li>)}
        {products.kerbs.map((p) => <li key={p.size}><Stone kerb size={p.size} />{size(p)}</li>)}
      </ul>
      <h2>{drawing.title}</h2>
      <p className="measure"><Inline lang={lang} text={drawing.text} /></p>
      <Actions lang={lang} links={[drawing.action]} />
    </div>
  </div>
)

const Wide = ({ lang, image }: Of<'wide'>) => (
  <div className="wrap wide-photo"><Photo lang={lang} media={image} /></div>
)

const Head = ({ lang, title, lead }: Of<'head'>) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead"><Inline lang={lang} text={lead} /></p>
    </div>
  </div>
)

const Split = ({ lang, title, text, image, list }: Of<'split'>) => (
  <Section>
    <div className="split">
      <div>
        <h2>{title}</h2>
        <Paragraphs lang={lang} text={text} />
        {list && <ul>{list.map((l, i) => <li key={i}><Inline lang={lang} text={l} /></li>)}</ul>}
      </div>
      <Photo lang={lang} media={image} />
    </div>
  </Section>
)

const ProductCards = ({ lang, title, items }: Of<'products'>) => (
  <Section title={title}>
    <ul className="cards">
      {items.map((p) => (
        <li key={p.title}>
          <Photo lang={lang} media={p.image} />
          <h3><a href={p.href}>{p.title}</a></h3>
          <p><Inline lang={lang} text={p.text} /></p>
        </li>
      ))}
    </ul>
  </Section>
)

const PhotoRow = ({ lang, title, text, images, action }: Of<'photos'>) => (
  <Section title={title}>
    {text && <p className="measure"><Inline lang={lang} text={text} /></p>}
    <Photos lang={lang} images={images} />
    {action && <Actions lang={lang} links={[action]} />}
  </Section>
)

const Quotes = ({ lang, title }: Of<'quotes'>) => (
  <Section title={title} pale>
    <div className="quotes">
      {quotes.filter((q) => q[lang]).map((q) => (
        <figure key={q.name}>
          <blockquote><Inline lang={lang} text={q[lang]!} /></blockquote>
          <figcaption>{q.name}</figcaption>
        </figure>
      ))}
    </div>  </Section>
)

const Contact = ({ lang, title, text }: Of<'contact'>) => (
  <Section title={title}>
    <p className="measure"><Inline lang={lang} text={text} /></p>
    <Contacts lang={lang} />
  </Section>
)

const Sizes = ({ lang, kind, title, notes }: Of<'sizes'>) => (
  <Section title={title} pale={kind === 'cobbles'}>
    <ul className="lineup wide">
      {products[kind].map((p) => (
        <li key={p.size}>
          <Stone kerb={kind === 'kerbs'} size={p.size} />
          {size(p)}
          <span className="tolerance">±{' '}{p.tolerance}{' '}cm</span>
        </li>
      ))}
    </ul>
    <div className="measure"><Paragraphs lang={lang} text={notes} /></div>
  </Section>
)

const Text = ({ lang, title, text, pale }: Of<'text'>) => (
  <Section title={title} pale={pale}>
    <div className="measure"><Paragraphs lang={lang} text={text} /></div>
  </Section>
)

const PriceTable = ({ lang, title, pieces, kerb }: { lang: Lang; title: string; pieces: Piece[]; kerb?: boolean }) => {
  const t = T[lang]
  return (
    <table>
      <caption>{title}</caption>
      <thead>
        <tr><th scope="col">{t.piece}</th><th scope="col">{t.pieces}</th><th scope="col">{t.price}</th></tr>
      </thead>
      <tbody>
        {pieces.map((p) => (
          <tr key={p.size}>
            <th scope="row"><span className="row">
              <span className="row-stone"><Stone kerb={kerb} size={p.size} /></span>
              <span>
                <span className="line">{kerb ? t.kerb : t.cobble}</span>
                <span className="line">{size(p)} <span className="tolerance">±{' '}{p.tolerance}{' '}cm</span></span>
              </span>
            </span></th>
            <td>{p.pieces} {t.pcs}</td>
            <td><strong>{p.price} {lang === 'hu' ? 'lej' : 'lei'}</strong></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const Prices = ({ lang, cobbles, kerbs, intro, notes, ask, missing }: Of<'prices'>) => (  <Section>
    <p className="measure prices-intro"><strong><Inline lang={lang} text={intro} /></strong></p>
    <div className="tables">
      <PriceTable lang={lang} title={cobbles} pieces={products.cobbles} />
      <PriceTable kerb lang={lang} title={kerbs} pieces={products.kerbs} />
    </div>
    <ul className="measure">{notes.map((n, i) => <li key={i}><Inline lang={lang} text={n} /></li>)}</ul>
    <p className="notice"><Inline lang={lang} text={ask} /></p>
    <p className="placeholder">{missing}</p>
    <Contacts lang={lang} />
  </Section>
)

const Gallery = ({ lang, id, title, set }: Of<'gallery'>) => (
  <Section id={id} title={title}>
    <Photos lang={lang} images={photosOf(set)} first={12} />
  </Section>
)

const Details = ({ lang, image, missing }: Of<'details'>) => {
  const t = T[lang]
  return (
    <Section>
      <div className="split">
        <div>
          <h2>{t.workplace}</h2>
          <dl>
            <dt>{t.address}</dt>
            <dd>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</dd>
            <dt>{t.phone}</dt>
            <dd><a href={company.phone.href}>{company.phone.label}</a></dd>
            <dt>{t.email}</dt>
            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            <dt>Facebook</dt>
            <dd><SmartLink lang={lang} href={company.facebook}>facebook.com/cubicstoneandezit</SmartLink></dd>
          </dl>
          <div className="placeholder">
            <strong>{t.missing}</strong>
            <ul>{missing.map((l, i) => <li key={i}><Inline lang={lang} text={l} /></li>)}</ul>
          </div>
          <h2>{t.company}</h2>
          <dl>
            <dt>{lang === 'hu' ? 'Cégnév' : 'Denumire'}</dt>
            <dd>{company.legalName}</dd>
            <dt>{t.taxId}</dt>
            <dd>{company.taxId}</dd>
            <dt>{t.registry}</dt>
            <dd>{company.registry}</dd>
          </dl>
        </div>
        <div className="place">
          <Photo lang={lang} media={image} />
          <MapFrame src={company.map.embed} title={t.mapTitle} label={t.map} note={t.mapNote} />
          <p><SmartLink lang={lang} href={company.map.page}>{t.openMap}</SmartLink></p>
        </div>
      </div>
    </Section>
  )
}

const render = (block: Block, lang: Lang) => {
  switch (block.blockType) {
    case 'hero': return <Hero {...block} lang={lang} />
    case 'head': return <Head {...block} lang={lang} />
    case 'wide': return <Wide {...block} lang={lang} />
    case 'split': return <Split {...block} lang={lang} />
    case 'products': return <ProductCards {...block} lang={lang} />
    case 'photos': return <PhotoRow {...block} lang={lang} />
    case 'quotes': return <Quotes {...block} lang={lang} />
    case 'contact': return <Contact {...block} lang={lang} />
    case 'sizes': return <Sizes {...block} lang={lang} />
    case 'text': return <Text {...block} lang={lang} />
    case 'prices': return <Prices {...block} lang={lang} />
    case 'gallery': return <Gallery {...block} lang={lang} />
    case 'details': return <Details {...block} lang={lang} />
  }
}

export const Blocks = ({ blocks, lang }: { blocks: Block[]; lang: Lang }) =>
  blocks.map((block, i) => <Fragment key={i}>{render(block, lang)}</Fragment>)
