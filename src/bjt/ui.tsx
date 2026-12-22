import Link from 'next/link'
import React from 'react'
import type { Img } from './types'

const isExternal = (href: string) => /^https?:/.test(href)

/** Internal links use the router; external ones carry an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({
  href,
  className,
  children,
}) =>
  href.startsWith('/') || href.startsWith('#') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href} {...(isExternal(href) ? { rel: 'noopener' } : {})}>
      {children}
      {isExternal(href) && (
        <>
          <span aria-hidden="true" className="ext">
            ↗
          </span>
          <span className="sr-only"> (site extern)</span>
        </>
      )}
    </a>
  )

/** Inline marks for text fields: [text](url), **bold**, {{De completat: …}}. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\{\{[^}]+\}\})/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
      if (link)
        return (
          <A href={link[2]!} key={i}>
            {link[1]}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (part.startsWith('{{'))
        return (
          <mark className="placeholder" key={i}>
            {part.slice(2, -2)}
          </mark>
        )
      return <React.Fragment key={i}>{part}</React.Fragment>
    })}
  </>
)

export const Paras: React.FC<{ items?: string[] }> = ({ items }) => (
  <>
    {items?.map((p, i) => (
      <p key={i}>
        <Rich text={p} />
      </p>
    ))}
  </>
)

/** The export has no image optimiser; the two prepared widths are enough. */
export const Photo: React.FC<{ img: Img; sizes?: string; eager?: boolean; className?: string }> = ({
  img,
  sizes = '100vw',
  eager,
  className,
}) => {
  const small = img.sizes?.small
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={img.alt}
      className={className}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      height={img.height}
      loading={eager ? 'eager' : 'lazy'}
      sizes={small ? sizes : undefined}
      src={img.url}
      srcSet={small ? `${small.url} ${small.width}w, ${img.url} ${img.width}w` : undefined}
      width={img.width}
    />
  )
}

/** The library's own spiral stair, redrawn: stepped white panels with keyhole
 *  openings and an oxblood handrail. The openings are real holes, so the photo
 *  behind shows through. */
export const Balustrade: React.FC = () => {
  const W = 110
  const RISE = 13
  const N = 18
  const H = 330
  const top = (i: number) => H - 70 - i * RISE
  const joints = Array.from({ length: N - 1 }, (_, i) => i + 1)
  let d = `M0 ${H}`
  for (let i = 0; i < N; i++) d += `L${i * W} ${top(i)}L${(i + 1) * W} ${top(i)}`
  d += `L${N * W} ${H}Z`
  for (const i of joints) {
    const x = i * W
    const y = top(i) + 44
    d += `M${x - 9} ${top(i - 1)}L${x} ${top(i - 1)}L${x} ${top(i)}L${x + 9} ${top(i)}L${x + 9} ${y - 16}A19 19 0 1 1 ${x - 9} ${y - 16}Z`
  }
  const rail = (x: number) => H - 142 - (x / W) * RISE
  return (
    <svg
      aria-hidden="true"
      className="balustrade"
      focusable="false"
      preserveAspectRatio="xMinYMax slice"
      viewBox={`0 0 ${N * W} ${H}`}
    >
      <path d={d} fill="var(--plaster)" fillRule="evenodd" />
      {joints.map((i) => (
        <rect
          fill="var(--rail)"
          height={top(i) + 46 - rail(i * W)}
          key={i}
          width="6"
          x={i * W - 3}
          y={rail(i * W)}
        />
      ))}
      <path
        d={`M-10 ${rail(-10)}L${N * W + 10} ${rail(N * W + 10)}`}
        fill="none"
        stroke="var(--rail)"
        strokeWidth="12"
      />
    </svg>
  )
}
