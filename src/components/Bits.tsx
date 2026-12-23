import { EMAIL, MOBILES } from '@content/company'
import { T, type Lang } from '@content/texts'

import { Road } from './Drawings'

const NB = ' '
export const nb = (s: string) => s.replaceAll(' ', NB)
export const intl = (n: string) => '+4' + n
export const telHref = (n: string) => `tel:${intl(n).replaceAll(' ', '')}`
/** 0741 514 141 in Romanian, +40 741 514 141 elsewhere. */
export const shown = (n: string, l: Lang) => nb(l === 'ro' ? n : n.replace(/^0/, '+40 '))

export const Tel = ({ n, l }: { n: string; l: Lang }) => <a className="tel" href={telHref(n)}>{shown(n, l)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

export const Actions = ({ l }: { l: Lang }) => (
  <p className="buttons">
    <a className="btn" href={telHref(MOBILES[0])}>{T[l].ui.call} {shown(MOBILES[0], l)}</a>
    <a className="btn btn-line" href={`mailto:${EMAIL}?subject=${encodeURIComponent(T[l].mail.subject)}&body=${encodeURIComponent(T[l].mail.body.replaceAll('\n', '\r\n'))}`}>{T[l].ui.write}</a>
  </p>
)

/** Something the company still has to supply. */
export const Gap = ({ l, children }: { l: Lang; children: string }) => (
  <p className="gap"><strong>{T[l].ui.gap}</strong> {children}</p>
)

export const PageHead = ({ title, lead }: { title: string; lead: string }) => (
  <div className="page-head">
    <Road />
    <div className="wrap"><h1>{title}</h1><p className="lead">{lead}</p></div>
  </div>
)

export const Offer = ({ l }: { l: Lang }) => (
  <section className="offer">
    <div className="wrap section">
      <div><h2>{T[l].offer.title}</h2><p className="lead">{T[l].offer.text}</p></div>
      <Actions l={l} />
    </div>
  </section>
)
