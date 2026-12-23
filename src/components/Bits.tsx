import type { ReactNode } from 'react'

import { EMAIL, MOBILE, PHONE } from '@content/company'

const hard = (s: string) => s.replaceAll(' ', '\u00a0')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

/** Title of an inner page, over the line of the logo that breaks into road dashes. */
export const Head = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    <div className="road-line" aria-hidden="true"><i /><i /><i /></div>
    {children}
  </div>
)

export const Phones = () => (
  <dl className="phones">
    <div><dt>Telefon</dt><dd><Tel n={PHONE} /></dd></div>
    <div><dt>Mobil</dt><dd><Tel n={MOBILE} /></dd></div>
    <div><dt>E-mail</dt><dd><Mail /></dd></div>
  </dl>
)
