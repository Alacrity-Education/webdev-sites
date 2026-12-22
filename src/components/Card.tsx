import type { ReactNode } from 'react'

/** The one card of the site: concerts, festivals, news and ensembles all use it. */
export function Card({ id, href, title, image, meta, badge, struck, level = 3, children }: {
  id?: string; href?: string; title: string; image?: ReactNode; meta?: ReactNode; badge?: string
  struck?: boolean; level?: 2 | 3 | 4; children?: ReactNode
}) {
  const H = `h${level}` as 'h3'
  return (
    <li className="card" id={id}>
      {image}
      <div className="card-body">
        {meta && <p className="card-meta">{meta}</p>}
        <H className={struck ? 'struck' : undefined}>{href ? <a className="card-link" href={href}>{title}</a> : title}</H>
        {badge && <p className="badge">{badge}</p>}
        {children}
      </div>
    </li>
  )
}
