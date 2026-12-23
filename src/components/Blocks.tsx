import { Fragment, type ReactNode } from 'react'

import { company, getProjects } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Block, Project } from '@/lib/types'
import { Photo } from './Photo'
import { Photos } from './Photos'
import { Actions, Inline, Paragraphs, SmartLink } from './Text'

type Of<K extends Block['blockType']> = Extract<Block, { blockType: K }> & { lang: Lang }

const HALF = '(min-width: 900px) 580px, 100vw'

const Section = ({ title, id, pale, children }: { title?: string; id?: string; pale?: boolean; children: ReactNode }) => (
  <section id={id} className={pale ? 'section pale' : 'section'}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  </section>
)

const Call = ({ lang }: { lang: Lang }) => (
  <a className="button strong" href={company.phone.href}>{T[lang].call}: {company.phone.label[lang]}</a>
)
const Write = ({ lang }: { lang: Lang }) => (
  <a className="button" href={`mailto:${company.email}?subject=${encodeURIComponent(T[lang].subject)}&body=${encodeURIComponent(T[lang].body)}`}>{T[lang].write}</a>
)

const Placeholder = ({ lang, items }: { lang: Lang; items: string[] }) => (
  <div className="placeholder">
    <strong>{T[lang].missing}</strong>
    <ul>{items.map((l) => <li key={l}>{l}</li>)}</ul>
  </div>
)

