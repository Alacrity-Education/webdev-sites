import Link from 'next/link'
import React from 'react'
import { area, getCompany, getLevels, getSite, shot } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Lang, Level, Media } from '@/types'
import { Icon } from './Icon'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { StreetMap } from './StreetMap'
import { Tower } from './Tower'

type Common = { lang: Lang; title?: string; text?: string[]; id?: string; tone?: 'pale'; note?: string; actions?: Action[] }

const Band: React.FC<Common & { children?: React.ReactNode }> = ({ title, text, id, tone, note, actions, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </section>
)

/** Text on the left, a short list of facts on the right. */
const About: React.FC<Common & { facts: Fact[] }> = ({ title, text, facts, id }) => (
  <section className="band" id={id}>
    <div className="wrap about">
      <div className="stack">
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
      </div>
      <dl className="facts">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{joined(f.label)}</dt>
            <dd>{joined(f.text)}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

/** The levels with space to let, each with its plan. */
const Plans = async (p: Common & { page: string }) => {
  const [site, levels] = await Promise.all([getSite(p.lang), getLevels()])
  return (
    <Band {...p}>
      <ul className="plans">
        {levels
          .filter((l) => l.rentable)
          .reverse()
          .map((l) => (
            <li key={l.id}>
              <Picture media={shot(l.plan, p.lang)} />
              <h3>
                <Link href={`${p.page}#${l.id}`}>{tight(l.name[p.lang])}</Link>
              </h3>
              <dl className="rows">
                <div>
                  <dt>{site.ui.rentable}</dt>
                  <dd>{area(l.rentable!, p.lang)}</dd>
                </div>
                <div>
                  <dt>{site.ui.usable}</dt>
                  <dd>{area(l.usable, p.lang)}</dd>
                </div>
              </dl>
            </li>
          ))}
      </ul>
    </Band>
  )
}

const terraceOf = (l: Level, lang: Lang) =>
  l.terrace ? `${area(l.terrace, lang)}${l.terraceNote ? ` (${tight(l.terraceNote[lang])})` : ''}` : ''

const TowerBlock = async (p: Common) => {
  const [{ ui }, levels] = await Promise.all([getSite(p.lang), getLevels()])
  const widest = Math.max(...levels.map((l) => l.usable))
  return (
    <Band {...p}>
      <Tower
        label={ui.levels}
        levels={levels.map((l) => ({
          id: l.id,
          name: tight(l.name[p.lang]),
          storeys: l.storeys,
          below: l.below,
          width: l.usable / widest,
          short: l.rentable ? area(l.rentable, p.lang) : `${l.parking} ${ui.spaces}`,
          plan: shot(l.plan, p.lang),
          rows: [
            { label: ui.rentable, text: l.rentable ? area(l.rentable, p.lang) : '' },
            { label: ui.usable, text: area(l.usable, p.lang) },
            { label: ui.terrace, text: terraceOf(l, p.lang) },
            { label: ui.parking, text: l.parking ? `${l.parking} ${ui.spaces}` : '' },
            { label: ui.also, text: [ui.technical, l.toilets && ui.toilets].filter(Boolean).join(', ') },
          ].filter((r) => r.text),
        }))}
        start={levels.find((l) => l.rentable && l.storeys > 1 && l.usable > 700)?.id ?? levels[0]!.id}
        t={ui}
      />
    </Band>
  )
}

const Areas = async (p: Common) => {
  const [{ ui }, levels] = await Promise.all([getSite(p.lang), getLevels()])
  return (
    <Band {...p}>
      <table className="areas">
        <thead>
          <tr>
            {[ui.level, ui.usable, ui.rentable, ui.parking, ui.terrace].map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {levels.map((l) => (
            <tr key={l.id}>
              <th scope="row">{tight(l.name[p.lang])}</th>
              <td data-label={ui.usable}>{area(l.usable, p.lang)}</td>
              <td data-label={ui.rentable}>{l.rentable ? area(l.rentable, p.lang) : ''}</td>
              <td data-label={ui.parking}>{l.parking ? `${l.parking} ${ui.spaces}` : ''}</td>
              <td data-label={ui.terrace}>{terraceOf(l, p.lang)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Band>
  )
}

const Gallery = async (p: Common & { images: Media[]; row?: boolean }) => {
  const { ui } = await getSite(p.lang)
  return (
    <Band {...p}>
      <Photos className={p.row ? 'photos photos-row' : 'photos'} images={p.images.map((m) => shot(m, p.lang))} t={ui} />
    </Band>
  )
}

const Lists: React.FC<Common & { groups: { title: string; list: string[] }[] }> = ({ groups, ...p }) => (
  <Band {...p}>
    <div className="groups">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul className="ticks">
            {g.list.map((t) => (
              <li key={t}>{joined(t)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Band>
)

const MapBlock = async (p: Common) => {
  const { ui } = await getSite(p.lang)
  return (
    <Band {...p}>
      <StreetMap label={ui.mapAlt} />
    </Band>
  )
}

const Contact = async (p: Common) => {
  const [{ ui }, c] = await Promise.all([getSite(p.lang), getCompany()])
  return (
    <Band {...p}>
      <dl className="rows rows-big">
        <div>
          <dt>{ui.phone}</dt>
          <dd>
            <a href={tel(c.phone)}>{tight(c.phone)}</a>
          </dd>
        </div>
        <div>
          <dt>{ui.marketing}</dt>
          <dd>
            <a href={tel(c.marketing)}>{tight(c.marketing)}</a>
          </dd>
        </div>
        <div>
          <dt>{ui.email}</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>{ui.fax}</dt>
          <dd>{tight(c.fax)}</dd>
        </div>
        <div>
          <dt>{ui.address}</dt>
          <dd>
            {tight(c.street[p.lang])}, {tight(c.city[p.lang])}
            <br />
            <A href={c.map}>{ui.map}</A>
          </dd>
        </div>
      </dl>
    </Band>
  )
}

const Placeholder = async ({ lang, text }: { lang: Lang; text: string }) => {
  const { ui } = await getSite(lang)
  return (
    <div className="wrap placeholder-wrap">
      <p className="placeholder">
        <strong>{ui.toFill}</strong> {joined(text)}
      </p>
    </div>
  )
}

/** Closing strip: telephone, e-mail and address as three flat tiles, like the ones on the home page. */
const Ask = async ({ lang }: { lang: Lang }) => {
  const [{ ui }, c] = await Promise.all([getSite(lang), getCompany()])
  return (
    <section aria-label="Contact" className="ask">
      <a className="tile tile-bright" href={tel(c.phone)}>
        <Icon name="phone" />
        <span>
          <small>{ui.phone}</small>
          {tight(c.phone)}
        </span>
      </a>
      <a className="tile tile-green" href={`mailto:${c.email}`}>
        <Icon name="contact" />
        <span>
          <small>{ui.email}</small>
          {c.email}
        </span>
      </a>
      <a className="tile tile-dark" href={c.map}>
        <Icon name="location" />
        <span>
          <small>{ui.map}</small>
          {tight(c.street[lang])}
        </span>
      </a>
    </section>
  )
}

const BLOCKS = {
  about: About,
  plans: Plans,
  tower: TowerBlock,
  areas: Areas,
  gallery: Gallery,
  lists: Lists,
  map: MapBlock,
  contact: Contact,
  placeholder: Placeholder,
  ask: Ask,
} as unknown as Record<string, React.FC<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map((b, i) => {
      const C = BLOCKS[b.blockType]
      if (!C) throw new Error(`content: unknown blockType "${b.blockType}"`)
      return <C key={i} {...b} lang={lang} />
    })}
  </>
)
