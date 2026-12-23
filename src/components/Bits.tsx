import type { ReactNode } from 'react'

import { EMAIL, MAP, PHONE, REQUEST, STREET, TOWN } from '@content/company'

export const nb = (s: string) => s.replaceAll(' ', ' ')
export const telHref = `tel:+4${PHONE.replaceAll(' ', '')}`
const requestHref = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă pentru transport')}&body=${encodeURIComponent(
  `Bună ziua,\r\n\r\n${REQUEST.map((r) => `${r}: `).join('\r\n')}\r\n`,
)}`

export const Tel = () => <a className="tel" href={telHref}>{nb(PHONE)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const CallButton = () => <a className="btn" href={telHref}>Sunați la {nb(PHONE)}</a>
export const MailButton = () => <a className="btn btn-line" href={requestHref}>Cereți ofertă prin e-mail</a>

/** Something the firm has not published. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de firmă:</strong> {children}</p>
)

export const Address = () => (
  <>
    <p>{nb(STREET)}, {TOWN}</p>
    <p><a href={MAP}>Căutați strada pe hartă</a></p>
    <p>Vă rugăm să sunați înainte de a veni.</p>
  </>
)

/** The list of details that help with an offer, next to the two ways of asking for one. */
export const Request = () => (
  <div className="request">
    <div>
      <p>{'Ca să primiți o ofertă, spuneți-\u2060ne:'}</p>
      <ul className="ask">{REQUEST.map((r) => <li key={r}>{r}</li>)}</ul>
    </div>
    <div>
      <p className="buttons"><CallButton /><MailButton /></p>
      <p className="small">Butonul de e-mail deschide un mesaj în care lista este deja scrisă. Îl completați și îl trimiteți la <Mail />.</p>
    </div>
  </div>
)

export const PageHead = ({ title, lead }: { title: string; lead?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  </div>
)

/** A title on the left and its text on the right, on the crossing lines of the logo. */
export const Cross = ({ title, id, children }: { title: string; id?: string; children: ReactNode }) => (
  <section className="cross wrap" id={id}>
    <h2>{title}</h2>
    <div className="cross-body">{children}</div>
  </section>
)
