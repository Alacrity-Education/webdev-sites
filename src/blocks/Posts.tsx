import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** content/globals/blog.json; `order` is the place on the company's blog, newest first. */
type Post = { title: string; topic: string; order: number; date: string; when: string; url: string }

const List: React.FC<{ items: Post[] }> = ({ items }) => (
  <ul className="posts">
    {items.map((p) => (
      <li key={p.url}>
        <A href={p.url}>{joined(p.title)}</A>
        <time dateTime={p.date}>{p.when}</time>
      </li>
    ))}
  </ul>
)

/** The company's articles, linked to its blog: the newest ones (`limit`), or all of them by topic. */
export async function Posts({ limit, actions, ...section }: SectionProps & { limit?: number; actions?: Action[] }) {
  const { items } = await getGlobal<{ items: Post[] }>('blog')
  return (
    <Section {...section}>
      {limit ? (
        <List items={[...items].sort((a, b) => a.order - b.order).slice(0, limit)} />
      ) : (
        [...new Set(items.map((p) => p.topic))].map((t) => (
          <div className="topic" key={t}>
            <h2>{t}</h2>
            <List items={items.filter((p) => p.topic === t)} />
          </div>
        ))
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
