import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { type Lang, T } from '@/i18n'
import type { Action, Media } from '@/types'

/** What every section of a page may have around its own part. */
export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale' | 'green'
  /** A photo beside the section (home page, laboratory, about). */
  image?: Media
  /** Official logos, shown whole above the text. */
  logos?: Media
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
  source?: string
}

export const Photo: React.FC<{ image: Media; lang: Lang; eager?: boolean; className?: string }> = ({ image, lang, eager, className = 'photo' }) => (
  <img
    alt={lang === 'en' ? (image.altEn ?? image.alt) : image.alt}
    className={className}
    height={image.height}
    loading={eager ? 'eager' : 'lazy'}
    src={image.url}
    width={image.width}
  />
)

/** The title, then the rest. With `image`, the photo stands beside both on wide screens. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = (props) => {
  const { lang, title, text, tone, id, image, logos, actions, missing, source, children } = props
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className={image ? 'wrap with-photo' : 'wrap'}>
        <div className="flow">
          {logos && <Photo className="logos" image={logos} lang={lang} />}
          {title && <h2>{title}</h2>}
          {text && (
            <div className="prose stack">
              {text.map((p) => (
                <p key={p}>
                  <Md lang={lang}>{p}</Md>
                </p>
              ))}
            </div>
          )}
          {children}
          <Buttons actions={actions} lang={lang} />
          {missing && (
            <p className="placeholder">
              <strong>{T[lang].missing}</strong> <Md lang={lang}>{missing}</Md>
            </p>
          )}
          {source && (
            <p className="source">
              <Md lang={lang}>{source}</Md>
            </p>
          )}
        </div>
        {image && <Photo image={image} lang={lang} />}
      </div>
    </section>
  )
}
