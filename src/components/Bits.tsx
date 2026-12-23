import type { ReactNode } from 'react'

import { EMAIL, MOBILE, PHONE } from '@content/company'
import { type PhotoName, photos } from '@content/photos'
import { type Lang, tr } from '@/site/pages'

export const nb = (s: string) => s.replaceAll(' ', ' ')
export const telHref = (n: string) => `tel:${n.replaceAll(' ', '')}`
export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{nb(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** An e-mail with the lines a forwarder needs already written. */
export const requestFields = {
  ro: ['Marfa', 'Greutate și dimensiuni', 'De unde pleacă', 'Unde ajunge', 'Când'],
  en: ['Goods', 'Weight and dimensions', 'From', 'To', 'When'],
}
export const requestHref = (l: Lang) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(tr(l, 'Cerere de ofertă', 'Quote request'))}&body=${encodeURIComponent(requestFields[l].map((f) => `${f}: `).join('\r\n'))}`

/** Linked photo; the box cuts off its light frame. */
export function Photo({ name, l, eager, className = '' }: { name: PhotoName; l: Lang; eager?: boolean; className?: string }) {
  const p: { url: string; width: number; height: number; alt: Record<Lang, string>; focus?: string } = photos[name]
  return (
    <div className={`photo ${className}`}>
      <img src={p.url} width={p.width} height={p.height} alt={p.alt[l]} style={p.focus ? { objectPosition: p.focus } : undefined} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
    </div>
  )
}

export const OfferPanel = ({ l }: { l: Lang }) => (
  <aside className="offer" aria-labelledby="oferta">
    <h2 id="oferta">{tr(l, 'Cereți o ofertă', 'Request a quote')}</h2>
    <p><Tel n={PHONE} /><Tel n={MOBILE} /></p>
    <a className="btn" href={requestHref(l)}>{tr(l, 'Scrieți un e-mail', 'Write an e-mail')}</a>
  </aside>
)

/** Title, then the photo with the offer panel beside it. */
export const Opening = ({ l, title, lead, photo }: { l: Lang; title: string; lead: ReactNode; photo: PhotoName }) => (
  <div className="wrap opening">
    <h1>{title}</h1>
    <p className="lead">{lead}</p>
    <div className="stage">
      <Photo name={photo} l={l} eager />
      <OfferPanel l={l} />
    </div>
  </div>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="wrap opening">
    <h1>{title}</h1>
    {lead && <p className="lead">{lead}</p>}
  </div>
)

/** Something the company still has to supply. */
export const Gap = ({ l, children }: { l: Lang; children: ReactNode }) => (
  <p className="gap"><strong>{tr(l, 'De completat de firmă.', 'To be completed by the company.')}</strong> {children}</p>
)

export const Rows = ({ rows }: { rows: readonly (readonly [ReactNode, ReactNode])[] }) => (
  <dl className="rows">{rows.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)

const at = (left: number, top: number) => ({ left: `${left}%`, top: `${top}%` })
const Credit = ({ l, children }: { l: Lang; children?: ReactNode }) => (
  <figcaption className="small">{children} © <a href="https://www.openstreetmap.org/copyright">{tr(l, 'contribuitorii OpenStreetMap', 'OpenStreetMap contributors')}</a></figcaption>
)

/** Constanța to Rotterdam by river. The labels are HTML over the drawing, so they keep their size on phones. */
export const RiverMap = ({ l }: { l: Lang }) => (
  <figure className="map">
    <div className="map-box sea">
      <img src="/images/constanta-rotterdam.svg" width={1200} height={610} loading="lazy" alt={tr(l, 'Hartă: drumul pe apă de la Constanța la Rotterdam, pe Dunăre, Main și Rin, prin Serbia, Ungaria, Slovacia și Austria', 'Map: the waterway from Constanța to Rotterdam on the Danube, Main and Rhine, through Serbia, Hungary, Slovakia and Austria')} />
      <div aria-hidden="true">
        <span className="port right" style={at(97.5, 82)}>Constanța</span>
        <span className="port" style={at(6.3, 4.6)}>Rotterdam</span>
        <span className="river-name" style={at(15.2, 14)}>{tr(l, 'Rin', 'Rhine')}</span>
        <span className="river-name" style={at(22, 20)}>Main</span>
        <span className="river-name" style={at(77, 88)}>{tr(l, 'Dunăre', 'Danube')}</span>
        <span style={at(36.5, 56)}>Austria</span>
        <span style={at(58.5, 39.5)}>{tr(l, 'Slovacia', 'Slovakia')}</span>
        <span style={at(60.5, 58)}>{tr(l, 'Ungaria', 'Hungary')}</span>
        <span style={at(60.2, 94)}>Serbia</span>
      </div>
    </div>
  </figure>
)

export const StreetMap = ({ l }: { l: Lang }) => (
  <figure className="map">
    <div className="map-box">
      <img src="/images/strada-primaverii.svg" width={1200} height={753} loading="lazy" alt={tr(l, 'Hartă: blocul St6 de pe Strada Primăverii, între Strada Farului și Strada Făgetului', 'Map: building St6 on Strada Primăverii, between Strada Farului and Strada Făgetului')} />
      <div aria-hidden="true">
        <span className="port" style={at(64.5, 38)}>Orion Logistics</span>
        <span style={{ ...at(44.2, 20), rotate: '80deg' }}>Str. Primăverii</span>
        <span style={{ ...at(28, 83), rotate: '-48deg' }}>Str. Farului</span>
        <span className="far" style={{ ...at(83, 93.5), rotate: '-31deg' }}>Str. Făgetului</span>
      </div>
    </div>
    <Credit l={l} />
  </figure>
)
