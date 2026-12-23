import type { ReactNode } from 'react'

import { EMAIL, type Dept } from '@content/company'
import type { Photo } from '@content/photos'

const hard = (s: string) => s.replaceAll(' ', '\u00a0')
export const telHref = (n: string) => `tel:+4${n.replaceAll(' ', '')}`

export const Tel = ({ n }: { n: string }) => <a className="tel" href={telHref(n)}>{hard(n)}</a>
export const Mail = ({ to = EMAIL }: { to?: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>
export const CallButton = ({ n, line }: { n: string; line?: boolean }) => (
  <a className={line ? 'btn btn-line' : 'btn'} href={telHref(n)}>Sunați la {hard(n)}</a>
)

/** Something the company still has to supply. */
export const Gap = ({ children }: { children: ReactNode }) => (
  <p className="gap"><strong>De completat de companie:</strong> {children}</p>
)

export const Picture = ({ photo }: { photo: Photo }) => (
  <img src={photo.url} width={photo.width} height={photo.height} alt={photo.alt} style={{ objectPosition: photo.focus }} loading="lazy" />
)

/** Small photos in a row, never wider than the originals. */
export const Shots = ({ items, kind = '' }: { items: { photo: Photo; caption?: string }[]; kind?: '' | 'shots-tall' | 'shots-large' }) => (
  <ul className={`shots ${kind}`}>
    {items.map(({ photo, caption }) => (
      <li key={photo.url}>{caption ? <figure><Picture photo={photo} /><figcaption>{caption}</figcaption></figure> : <Picture photo={photo} />}</li>
    ))}
  </ul>
)

/** Phone numbers and e-mail of one department. */
export const Reach = ({ dept, title }: { dept: Dept; title?: string }) => (
  <div className="reach">
    <p className="reach-name">{title ?? dept.name}</p>
    <dl>
      {dept.phones.map((p) => <div key={p.n}><dt>{p.kind}</dt><dd><Tel n={p.n} /></dd></div>)}
      <div><dt>E-mail</dt><dd><Mail to={dept.email} /></dd></div>
    </dl>
  </div>
)

/** Top of every inner page: title and lead on the left, whom to call on the right. */
export const Head = ({ title, lead, aside, children }: { title: string; lead: ReactNode; aside?: ReactNode; children?: ReactNode }) => (
  <div className="head">
    <div className={aside ? 'wrap head-row' : 'wrap'}>
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      {aside}
    </div>
  </div>
)
