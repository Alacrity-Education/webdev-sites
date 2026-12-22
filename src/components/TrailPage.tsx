import React from 'react'

import { pageHref, trailHref, TRAILS_PAGE } from '@/site/content'
import { markName, num, t } from '@/site/strings'
import type { Lang, Trail } from '@/site/types'
import { TrailMap } from './TrailMap'
import { Actions, Figure, PAINT, Waymark } from './ui'

const LINKS = {
  ro: [{ label: 'Tarife și plată', href: '/tarife' }, { label: 'Reguli de vizitare', href: '/reguli-de-vizitare' }],
  en: [{ label: 'Fees and payment', href: '/en/fees' }, { label: 'Conduct rules', href: '/en/conduct-rules' }],
}
const CHECK = {
  ro: 'Datele sunt cele publicate de administrația parcului pe pagina traseului. Înainte de plecare, întrebați de starea traseului la',
  en: 'These are the facts published by the park administration on the trail page. Before you leave, ask about the state of the trail:',
}

export const TrailPage: React.FC<{ trail: Trail; trails: Trail[]; lang: Lang }> = ({ trail: tr, trails, lang }) => {
  const s = t(lang)
  const facts: [string, string][] = [
    [s.length, `${num(tr.km, lang)} km`],
    [s.time, tr.time[lang]],
    ...(tr.timeDown ? [[s.timeDown, tr.timeDown[lang]] as [string, string]] : []),
    [s.climb, `${num(tr.up, lang)} m`],
    ...(tr.down ? [[s.descent, `${num(tr.down, lang)} m`] as [string, string]] : []),
    [s.level, tr.level[lang]],
    [s.mark, markName(tr.mark, lang)],
  ]
  const i = trails.findIndex((x) => x.id === tr.id)
  const near = [[s.previous, trails[i - 1]], [s.next, trails[i + 1]]] as const
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="crumb"><a href={pageHref(TRAILS_PAGE[lang], lang)}>← {s.allTrails}</a></p>
          <div className="trail-title">
            <Waymark mark={tr.mark} size={88} />
            <h1><span>{s.trail} {tr.id}</span> {tr.name[lang]}</h1>
          </div>
          <p className="lead">{tr.intro[lang]}</p>
          <dl className="trail-dl">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      <section className="section">
        <div className="wrap trail-body">
          <div>
            <p className="route">{tr.route[lang]}</p>
            <h2>{s.stops}</h2>
            <ol className="stops" style={{ '--paint': PAINT[tr.mark.color] } as React.CSSProperties}>
              {tr.stops.map((p) => (
                <li key={p.name.ro}>
                  <span className="stop-alt">{p.alt ? `${num(p.alt, lang)} m` : ''}</span>
                  <div><h3>{p.name[lang]}</h3><p>{p.text[lang]}</p></div>
                </li>
              ))}
            </ol>
            <h2>{s.winter}</h2>
            <p>{tr.noWinter ? <><strong>{s.winterNo}</strong> {tr.noWinter[lang]}.</> : s.winterOk}</p>
            {tr.note && <p>{tr.note[lang]}</p>}
            <p className="note">{CHECK[lang]} <a href="tel:+40233256600">+40 233 256 600</a>.</p>
            <Actions items={LINKS[lang]} lang={lang} />
          </div>
          <TrailMap active={tr.id} lang={lang} trails={trails} />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="gallery">
            {tr.photos.map((m) => <Figure caption={lang === 'ro' ? m.alt : m.altEn} img={m} key={m.id} lang={lang} link sizes="(max-width: 640px) 100vw, 380px" />)}
          </div>
          <nav aria-label={s.allTrails} className="near">
            {near.map(([label, x]) => x && (
              <a href={trailHref(x.id, lang)} key={x.id}>
                <Waymark mark={x.mark} size={40} />
                <span><small>{label}</small>{x.id}. {x.name[lang]}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}
