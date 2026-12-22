import type { ReactNode } from 'react'

/** The one card of the site: concerts, news, projects and documents all use it. */
export function Card({ id, href, external, title, image, meta, level = 3, children }: {
  id?: string; href?: string; external?: string; title: string; image?: ReactNode; meta?: ReactNode
  level?: 2 | 3 | 4; children?: ReactNode
}) {
  const H = `h${level}` as 'h3'
  return (
    <li className="card" id={id}>
      {image}
      <div className="card-body">
        {meta && <p className="card-meta">{meta}</p>}
        <H>{href ? <a className="card-link" href={href} rel={external ? 'noopener' : undefined}>{title}{external && <><span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> {external}</span></>}</a> : title}</H>
        {children}
      </div>
    </li>
  )
}
