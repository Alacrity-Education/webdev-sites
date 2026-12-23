import type { ReactNode } from 'react'

import { EMAIL } from '@content/company'
import { type PhotoName, photos } from '@content/photos'
import { type Lang, url } from '@/site/pages'

/** "Ro-Ro" that does not break after the hyphen. */
export const RORO = 'Ro-⁠Ro'
export const nb = (s: string) => s.replaceAll(' ', ' ')
export const telHref = (n: string) => `tel:${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

export function Picture({ name, l, sizes, eager, className }: { name: PhotoName; l: Lang; sizes: string; eager?: boolean; className?: string }) {
  const p: { w: number[]; width: number; height: number; alt: Record<Lang, string>; focus?: string } = photos[name]
  return (
    <img
      className={className}
      src={`/images/${name}-${p.w[Math.min(1, p.w.length - 1)]}.webp`}
      srcSet={p.w.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={p.alt[l]}
      style={p.focus ? { objectPosition: p.focus } : undefined}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  )
}

/** Something the company still has to supply. */
export const Gap = ({ l, children }: { l: Lang; children: ReactNode }) => (
  <p className="gap"><strong>{l === 'ro' ? 'De completat de firmă.' : 'To be completed by the company.'}</strong> {children}</p>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="wrap page-head">
    <h1>{title}</h1>
    {lead && <p className="lead">{lead}</p>}
  </div>
)

export const OfferLink = ({ l }: { l: Lang }) => (
  <a className="btn" href={`${url('contact', l)}#${l === 'ro' ? 'oferta' : 'quote'}`}>{l === 'ro' ? 'Cereți o ofertă' : 'Request a quote'}</a>
)

export const Rows = ({ rows, wide }: { rows: [ReactNode, ReactNode][]; wide?: boolean }) => (
  <dl className={wide ? 'rows rows-text' : 'rows'}>{rows.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)

/** Access map. The labels are HTML over the drawing, so they keep their size on phones. */
export function AccessMap({ l }: { l: Lang }) {
  const ro = l === 'ro'
  const at = (left: number, top: number) => ({ left: `${left}%`, top: `${top}%` })
  return (
    <figure className="map">
      <div className="map-box">
        <img src="/images/drum-de-acces.svg" width={1200} height={965} loading="lazy" alt={ro ? 'Hartă: drumul DN39 trece canalul la Agigea, apoi DN39A duce de la Eforie Nord la Poarta 10 și la Dana PL6' : 'Map: road DN39 crosses the canal at Agigea, then DN39A leads from Eforie Nord to Gate 10 and berth PL6'} />
        <div aria-hidden="true">
          <span className="pin" style={at(67.6, 46)}>{ro ? 'Dana PL6' : 'Berth PL6'}</span>
          <span className="pin" style={at(65.8, 56.9)}>{ro ? 'Poarta 10' : 'Gate 10'}</span>
          <span className="road" style={at(20.5, 66)}>DN39</span>
          <span className="road" style={at(42, 84.6)}>DN39A</span>
          <span style={at(13, 51)}>Agigea</span>
          <span style={at(37, 95.5)}>Eforie Nord</span>
          <span className="sea" style={at(68, 80)}>{ro ? 'Marea Neagră' : 'Black Sea'}</span>
          <span className="sea wide-only" style={at(30, 19.5)}>{ro ? 'Canalul Dunăre–Marea Neagră' : 'Danube–Black Sea Canal'}</span>
        </div>
      </div>
      <figcaption className="small">© <a href="https://www.openstreetmap.org/copyright">{ro ? 'contribuitorii OpenStreetMap' : 'OpenStreetMap contributors'}</a></figcaption>
    </figure>
  )
}
