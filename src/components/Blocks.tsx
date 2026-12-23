import { Fragment, type ReactNode } from 'react'

import { checkHref, company, photosOf } from '@/data'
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

const mail = (subject: string) => `mailto:${company.email}?subject=${encodeURIComponent(subject)}`

/** The photo takes the outline of the black block in the company's logo. */
const Hero = ({ lang, title, lead, image, actions }: Of<'hero'>) => (
  <div className="hero">
    <div className="wrap">
      <div className="hero-text">
        <h1>{title}</h1>
        <p className="lead"><Inline lang={lang} text={lead} /></p>
        <Actions lang={lang} links={actions} />
      </div>
      <div className="cut"><Photo eager lang={lang} media={image} /></div>
    </div>
  </div>
)

const Head = ({ lang, title, lead, actions }: Of<'head'>) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead"><Inline lang={lang} text={lead} /></p>}
      {actions && <Actions lang={lang} links={actions} />}
    </div>
  </div>
)

const Tiles = ({ lang, title, items }: Of<'tiles'>) => (
  <Section title={title}>
    <ul className="tiles">
      {items.map((p) => (
        <li key={p.title}>
          <a href={checkHref(p.href)}>
            <Photo lang={lang} media={p.image} small={Math.min(p.image.thumb?.width ?? 0, p.image.thumb?.height ?? 0) >= 290} />
            <strong>{p.title}</strong>
          </a>
          {p.text && <p><Inline lang={lang} text={p.text} /></p>}
        </li>
      ))}
    </ul>
  </Section>
)

const Stones = ({ lang, title, text, rows }: Of<'stones'>) => (
  <Section title={title} pale>
    <p className="measure"><Inline lang={lang} text={text} /></p>
    {rows.map((r) => (
      <div key={r.title} className="stone-row">
        <h3>{r.title}</h3>
        <Photos lang={lang} images={r.images} swatches />
        <Actions lang={lang} links={[{ label: r.action, href: r.href }]} />
      </div>
    ))}
  </Section>
)

const Split = ({ lang, title, text, list, after, image, flip, pale, action }: Of<'split'>) => (
  <Section pale={pale}>
    <div className={flip ? 'split flip' : 'split'}>
      <div>
        <h2>{title}</h2>
        <Paragraphs lang={lang} text={text} />
        {list && <ul>{list.map((l, i) => <li key={i}><Inline lang={lang} text={l} /></li>)}</ul>}
        {after && <Paragraphs lang={lang} text={after} />}
        {action && <Actions lang={lang} links={[action]} />}
      </div>
      <Photo lang={lang} media={image} />
    </div>
  </Section>
)

const Years = ({ lang, title, items, action, pale }: Of<'years'>) => (
  <Section title={title} pale={pale}>
    <dl className="years">
      {items.map((i) => (
        <div key={i.year}>
          <dt>{i.year}</dt>
          <dd><Inline lang={lang} text={i.text} /></dd>
        </div>
      ))}
    </dl>
    {action && <Actions lang={lang} links={[action]} />}
  </Section>
)

const Gallery = ({ lang, set, id, title, text, swatches }: Of<'gallery'>) => (
  <Section id={id} title={title}>
    {text && <div className="measure"><Paragraphs lang={lang} text={text} /></div>}
    <Photos lang={lang} images={photosOf(set)} swatches={swatches} />
  </Section>
)

const Text = ({ lang, id, title, quote, text, pale }: Of<'text'>) => (
  <Section id={id} title={title} pale={pale}>
    <div className="measure">
      {quote && (
        <figure className="quote">
          <blockquote>{quote.text}</blockquote>
          <figcaption>{quote.by}</figcaption>
        </figure>
      )}
      <Paragraphs lang={lang} text={text} />
    </div>
  </Section>
)

const More = ({ lang, title, links }: Of<'more'>) => (
  <Section title={title}>
    <ul className="more">{links.map((l) => <li key={l.href}><SmartLink lang={lang} href={l.href}>{l.label}</SmartLink></li>)}</ul>
  </Section>
)

const Ask = ({ lang, title, text, subject }: Of<'ask'>) => (
  <section className="ask">
    <div className="wrap">
      <div>
        <h2>{title}</h2>
        <p className="measure"><Inline lang={lang} text={text} /></p>
      </div>
      <p>
        {company.phones.map((p) => <a key={p.href} className="big" href={p.href}>{p.label}</a>)}
        <a href={mail(subject)}>{company.email}</a>
        <span className="line">{company.address[lang].join(', ')}</span>
      </p>
    </div>
  </section>
)

const Details = ({ lang, missing, feedback, street }: Of<'details'>) => {
  const t = T[lang]
  return (
    <Section>
      <div className="split">
        <div>
          <h2>{company.legalName}</h2>
          <dl className="facts">
            <dt>{t.address}</dt>
            <dd>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</dd>
            <dt>{t.phone}</dt>
            <dd>{company.phones.map((p) => <a key={p.href} className="line" href={p.href}>{p.label}</a>)}</dd>
            <dt>{t.email}</dt>
            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
          </dl>
          <div className="placeholder">
            <strong>{t.missing}</strong>
            <ul>{missing.map((l, i) => <li key={i}><Inline lang={lang} text={l} /></li>)}</ul>
          </div>
          <div id="feedback" className="feedback">
            <h2>{feedback.title}</h2>
            <p><Inline lang={lang} text={feedback.text} /></p>
            <p className="actions"><a className="button" href={mail(feedback.subject)}>{feedback.action}</a></p>
          </div>
        </div>
        <figure className="map">
          <div role="img" aria-label={t.mapAlt}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a drawn map */}
            <img src="/harta.svg" alt="" width="1000" height="903" loading="lazy" />
            <span style={{ left: '66%', top: '40%' }} className="here">{street}</span>
            <span style={{ left: '9%', top: '94%' }} className="right">{t.station}</span>
            <span style={{ left: '97%', top: '26%' }} className="left">{lang === 'hu' ? 'Csíksomlyó' : 'Șumuleu'}</span>
          </div>
          <figcaption>
            <SmartLink lang={lang} href={company.map}>{t.openMap}</SmartLink>
            <a href="https://www.openstreetmap.org/copyright">{t.osm}</a>
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}

const render = (block: Block, lang: Lang) => {
  switch (block.blockType) {
    case 'hero': return <Hero {...block} lang={lang} />
    case 'head': return <Head {...block} lang={lang} />
    case 'tiles': return <Tiles {...block} lang={lang} />
    case 'stones': return <Stones {...block} lang={lang} />
    case 'split': return <Split {...block} lang={lang} />
    case 'years': return <Years {...block} lang={lang} />
    case 'gallery': return <Gallery {...block} lang={lang} />
    case 'text': return <Text {...block} lang={lang} />
    case 'more': return <More {...block} lang={lang} />
    case 'ask': return <Ask {...block} lang={lang} />
    case 'details': return <Details {...block} lang={lang} />
  }
}

export const Blocks = ({ blocks, lang }: { blocks: Block[]; lang: Lang }) =>
  blocks.map((block, i) => <Fragment key={i}>{render(block, lang)}</Fragment>)
