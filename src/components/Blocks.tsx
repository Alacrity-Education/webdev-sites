import { Fragment, type ReactNode } from 'react'

import { company } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Block } from '@/lib/types'
import { Photo } from './Photo'
import { Photos } from './Photos'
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

const Contacts = ({ lang }: { lang: Lang }) => (
  <p className="actions">
    {company.phones.map((p, i) => <a key={p.href} className={i ? 'button' : 'button strong'} href={p.href}>{T[lang].call}: {p.label}</a>)}
    <a className="button" href={`mailto:${company.email}?subject=${encodeURIComponent(T[lang].subject)}`}>{T[lang].write}</a>
  </p>
)

const Specs = ({ lang, specs }: { lang: Lang; specs: { label: string; value: string }[] }) => (
  <dl>{specs.map((s) => <Fragment key={s.label}><dt>{s.label}</dt><dd><Inline lang={lang} text={s.value} /></dd></Fragment>)}</dl>
)

const Placeholder = ({ lang, items }: { lang: Lang; items: string[] }) => (
  <div className="placeholder">
    <strong>{T[lang].missing}</strong>
    <ul>{items.map((l) => <li key={l}><Inline lang={lang} text={l} /></li>)}</ul>
  </div>
)

const Hero = ({ lang, title, lead, image, actions }: Of<'hero'>) => (
  <div className="hero">
    <Photo large eager lang={lang} media={image} />
    <div className="hero-text">
      <h1>{title}</h1>
      <div>
        <p className="lead"><Inline lang={lang} text={lead} /></p>
        <Actions lang={lang} links={actions} />
      </div>
    </div>
  </div>
)

const Head = ({ lang, title, lead }: Of<'head'>) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead"><Inline lang={lang} text={lead} /></p>
    </div>
  </div>
)

const Band = ({ lang, title, text, image, action }: Of<'band'>) => (
  <section className="band">
    <Photo large lang={lang} media={image} />
    <div className="band-text">
      <h2>{title}</h2>
      <Paragraphs lang={lang} text={text} />
      {action && <Actions lang={lang} links={[action]} />}
    </div>
  </section>
)

const Split = ({ lang, title, text, image, list }: Of<'split'>) => (
  <Section>
    <div className="split">
      <div>
        <h2>{title}</h2>
        <Paragraphs lang={lang} text={text} />
        {list && <ul>{list.map((l) => <li key={l}><Inline lang={lang} text={l} /></li>)}</ul>}
      </div>
      <Photo lang={lang} media={image} />
    </div>
  </Section>
)

const ProductCards = ({ lang, title, items, action }: Of<'products'>) => (
  <Section title={title}>
    <ul className="cards">
      {items.map((p) => (
        <li key={p.title}>
          <Photo lang={lang} media={p.image} />
          <h3><SmartLink lang={lang} href={p.href}>{p.title}</SmartLink></h3>
          {p.size && <p className="card-size"><Inline lang={lang} text={p.size} /></p>}
          <p><Inline lang={lang} text={p.text} /></p>
        </li>
      ))}
    </ul>
    <Actions lang={lang} links={[action]} />
  </Section>
)

/** Four stones in the published colours. The shapes echo the stones in the company's logo. */
const STONES = ['M14 12 L78 6 L92 40 L70 84 L22 78 L6 46 Z', 'M20 10 L70 14 L94 58 L62 90 L12 82 L10 40 Z', 'M34 6 L88 22 L90 74 L46 92 L8 62 L12 24 Z', 'M12 20 L58 6 L92 34 L84 82 L34 90 L8 60 Z']
const Colours = ({ lang, title, text, names, image }: Of<'colours'>) => (
  <Section>
    <div className="split">
      <Photo lang={lang} media={image} />
      <div>
        <h2>{title}</h2>
        <ul className="stones">
          {names.map((n, i) => (
            <li key={n}>
              <svg aria-hidden="true" viewBox="0 0 100 98" width="100" height="98" className={`stone-${i}`}><path d={STONES[i]} /></svg>
              {n}
            </li>
          ))}
        </ul>
        <Paragraphs lang={lang} text={text} />
      </div>
    </div>
  </Section>
)

const Uses = ({ lang, title, text, lists, action }: Of<'uses'>) => (
  <Section title={title} pale>
    {text && <p className="measure"><Inline lang={lang} text={text} /></p>}
    <div className="uses">
      {lists.map((l) => (
        <div key={l.title}>
          <h3>{l.title}</h3>
          <ul>{l.items.map((i) => <li key={i}><Inline lang={lang} text={i} /></li>)}</ul>
        </div>
      ))}
    </div>
    {action && <Actions lang={lang} links={[action]} />}
  </Section>
)

