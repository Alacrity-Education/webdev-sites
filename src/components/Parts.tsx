import type { ReactNode } from 'react'

import type { Img } from '@/site/data'

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className}>
    {children}
    <span aria-hidden="true">&nbsp;↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

export const Photo = ({ img, eager, sizes = '100vw', alt }: { img: Img; eager?: boolean; sizes?: string; alt?: string }) => (
  <img
    src={img.url}
    srcSet={img.variants && img.variants.length > 1 ? img.variants.map((v) => `${v.url} ${v.width}w`).join(', ') : undefined}
    sizes={img.variants && img.variants.length > 1 ? sizes : undefined}
    alt={alt ?? img.alt}
    width={img.width}
    height={img.height}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    style={img.focus ? { objectPosition: img.focus } : undefined}
  />
)

/** *cursiv* și [text](/adresă) în textele din content/. */
export const Rich = ({ children }: { children: string }) => (
  <>
    {children.split(/(\*[^*]+\*|\[[^\]]+\]\([^)]+\))/).map((s, i) => {
      if (s.startsWith('*')) return <em key={i}>{s.slice(1, -1)}</em>
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(s)
      if (!link) return s
      const href = link[2]!.replaceAll('\u2060', '')
      return href.startsWith('http') ? <Ext key={i} href={href}>{link[1]}</Ext> : <a key={i} href={href}>{link[1]}</a>
    })}
  </>
)

export const PageHead = ({ kicker, title, lead, banner, children }: { kicker?: string; title: string; lead?: string; banner?: Img; children?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap page-title">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
    {banner && (
      <div className="banner">
        <Photo img={banner} eager />
      </div>
    )}
  </div>
)

/** Loc marcat pentru ce nu este publicat și trebuie completat de muzeu. */
export const Missing = ({ items }: { items: string[] }) => (
  <div className="missing" role="note">
    <strong>De completat de muzeu</strong>
    <ul>{items.map((m) => <li key={m}>{m}</li>)}</ul>
  </div>
)

export const Card = ({ href, image, title, text, drawing }: { href: string; image: Img; title: string; text: string; drawing?: boolean }) => (
  <a className="card" href={href} data-drawing={drawing || undefined}>
    <span className="card-photo"><Photo img={image} alt="" sizes="(max-width: 600px) 40vw, 380px" /></span>
    <span className="card-text">
      <span className="card-title">{title}</span>
      <span>{text}</span>
    </span>
  </a>
)
