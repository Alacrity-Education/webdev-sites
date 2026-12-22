import type { ReactNode } from 'react'

import { t } from '@/site/strings'
import type { Lang } from '@/site/routes'

/** Text with one picture beside it; the picture comes second in the document. */
export const Duo = ({ image, children }: { image: ReactNode; children: ReactNode }) => (
  <div className="duo"><div>{children}</div>{image}</div>
)

export function PageHead({ title, lead, trail, image, children }: {
  title: string; lead?: ReactNode; trail?: ReactNode; image?: ReactNode; children?: ReactNode
}) {
  const text = (
    <>
      {trail && <p className="trail">{trail}</p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </>
  )
  return <header className="page-head"><div className="wrap">{image ? <Duo image={image}>{text}</Duo> : text}</div></header>
}

/** Marks something the official site does not say. Every one of these is listed in the findings file. */
export const Placeholder = ({ children }: { children: ReactNode }) => <p className="placeholder">{children}</p>

export const Ext = ({ to, lang, children, className }: { to: string; lang: Lang; children: ReactNode; className?: string }) => (
  <a href={to} rel="noopener" className={className}>{children}<span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> {t(lang).external}</span></a>
)

export const BoxOffice = ({ lang }: { lang: Lang }) => {
  const ro = lang === 'ro'
  const days: [string, string[]][] = [
    [ro ? 'Luni' : 'Monday', ['09:00–13:00']],
    [ro ? 'Marți' : 'Tuesday', ['09:00–13:00']],
    [ro ? 'Miercuri' : 'Wednesday', ['12:00–16:00']],
    [ro ? 'Joi' : 'Thursday', ['09:00–13:00', '17:00–18:45']],
    [ro ? 'În zi de concert' : 'On concert days', ['09:00–13:00', '17:00–18:45']],
  ]
  return (
    <table className="hours">
      <caption className="sr">{ro ? 'Orar casierie' : 'Box office hours'}</caption>
      <tbody>{days.map(([d, h]) => <tr key={d}><th scope="row">{d}</th><td>{h.map((x) => <span key={x}>{x}</span>)}</td></tr>)}</tbody>
    </table>
  )
}
