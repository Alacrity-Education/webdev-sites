import React from 'react'
import { UPLOADS } from './nav'

export const Ext = ({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) => (
  <a href={href} className={className} rel="noopener">
    {children}
    <span aria-hidden="true">{'\u00a0↗'}</span>
    <span className="sr"> (pe alt site)</span>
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

export const Section = ({
  title,
  id,
  tint,
  children,
}: {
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

/** Files and pages on the official website. Short addresses are files in its uploads folder. */
export const Docs = ({ items }: { items: [string, string][] }) => (
  <ul className="docs">
    {items.map(([label, href]) => (
      <li key={label + href}>
        <Ext href={href.startsWith('http') ? href : UPLOADS + href}>{label}</Ext>
      </li>
    ))}
  </ul>
)