const Compare = ({ lang, title, columns, rows, note }: Of<'compare'>) => (
  <Section title={title}>
    <table>
      <thead><tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>
        {rows.map(({ href, cells }) => (
          <tr key={href}>
            {cells.map((c, i) => i === 0
              ? <th key={i} scope="row"><SmartLink lang={lang} href={href}>{c}</SmartLink></th>
              : <td key={i} data-label={columns[i]}><Inline lang={lang} text={c} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="note"><Inline lang={lang} text={note} /></p>
  </Section>
)

const Product = ({ lang, id, title, text, specs, missing, images, first }: Of<'product'>) => (
  <section id={id} className="section product">
    <div className="wrap split">
      <div>
        <h2>{title}</h2>
        {specs && <Specs lang={lang} specs={specs} />}
        <Paragraphs lang={lang} text={text} />
        {missing && <Placeholder lang={lang} items={missing} />}
      </div>
      <div className={images.length === 1 ? 'pictures one' : 'pictures'}><Photos lang={lang} images={images} first={first} /></div>
    </div>
  </section>
)

const PhotoRow = ({ lang, title, text, images, action, first }: Of<'photos'>) => (
  <Section title={title}>
    {text && <p className="measure"><Inline lang={lang} text={text} /></p>}
    <Photos lang={lang} images={images} first={first} />
    {action && <Actions lang={lang} links={[action]} />}
  </Section>
)

const Text = ({ lang, title, text, pale }: Of<'text'>) => (
  <Section title={title} pale={pale}>
    <div className="measure"><Paragraphs lang={lang} text={text} /></div>
  </Section>
)

const Missing = ({ lang, items }: Of<'missing'>) => <Section><Placeholder lang={lang} items={items} /></Section>

const Offer = ({ lang, title, specs, note, image }: Of<'offer'>) => (
  <Section>
    <div className="split">
      <div>
        <h2>{title}</h2>
        <Specs lang={lang} specs={specs} />
        <p className="notice"><Inline lang={lang} text={note} /></p>
        <Contacts lang={lang} />
      </div>
      <div className="pictures one"><Photos lang={lang} images={[image]} /></div>
    </div>
  </Section>
)

const Contact = ({ lang, title, text }: Of<'contact'>) => (
  <Section title={title} pale>
    <p className="measure"><Inline lang={lang} text={text} /></p>
    <Contacts lang={lang} />
  </Section>
)

const Details = ({ lang, image, missing }: Of<'details'>) => {
  const t = T[lang]
  return (
    <Section>
      <div className="split">
        <div>
          <h2>{company.legalName[lang]}</h2>
          <dl>
            <dt>{t.address}</dt>
            <dd>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</dd>
            <dt>{t.phone}</dt>
            <dd>{company.phones.map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}</dd>
            <dt>{t.email}</dt>
            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            <dt>{t.web}</dt>
            <dd><SmartLink lang={lang} href={company.official[lang]}>www.stoneharghita.ro</SmartLink></dd>
            <dt>Facebook</dt>
            <dd><SmartLink lang={lang} href={company.facebook}>facebook.com/stoneharghita</SmartLink></dd>
          </dl>
          <Contacts lang={lang} />
          <p className="note">{t.mapNote} <SmartLink lang={lang} href={company.map}>{t.openMap}</SmartLink></p>
        </div>
        <div>
          <Photo lang={lang} media={image} />
          <Placeholder lang={lang} items={missing} />
        </div>
      </div>
    </Section>
  )
}

const render = (block: Block, lang: Lang) => {
  switch (block.blockType) {
    case 'hero': return <Hero {...block} lang={lang} />
    case 'head': return <Head {...block} lang={lang} />
    case 'band': return <Band {...block} lang={lang} />
    case 'split': return <Split {...block} lang={lang} />
    case 'products': return <ProductCards {...block} lang={lang} />
    case 'colours': return <Colours {...block} lang={lang} />
    case 'uses': return <Uses {...block} lang={lang} />
    case 'compare': return <Compare {...block} lang={lang} />
    case 'product': return <Product {...block} lang={lang} />
    case 'photos': return <PhotoRow {...block} lang={lang} />
    case 'text': return <Text {...block} lang={lang} />
    case 'missing': return <Missing {...block} lang={lang} />
    case 'offer': return <Offer {...block} lang={lang} />
    case 'contact': return <Contact {...block} lang={lang} />
    case 'details': return <Details {...block} lang={lang} />
  }
}

export const Blocks = ({ blocks, lang }: { blocks: Block[]; lang: Lang }) =>
  blocks.map((block, i) => <Fragment key={i}>{render(block, lang)}</Fragment>)
