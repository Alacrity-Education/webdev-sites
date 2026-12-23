import type React from 'react'

import { company } from '@/lib/data'
import { Icon, type IconName } from './Drawings'

export const CallButton = ({ children }: { children?: React.ReactNode }) => (
  <a className="button" href={company.phone.href}>{children ?? 'Sunați'} {company.phone.label}</a>
)

/** Title of an inner page, standing on the road, with a drawing at its right. */
export const PageHead = ({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <div className="page-head-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
      {children}
    </div>
    <div className="road" />
  </div>
)

export const Card = ({ icon, title, href, children }: { icon: IconName; title: string; href?: string; children: React.ReactNode }) => (
  <article className="card">
    <Icon name={icon} />
    <h3>{href ? <a href={href}>{title}</a> : title}</h3>
    <p>{children}</p>
  </article>
)

/** What the firm still has to supply. */
export const Missing = ({ items }: { items: string[] }) => (
  <aside className="missing">
    <h2>De completat</h2>
    <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    <p>Până atunci, aflați la telefon: <a href={company.phone.href}>{company.phone.label}</a>.</p>
  </aside>
)
