import React from 'react'

export const Ext = ({ href, children, className, lang = 'ro' }: {
  href: string
  children: React.ReactNode
  className?: string
  lang?: 'ro' | 'en'
}) => (
  <a href={href} className={className} rel="noopener">
    {children}
    <span aria-hidden="true">{'\u00a0↗'}</span>
    <span className="sr"> ({lang === 'en' ? 'on another website' : 'pe alt site'})</span>
  </a>
)

/** Something the theatre still has to supply. */
export const Todo = ({ children }: { children: React.ReactNode }) => (
  <p className="todo">
    <strong>De completat:</strong> {children}
  </p>
)

export const PageHead = ({ title, children }: { title: string; children?: React.ReactNode }) => (
  <header className="head">
    <div className="wrap">
      <h1>{title}</h1>
      {children && <div className="lead">{children}</div>}
    </div>
  </header>
)

export const Section = ({ title, id, tint, children }: {
  title?: string
  id?: string
  tint?: boolean
  children: React.ReactNode
}) => (
  <section id={id} className={tint ? 'section tint' : 'section'}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  </section>
)

export const Fact = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <dt>{title}</dt>
    <dd>{children}</dd>
  </div>
)

/** Links to documents or pages on other websites, one per line. */
export const Docs = ({ items }: { items: { label: string; href: string; note?: string }[] }) => (
  <ul className="docs">
    {items.map((i) => (
      <li key={i.href}>
        <Ext href={i.href}>{i.label}</Ext>
        {i.note && <span>{i.note}</span>}
      </li>
    ))}
  </ul>
)
