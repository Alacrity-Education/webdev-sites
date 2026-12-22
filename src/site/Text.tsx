import React from 'react'

export const SITE_OFICIAL = 'https://palatulcopiilorcraiova.ro'
export const TELEFON = '0351 413 110'

/** Keeps "într-o", "site-ul" and "8:00–9:50", "nr. 20" and the phone number on one line. */
export const tipo = (s: string) =>
  s.replace(/(\p{L})-(?=\p{L})/gu, '$1-⁠').replace(/(\d)–(?=\d)/g, '$1⁠–⁠').replace(/\b(nr\.|prof\.|ora|sala|sună la|întreabă la) (?=\S)/gi, '$1 ').replace(/0351 413 110/g, '0351 413 110')

const extern = (url: string) => /^https?:/.test(url)

export const Leg = ({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) => (
  <a href={url} className={className}>
    {children}
    {extern(url) && (
      <>
        <span aria-hidden="true" className="ext"> ↗</span>
        <span className="ascuns"> (pe alt site)</span>
      </>
    )}
  </a>
)

export type Actiune = { label: string; url: string }
export const Actiuni = ({ actiuni }: { actiuni?: Actiune[] }) =>
  actiuni?.length ? (
    <p className="actiuni">
      {actiuni.map((a, i) => <Leg key={a.url} url={a.url} className={i ? 'buton buton-2' : 'buton'}>{tipo(a.label)}</Leg>)}
    </p>
  ) : null

/** A fact the organisation has not published yet. */
export const Lipsa = ({ children }: { children: React.ReactNode }) => (
  <p className="lipsa"><strong>De completat:</strong> {typeof children === 'string' ? tipo(children) : children}</p>
)
