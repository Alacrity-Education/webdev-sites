import React from 'react'
import type { Photo } from '../content'
import type { Lang } from '../i18n'
import { Pic } from './Pic'

/** One photograph, one title, at most one button. */
export function Hero({
  photo,
  lang,
  title,
  children,
}: {
  photo: Photo
  lang: Lang
  title: string
  children?: React.ReactNode
}) {
  return (
    <section className="hero">
      <Pic className="hero-img" eager lang={lang} photo={photo} />
      <div className="hero-text">
        <div className="wrap">
          <h1>{title}</h1>
          {children}
        </div>
      </div>
    </section>
  )
}
