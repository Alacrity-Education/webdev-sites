import { brands, categories, categoryPath, company, say } from '@/data'
import { T, type Lang } from '@/lib/i18n'
import type { Block } from '@/lib/types'
import { Catalog, type Entry } from './Catalog'
import { Desks } from './Desks'
import { Photo } from './Photo'
import { Actions, joined, SmartLink } from './Text'

type Of<K extends Block['blockType']> = Extract<Block, { blockType: K }> & { lang: Lang }

const Hero = ({ title, lead, image, actions, lang }: Of<'hero'>) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{joined(lead)}</p>
      <Actions links={actions} lang={lang} />
    </div>
    <div className="hero-photo"><Photo media={image} lang={lang} eager sizes="(min-width: 860px) 60vw, 100vw" /></div>
  </section>
)

const Head = ({ title, lead }: Of<'head'>) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{joined(lead)}</p>
    </div>
  </div>
)

const Range = ({ title, search, lang }: Of<'range'>) => (
  <section className="section pale">
    <div className="wrap">
      <h2>{title}</h2>
      <ul className="tiles five">
        {categories.map((c) => (
          <li key={c.id}>
            <a className="tile" href={categoryPath(lang, c)}>
              <span className="pic"><Photo media={c.image} lang={lang} quiet /></span>
              <h3>{say(c.name, lang)}</h3>
            </a>
          </li>
        ))}
        <li className="tile-search">
          <a className="tile" href={search.href}>
            <h3>{search.title}</h3>
            <p>{search.text}</p>
          </a>
        </li>
      </ul>
    </div>
  </section>
)

const Services = ({ title, items, action, lang }: Of<'services'>) => {
  const H = title ? 'h3' : 'h2'
  return (
    <section className={title ? 'section' : 'section after-head'}>
      <div className="wrap">
        {title && <h2>{title}</h2>}
        <ul className="services">
          {items.map((s) => (
            <li key={s.title}>
              <H>{s.title}</H>
              <p>{joined(s.text)}</p>
              {s.link && <p><SmartLink lang={lang} href={s.link.href}>{s.link.label}</SmartLink></p>}
            </li>
          ))}
        </ul>
        {action && <p className="actions"><SmartLink lang={lang} href={action.href} className="button">{action.label}</SmartLink></p>}
      </div>
    </section>
  )
}

const Brands = ({ title, lang }: Of<'brands'>) => (
  <section className="section brands">
    <div className="wrap">
      <h2>{title}</h2>
      <ul>{brands.map((b) => <li key={b.name}><Photo media={b.logo} lang={lang} /></li>)}</ul>
    </div>
  </section>
)

const About = ({ title, text, action, lang }: Of<'about'>) => (
  <section className="section pale band">
    <div className="wrap">
      <h2>{title}</h2>
      <div>
        {text.map((p) => <p key={p}>{joined(p)}</p>)}
        <p className="actions"><SmartLink lang={lang} href={action.href} className="button">{action.label}</SmartLink></p>
      </div>
    </div>
  </section>
)

const Prose = ({ title, text, list, action, tone, lang }: Of<'prose'>) => (
  <section className={`section ${tone ?? ''} ${title ? '' : 'after-head'}`}>
    <div className="wrap prose">
      {title && <h2>{title}</h2>}
      <div>
        {text?.map((p) => <p key={p}>{joined(p)}</p>)}
        {list && <ul className="plus">{list.map((l) => <li key={l}>{joined(l)}</li>)}</ul>}
        {action && <p><SmartLink lang={lang} href={action.href}>{action.label}</SmartLink></p>}
      </div>
    </div>
  </section>
)

const entries = (lang: Lang): Entry[] =>
  categories.flatMap((c) => {
    const at = categoryPath(lang, c)
    const where = say(c.name, lang)
    const keywords = c.keywords ? say(c.keywords, lang) : ''
    return c.groups.flatMap((g) => {
      const group = say(g.name, lang)
      return [
        ...(g.products ? [] : [{ label: group, where, href: `${at}#${g.id}`, text: g.text ? say(g.text, lang) : '', keywords }]),
        ...(g.products ?? []).map((p) => ({
          label: say(p.name, lang),
          where: group === say(p.name, lang) ? where : `${where}, ${group}`,
          href: `${at}#${p.id}`,
          text: [p.text && say(p.text, lang), ...(p.list?.[lang] ?? [])].filter(Boolean).join(' '),
          keywords,
        })),
      ]
    })
  })

const FullCatalog = ({ lang }: Of<'catalog'>) => (
  <section className="section after-head">
    <div className="wrap">
      <Catalog lang={lang} entries={entries(lang)}>
        <ul className="catalog">
          {categories.map((c) => {
            const at = categoryPath(lang, c)
            return (
              <li key={c.id}>
                <a className="pic" href={at} tabIndex={-1} aria-hidden="true"><Photo media={c.image} lang={lang} quiet /></a>
                <div>
                  <h2><a href={at}>{say(c.name, lang)}</a></h2>
                  <ul>{c.groups.map((g) => <li key={g.id}><a href={`${at}#${g.id}`}>{say(g.name, lang)}</a></li>)}</ul>
                </div>
              </li>
            )
          })}
        </ul>
      </Catalog>
    </div>
  </section>
)

const TownMap = ({ title, labels, here, alt, link, lang }: Of<'map'>) => (
  <section className="section pale">
    <div className="wrap">
      <h2>{title}</h2>
      <div className="map">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn from OpenStreetMap data */}
          <img src="/terkep.svg" alt={alt} width="1000" height="662" loading="lazy" />
          {labels.map((l) => (
            <span key={l.text} aria-hidden="true" className={l.main ? 'main' : l.wide ? 'wide' : undefined} style={{ left: `${l.x}%`, top: `${l.y}%`, rotate: l.turn ? `${l.turn}deg` : undefined }}>
              {l.text}
            </span>
          ))}
          <strong aria-hidden="true">{here}</strong>
        </div>
      </div>
      <p className="map-foot">
        <SmartLink lang={lang} href={company.map}>{link}</SmartLink>
        <SmartLink lang={lang} href="https://www.openstreetmap.org/copyright">{T[lang].credit}</SmartLink>
      </p>
    </div>
  </section>
)

export const Blocks = ({ blocks, lang }: { blocks: Block[]; lang: Lang }) =>
  blocks.map((b, i) => {
    switch (b.blockType) {
      case 'hero': return <Hero key={i} {...b} lang={lang} />
      case 'head': return <Head key={i} {...b} lang={lang} />
      case 'desks': return <Desks key={i} title={b.title} lang={lang} />
      case 'range': return <Range key={i} {...b} lang={lang} />
      case 'services': return <Services key={i} {...b} lang={lang} />
      case 'brands': return <Brands key={i} {...b} lang={lang} />
      case 'about': return <About key={i} {...b} lang={lang} />
      case 'prose': return <Prose key={i} {...b} lang={lang} />
      case 'catalog': return <FullCatalog key={i} {...b} lang={lang} />
      case 'map': return <TownMap key={i} {...b} lang={lang} />
    }
  })
