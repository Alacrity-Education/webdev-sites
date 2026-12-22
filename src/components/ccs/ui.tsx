import Link from 'next/link'
import React from 'react'

import type { Club, Img } from './content'
import { GLYPHS, type GlyphName } from './glyphPaths'

/** A drawing from the CCS logo. Decorative: always sits next to a text label. */
export const Glyph: React.FC<{ name: GlyphName; className?: string }> = ({ name, className }) => {
  const g = GLYPHS[name]
  return (
    <svg className={className} viewBox={`0 0 ${g.w} ${g.h}`} aria-hidden="true" focusable="false">
      <g transform={`translate(0 ${g.h}) scale(.1 -.1)`}>
        <path d={g.d} fill="currentColor" fillRule="evenodd" />
      </g>
    </svg>
  )
}

/** Image with the smaller copies made by scripts/add-image.mjs in its srcset. */
export const Photo: React.FC<{
  image: Img
  sizes?: string
  eager?: boolean
  className?: string
  focus?: string
  alt?: string
}> = ({ image, sizes = '100vw', eager, className, focus, alt }) => {
  const set = [...Object.values(image.sizes ?? {}), image]
    .map((s) => `${s.url} ${s.width}w`)
    .join(', ')
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      srcSet={set}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
      style={focus ? { objectPosition: focus } : undefined}
    />
  )
}

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#')

/** Internal links go through next/link, the rest are plain anchors. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) =>
  isInternal(href) ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} rel={href.startsWith('http') ? 'noopener' : undefined} {...rest}>
      {children}
    </a>
  )

/** Paragraph text from JSON; the only markup understood is [label](href). */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      return m ? (
        <A key={i} href={m[2]!}>
          {m[1]}
        </A>
      ) : (
        part
      )
    })}
  </>
)

/** Something the institution has not published. Visible on purpose. */
export const Missing: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="missing">
    <strong>De completat</strong> <span>{children}</span>
  </p>
)

/** A club's picture: its photo, or a drawn tile when no usable photo is published. */
export const ClubPicture: React.FC<{ club: Club; sizes?: string; eager?: boolean }> = ({
  club,
  sizes,
  eager,
}) =>
  club.image ? (
    <Photo image={club.image} sizes={sizes} eager={eager} className="club-picture" />
  ) : (
    <div className={`club-picture club-tile tone-${club.tone ?? 'petrol'}`}>
      <Glyph name={club.glyph} />
    </div>
  )
