import React from 'react'
import type { Action, Post } from '@/types'
import Link from 'next/link'
import { getPosts } from '@/data/site'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from '../Section/Component'

/** News or past events, newest first. Every item shows its date. */
export const PostsBlock: React.FC<SectionProps & { kind: Post['kind']; limit?: number; action?: Action; layout?: 'cards' | 'rows' }> = async ({ kind, limit, action, layout = 'rows', ...section }) => {
  const posts = (await getPosts()).filter((p) => p.kind === kind).slice(0, limit)
  return (
    <Section {...section} wide={layout === 'cards'}>
      <ul className={layout === 'cards' ? 'post-cards' : 'post-rows'}>
        {posts.map((p) => (
          <li key={p.slug}>
            {p.image && <Picture media={p.image} sizes={layout === 'cards' ? '(min-width: 900px) 33vw, 100vw' : '12rem'} />}
            <p className="meta">
              {p.dateLabel}
              {p.kind === 'eveniment' && ', încheiat'}
            </p>
            <h3>
              <Link href={`/noutati/${p.slug}`}>{p.title}</Link>
            </h3>
            <p>{p.excerpt}</p>
          </li>
        ))}
      </ul>
      {action && (
        <p className="actions">
          <A href={action.href} className="arrow">
            {action.label}
          </A>
        </p>
      )}
    </Section>
  )
}
