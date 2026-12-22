import React from 'react'
import type { Lang, Photo } from '../content'
import { Pic } from './ui'

/** First screen: one photograph; the fir trees come from the slope in ACDB's logo. */
export const Hero = ({ photo, title, lang = 'ro', children }: { photo: Photo; title: string; lang?: Lang; children: React.ReactNode }) => (
  <section className="hero">
    <div className="hero-top">
      <Pic className="hero-pic" eager lang={lang} photo={photo} />
      <div aria-hidden="true" className="firs" />
    </div>
    <div className="hero-text">
      <div className="wrap">
        <h1>{title}</h1>
        <div>{children}</div>
      </div>
    </div>
  </section>
)
