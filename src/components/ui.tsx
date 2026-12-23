import Link from 'next/link'
import React from 'react'
import { type Lang, UI } from '@/i18n'
import type { Action, Mail, Media } from '@/types'

/** Text from the content files: **bold** and [link](address). Nothing else. */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Short hyphenated pairs, distances and French punctuation stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\p{L}{1,4})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(\d) (?=(?:km|cc|m|ani|ans|years)(?!\p{L}))/gu, '$1 ')
    .replace(/(nr\.|KingQuad|peste|over) (?=\d)/g, '$1 ')
    .replace(/ (?=[;:!?»])/g, ' ')
    .replace(/« /g, '« ')

export const A: React.FC<{ href: string; className?: string; lang: Lang; children: React.ReactNode }> = ({ href, className, lang, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true" className="ext">
            {'⁠ ↗'}
          </span>
          <span className="sr"> ({UI[lang].menu.external})</span>
        </>
      )}
    </a>
  )

export const Md: React.FC<{ lang: Lang; children: string }> = ({ lang, children }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    if (m.index > last) out.push(joined(children.slice(last, m.index)))
    out.push(
      m[1] ? (
        <strong key={m.index}>{joined(m[1])}</strong>
      ) : (
        <A href={m[3]!} key={m.index} lang={lang}>
          {joined(m[2]!)}
        </A>
      ),
    )
    last = m.index + m[0].length
  }
  out.push(joined(children.slice(last)))
  return <>{out}</>
}

export const Paragraphs: React.FC<{ lang: Lang; text?: string[] }> = ({ lang, text }) => (
  <>
    {text?.map((p, i) => (
      <p key={i}>
        <Md lang={lang}>{p}</Md>
      </p>
    ))}
  </>
)

/** The first button is filled, the others outlined. */
export const Buttons: React.FC<{ lang: Lang; actions?: Action[] }> = ({ lang, actions }) =>
  actions?.length ? (
    <p className="actions">
      {actions.map((a, i) => (
        <A className={i ? 'btn btn-line' : 'btn'} href={a.href} key={a.href} lang={lang}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null

/** An e-mail that already lists what the firm needs to know. */
export const mailto = (email: string, { subject, body }: Mail) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`

export const altOf = (m: Media, lang: Lang) => ({ ro: m.alt, en: m.altEn, fr: m.altFr })[lang]

/** A photo from content/media, linked from moto-land.ro. */
export const Picture: React.FC<{ media: Media; lang: Lang; className?: string; priority?: boolean; focus?: string }> = ({
  media,
  lang,
  className,
  priority,
  focus,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={altOf(media, lang)}
    className={className}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={focus ? { objectPosition: focus } : undefined}
    width={media.width}
  />
)