/** The photo has the outline of the house in the logo; the roof line runs on under the title. */
const Hero = ({ lang, title, lead, image, link }: Of<'hero'>) => (
  <div className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead"><Inline lang={lang} text={lead} /></p>
      <p className="actions">
        <Call lang={lang} />
        <SmartLink lang={lang} href={link.href} className="button">{link.label}</SmartLink>
      </p>
    </div>
    <div className="hero-photo">
      <Photo eager lang={lang} media={image} sizes="(min-width: 1280px) 112vw, 125vw" />
      <svg aria-hidden="true" className="roof wide" viewBox="0 0 1440 720"><path d="M-10 374 440 50l72 52V42h54v99l310 224h574" /></svg>
      <svg aria-hidden="true" className="roof narrow" viewBox="0 0 750 620"><path d="M-10 220 290 22l52 34V14h44v71l194 128h180" /></svg>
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

const Trades = ({ lang, title, items }: Of<'trades'>) => (
  <Section title={title}>
    <ul className="trades">
      {items.map((i) => (
        <li key={i.title}>
          <h3><SmartLink lang={lang} href={i.href}>{i.title}</SmartLink></h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

const name = (p: Project, lang: Lang) => <>{p.place[lang]}{p.kind && <span className="kind">{p.kind[lang]}</span>}</>

const Works = ({ lang, title, action }: Of<'works'>) => (
  <Section title={title} pale>
    <ul className="cards">
      {getProjects().map((p) => (
        <li key={p.key}>
          <a href={`${action.href}#${p.key}`}>
            <Photo lang={lang} media={p.photos[p.cover]!} sizes="(min-width: 980px) 390px, (min-width: 600px) 50vw, 100vw" />
            <h3>{name(p, lang)}</h3>
          </a>
        </li>
      ))}
    </ul>
    <Actions lang={lang} links={[action]} />
  </Section>
)

const Projects = ({ lang }: Of<'projects'>) => (
  <div className="wrap projects">
    {getProjects().map((p) => (
      <section key={p.key} id={p.key} className="project">
        <h2>{name(p, lang)}</h2>
        <Photos lang={lang} images={p.photos} />
      </section>
    ))}
  </div>
)

const Band = ({ lang, title, text, image, action }: Of<'band'>) => (
  <section className="band">
    <Photo lang={lang} media={image} sizes="(min-width: 900px) 60vw, 135vw" />
    <div className="band-text">
      <h2>{title}</h2>
      <Paragraphs lang={lang} text={text} />
      <Actions lang={lang} links={[action]} />
    </div>
  </section>
)

const Reasons = ({ lang, title, items }: Of<'reasons'>) => (
  <Section title={title} pale>
    <ul className="reasons">
      {items.map((i) => <li key={i.title}><h3>{i.title}</h3><p><Inline lang={lang} text={i.text} /></p></li>)}
    </ul>
  </Section>
)

const Split = ({ lang, title, text, image, caption }: Of<'split'>) => (
  <Section>
    <div className="split">
      <div>
        <h2>{title}</h2>
        <Paragraphs lang={lang} text={text} />
      </div>
      <figure><Photo lang={lang} media={image} sizes={HALF} /><figcaption>{caption}</figcaption></figure>
    </div>
  </Section>
)

const Service = ({ lang, id, title, text, list, image, example }: Of<'service'>) => (
  <section id={id} className="section service">
    <div className="wrap split">
      <div>
        <h2>{title}</h2>
        {text && <p><Inline lang={lang} text={text} /></p>}
        <ul>{list.map((l) => <li key={l}><Inline lang={lang} text={l} /></li>)}</ul>
      </div>
      {image && example && (
        <figure>
          <Photo lang={lang} media={image} sizes={HALF} />
          <figcaption><SmartLink lang={lang} href={example.href}>{example.label}</SmartLink></figcaption>
        </figure>
      )}
    </div>
  </section>
)

const Phases = ({ lang, title, text, items }: Of<'phases'>) => (
  <Section title={title} pale>
    <p className="measure"><Inline lang={lang} text={text} /></p>
    <ul className="phases">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  </Section>
)

const Contact = ({ lang, title, text }: Of<'contact'>) => (
  <Section>
    <div className="contact">
      <div><h2>{title}</h2><p><Inline lang={lang} text={text} /></p></div>
      <p className="actions"><Call lang={lang} /><Write lang={lang} /></p>
    </div>
  </Section>
)

const Details = ({ lang, title, text, missing }: Of<'details'>) => {
  const t = T[lang]
  return (
    <Section>
      <div className="split">
        <div>
          <h2>{company.legalName[lang]}</h2>
          <dl>
            <dt>{t.phone}</dt>
            <dd><a href={company.phone.href}>{company.phone.label[lang]}</a></dd>
            <dt>{t.email}</dt>
            <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            <dt>{t.address}</dt>
            <dd>{company.address[lang].map((l) => <span key={l} className="line">{l}</span>)}</dd>
          </dl>
          <p><SmartLink lang={lang} href={company.map}>{t.openMap}</SmartLink></p>
        </div>
        <div>
          <h2>{title}</h2>
          <p><Inline lang={lang} text={text} /></p>
          <p className="actions"><Call lang={lang} /><Write lang={lang} /></p>
          <p><SmartLink lang={lang} href={company.form[lang]}>{t.form}</SmartLink></p>
        </div>
      </div>
      <Placeholder lang={lang} items={missing} />
    </Section>
  )
}

const render = (block: Block, lang: Lang) => {
  switch (block.blockType) {
    case 'hero': return <Hero {...block} lang={lang} />
    case 'head': return <Head {...block} lang={lang} />
    case 'trades': return <Trades {...block} lang={lang} />
    case 'works': return <Works {...block} lang={lang} />
    case 'projects': return <Projects {...block} lang={lang} />
    case 'band': return <Band {...block} lang={lang} />
    case 'reasons': return <Reasons {...block} lang={lang} />
    case 'split': return <Split {...block} lang={lang} />
    case 'service': return <Service {...block} lang={lang} />
    case 'phases': return <Phases {...block} lang={lang} />
    case 'missing': return <Section><Placeholder lang={lang} items={block.items} /></Section>
    case 'contact': return <Contact {...block} lang={lang} />
    case 'details': return <Details {...block} lang={lang} />
  }
}

export const Blocks = ({ blocks, lang }: { blocks: Block[]; lang: Lang }) =>
  blocks.map((block, i) => <Fragment key={i}>{render(block, lang)}</Fragment>)
