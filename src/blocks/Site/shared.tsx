import Link from 'next/link'
import React from 'react'

export type Action = { label: string; href: string; note?: string }

/** One link, whichever way it points. Links that leave the site say so. */
export const SmartLink: React.FC<Action & { className?: string }> = ({ label, href, className }) => {
  const external = /^https?:/.test(href)
  if (external || /^(tel|mailto):/.test(href))
    return (
      <a href={href} className={className} {...(external ? { rel: 'noopener' } : {})}>
        {label}
        {external && (
          <>
            <span aria-hidden="true">&nbsp;↗</span>
            <span className="sr-only"> (pe alt site)</span>
          </>
        )}
      </a>
    )
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  )
}

/** The first link is the filled button, the others are outlined. */
export const Actions: React.FC<{ links?: Action[] }> = ({ links }) =>
  links?.length ? (
    <div className="actions">
      {links.map((l, i) => (
        <SmartLink key={l.href} {...l} className={i === 0 ? 'button' : 'button is-quiet'} />
      ))}
    </div>
  ) : null

export type SectionProps = { id?: string; title?: string; text?: string; tone?: 'tint' }

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({
  id,
  title,
  text,
  tone,
  children,
}) => (
  <section id={id} className={tone === 'tint' ? 'section is-tint' : 'section'}>
    <div className="wrap">
      {title && (
        <div className="section-head">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
      )}
      {children}
    </div>
  </section>
)

/** A gap only the school can fill. Shown on purpose, so nobody mistakes it for a fact. */
export const Todo: React.FC<{ children?: React.ReactNode }> = ({ children }) =>
  children ? (
    <p className="todo">
      <strong>De completat de liceu:</strong> {children}
    </p>
  ) : null
