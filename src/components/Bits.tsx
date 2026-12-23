import type { ReactNode } from 'react'

import { MAIL, PHONES, READ, timetable } from '@content/company'
import type { Photo } from '@content/photos'

export const tel = (n: string) => `tel:+4${n.replaceAll(' ', '')}`
const solid = (n: string) => n.replaceAll(' ', ' ')

export const Tel = ({ n }: { n: string }) => <a className="tel" href={tel(n)}>{solid(n)}</a>
export const CallButton = () => <a className="btn" href={tel(PHONES[0])}>Sună {solid(PHONES[0])}</a>
export const Mail = () => <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
export const AllPhones = () => <><Tel n={PHONES[0]} />, <Tel n={PHONES[1]} /> sau <Tel n={PHONES[2]} /></>
export const PhoneList = () => (
  <ul className="phones">
    {PHONES.map((n) => <li key={n}><Tel n={n} /></li>)}
  </ul>
)

/** Something the official site does not publish. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie.</strong> {children}</p>
)

export const Picture = ({ photo, eager, className }: { photo: Photo; eager?: boolean; className?: string }) => (
  <img
    className={className}
    src={photo.url}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    style={{ objectPosition: photo.focus }}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

type Page = { label: string; url: string }
export const Source = ({ pages }: { pages: Page[] }) => (
  <p className="small">
    {pages.length > 1 ? 'Surse' : 'Sursa'}: daghemana.ro,{' '}
    {pages.map((p, i) => <span key={p.url}>{i > 0 && ' și '}<a href={p.url}>{p.label}</a></span>)}
    {pages.length > 1 ? ', pagini nedatate, citite' : ', pagină nedatată, citită'} la {READ}.
  </p>
)

export function Timetable() {
  return (
    <>
      <p className="warn"><strong>Sunați înainte de a pleca:</strong> orarul publicat nu are dată și nu arată zilele de circulație. <AllPhones />.</p>
      <table className="times">
        <caption className="sr">Orarul curselor Daghemana, așa cum este publicat pe site-ul oficial</caption>
        <thead>
          <tr><th scope="col">Ruta</th><th scope="col">Dus</th><th scope="col">Întors</th></tr>
        </thead>
        <tbody>
          {timetable.map((r) => (
            <tr key={r.to}>
              <th scope="row">Câmpia Turzii – <span className="nowrap">{r.to}</span></th>
              {([['Dus', r.out], ['Întors', r.back]] as const).map(([label, times]) => (
                <td key={label} data-label={label}>
                  <ul>{times.map((t) => <li key={t}>{t}</li>)}</ul>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>„Dus” și „Întors” sunt denumirile din orarul oficial, care nu precizează localitatea de plecare pentru fiecare coloană.</p>
    </>
  )
}

const body = 'Bună ziua,\n\nAș dori o ofertă pentru închirierea unui autocar sau microbuz.\n\nData și ora plecării:\nLocul plecării:\nDestinația:\nData întoarcerii:\nNumărul de persoane:\nTelefon:\n'
export const OfferMail = ({ className = 'btn btn-line' }: { className?: string }) => (
  <a className={className} href={`mailto:${MAIL}?subject=${encodeURIComponent('Cerere de ofertă: închiriere autocar sau microbuz')}&body=${encodeURIComponent(body)}`}>
    Cere ofertă prin e-mail
  </a>
)
