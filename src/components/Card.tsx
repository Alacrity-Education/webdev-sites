import Link from 'next/link'
import React from 'react'
import type { Media, Post, Trail } from '@/types'
import { A, Md } from './Md'
import { Picture } from './Picture'
import { Waymark } from './Waymark'

/** The one card: image, title, short text. */
export const Card: React.FC<{ title: string; href?: string; date?: string; meta?: string; text?: string; image?: Media }> = ({ title, href, date, meta, text, image }) => (
  <li className="card">
    {image && <Picture media={image} sizes="(min-width: 900px) 33vw, 100vw" />}
    <div className="card-text">
      {date && <p className="meta">{date}</p>}
      <h3>{href ? <A href={href}>{title}</A> : title}</h3>
      {meta && <p className="meta">{meta}</p>}
      {text && (
        <p>
          <Md>{text}</Md>
        </p>
      )}
    </div>
  </li>
)

export const PostCard: React.FC<{ post: Post }> = ({ post: p }) => (
  <Card title={p.title} href={`/noutati/${p.slug}`} date={p.dateLabel + (p.kind === 'eveniment' ? ', încheiat' : '')} text={p.excerpt} image={p.image} />
)

export const TrailCard: React.FC<{ trail: Trail }> = ({ trail: t }) => (
  <li className="card card-trail">
    <Waymark mark={t.waymark} />
    <div>
      <h3>
        <Link href={`/trasee/${t.number}`}>{t.to}</Link>
      </h3>
      <p>
        din {t.from}, <span className="nowrap">{t.summer}</span>
      </p>
    </div>
  </li>
)
