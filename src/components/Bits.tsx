import type { ReactNode } from 'react'

import { address, company, hours, mail, map, phone } from '@content/contact'
import { DOC_BASE, type Doc } from '@content/documents'
import { IMAGES, type ImageKey } from '@content/images'
import { words } from '@content/site'
import type { Lang } from '@/site/routes'

export const Tel = ({ className }: { className?: string }) => <a className={className ?? 'nowrap'} href={`tel:${phone.tel}`}>{phone.show}</a>
export const Mail = ({ subject, className, children }: { subject?: string; className?: string; children?: ReactNode }) => (
  <a className={className} href={`mailto:${mail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}>{children ?? mail}</a>
)

/** A picture on the official website, never drawn larger than it is. */
export function Img({ name, lang, alt, eager, className }: { name: ImageKey; lang: Lang; alt?: string; eager?: boolean; className?: string }) {
  const i = IMAGES[name]
  return <img className={className} src={i.src} width={i.w} height={i.h} alt={alt ?? i.alt[lang]} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ maxWidth: `min(100%, ${i.w}px)` }} />
}

export const Rows = ({ rows }: { rows: [ReactNode, ReactNode][] }) => (
  <dl className="rows">{rows.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)

export const Todo = ({ lang, title, id, children }: { lang: Lang; title: string; id?: string; children: ReactNode }) => (
  <div className="todo" id={id}><p><strong>{words(lang).todo}: </strong>{title}</p>{children}</div>
)

export const comma = (n: number, lang: Lang) => n.toFixed(1).replace('.', lang === 'en' ? '.' : ',')

export const DocList = ({ docs, lang }: { docs: Doc[]; lang: Lang }) => (
  <ul className="docs">
    {docs.map((d) => (
      <li key={d.file}>
        <a href={DOC_BASE + d.file}>{d.name[lang]}</a>
        <span className="doc-info">PDF, {d.lang[lang]}, {comma(d.mb, lang)} MB</span>
      </li>
    ))}
  </ul>
)

export const Address = ({ lang }: { lang: Lang }) => (
  <>{address[lang].map((l) => <span key={l} className="line">{l}</span>)}</>
)

/** Address, phone, e-mail and hours; the same block on the home and the contact page. */
export function ContactRows({ lang }: { lang: Lang }) {
  const w = words(lang)
  return (
    <>
      <Rows rows={[
        [w.address, <><strong className="line">{company[lang]}</strong><Address lang={lang} /><a href={map}>{w.mapLink}</a></>],
        [w.phone, <Tel key="t" />],
        [w.mail, <Mail key="m" />],
        [w.hours, <>{hours[lang].map(([d, h]) => <span key={d} className="line hours"><span>{d}</span> <span className="nowrap">{h}</span></span>)}</>],
      ]} />
      <p className="note">{w.hoursNote}</p>
    </>
  )
}

/** How to ask for a price: at the end of every product page. */
export function Ask({ lang, about, source }: { lang: Lang; about?: string; source?: string }) {
  const w = words(lang)
  return (
    <aside className="ask">
      <div className="wrap ask-row">
        <div>
          <h2>{w.askTitle}</h2>
          <p>{w.ask}</p>
          {source && <p className="note">{w.source}{source}{w.sourceEnd}</p>}
        </div>
        <p className="actions">
          <Tel className="btn" />
          <Mail className="btn btn-line" subject={about ? `${w.askSubject}: ${about}` : w.askSubject}>{w.writeUs}</Mail>
        </p>
      </div>
    </aside>
  )
}
