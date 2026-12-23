import { EMAIL, MAP, PHONE, REQUEST, STREET, TOWN } from '@content/company'

export const nb = (s: string) => s.replaceAll(' ', ' ')
export const telHref = `tel:+4${PHONE.replaceAll(' ', '')}`
const offerHref = `mailto:${EMAIL}?subject=${encodeURIComponent('Cerere de ofertă pentru transport')}&body=${encodeURIComponent(
  `Bună ziua,\r\n\r\n${REQUEST.map(([r]) => `${r}: `).join('\r\n')}\r\nTelefonul meu: \r\n`,
)}`

export const Tel = () => <a className="tel" href={telHref}>{nb(PHONE)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
export const Buttons = () => (
  <p className="buttons">
    <a className="btn" href={telHref}>Sunați la {nb(PHONE)}</a>
    <a className="btn btn-line" href={offerHref}>Cereți ofertă prin e-mail</a>
  </p>
)

export const Address = () => (
  <>
    <p>{STREET.split(', ').map(nb).join(', ')}<br />{nb(TOWN)}</p>
    <p><a href={MAP}>Căutați adresa pe hartă</a></p>
  </>
)

/** What the firm still has to supply. */
export const Gap = ({ items }: { items: string[] }) => (
  <div className="gap">
    <p><strong>De completat de firmă</strong></p>
    <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
  </div>
)

export const PageHead = ({ title, lead }: { title: string; lead: string }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
    </div>
  </div>
)
