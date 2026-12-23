import Link from 'next/link'
import React from 'react'
import { Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCompany } from '@/data/site'
import type { Action, Media } from '@/types'

/** First screen, built like the office's mark: a black corner over a picture that takes the place of the square. */
export async function Opening({ title, text, image, caption, href, actions }: { title: string; text: string; image: Media; caption: string; href: string; actions: Action[] }) {
  const c = await getCompany()
  return (
    <section className="wrap opening">
      <div className="opening-mark">
        <div className="opening-title">
          <h1>{title}</h1>
        </div>
        <div className="opening-photo">
          <Picture eager media={image} />
        </div>
        <div className="opening-side">
          <p className="lead">{text}</p>
          <div>
            <p className="opening-phones">
              {c.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
            </p>
            <Buttons actions={actions} />
          </div>
        </div>
      </div>
      <p className="caption">
        <Link href={href}>{caption}</Link>
      </p>
    </section>
  )
}
