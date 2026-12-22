import React from 'react'
import type { Action, Post } from '@/types'
import { getPosts } from '@/data/site'
import { PostCard } from '@/components/Card'
import { Buttons } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

/** News or past events, newest first. Every item shows its date. */
export const PostsBlock: React.FC<SectionProps & { kind: Post['kind']; limit?: number; actions?: Action[] }> = async ({ kind, limit, actions, ...section }) => {
  const posts = (await getPosts()).filter((p) => p.kind === kind).slice(0, limit)
  return (
    <Section {...section}>
      <ul className="cards">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
