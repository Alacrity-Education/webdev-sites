import type { ReactNode } from 'react'

import { EMAIL, FAX, LEGAL, MAILTO, MOBILE, PHONE, REQUEST, STREET, TOWN } from '@content/company'
import { full, srcSet, type Photo } from '@content/photos'

const hard = (s: string) => s.replaceAll(' ', ' ')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

export const Picture = ({ photo, sizes }: { photo: Photo; sizes: string }) => (
  <img src={full(photo)} srcSet={srcSet(photo)} sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
)

/** The double line from the logo and from the cab doors: level, then rising towards the back of the truck. */
export const Livery = ({ className = '' }: { className?: string }) => (
  <svg className={`livery ${className}`} viewBox="0 0 360 60" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <path className="livery-a" d="M-5000 42H-60L-10 8H360" />
    <path className="livery-b" d="M-5000 53H-56L-6 19H360" />
  </svg>
)

/** Top of every inner page. */
export const Head = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="head">
    <div className="wrap">
      <h1>{title}</h1>
      {children && <div className="lead">{children}</div>}
    </div>
    <Livery />
  </div>
)

export const Lines = () => (
  <dl className="lines">
    <div><dt>Mobil</dt><dd><Tel n={MOBILE} /></dd></div>
    <div><dt>Telefon</dt><dd><Tel n={PHONE} /></dd></div>
    <div><dt>Fax</dt><dd className="nowrap">{FAX}</dd></div>
    <div><dt>E-mail</dt><dd><Mail /></dd></div>
    <div><dt>Adresa</dt><dd>{LEGAL}<br />{STREET}<br />{TOWN}</dd></div>
  </dl>
)

/** How to ask for a transport: phone, or an e-mail with the questions already in it. */
export const Offer = () => (
  <section className="offer">
    <div className="wrap offer-row">
      <div>
        <h2>Cereți o ofertă de transport</h2>
        <p className="big-tel"><Tel n={MOBILE} /></p>
        <p>sau <Tel n={PHONE} /></p>
        <p className="buttons"><a className="btn btn-white" href={MAILTO}>Scrieți un e-mail</a></p>
      </div>
      <div>
        <h3>Ce să ne spuneți</h3>
        <ul>{REQUEST.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>
    </div>
  </section>
)
