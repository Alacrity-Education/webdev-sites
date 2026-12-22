import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Img } from '@/components/Img'
import { PageHead } from '@/components/PageHead'
import { Body, Links } from '@/components/Text'
import { getPost, getPosts } from '@/data'
import { formatDate } from '@/lib/dates'
import { metaFor } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }))

export default async function PostPage({ params }: Args) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return (
    <article>
      <PageHead title={post.title} lead={post.summary} />
      <div className="wrap post">
        <div className="prose">
          <p className="meta">Publicat pe blogul bibliotecii la {formatDate(post.publishedAt)}</p>
          <Body parts={post.body} />
        </div>
        {post.images.length > 0 && (
          <ul className="gallery">
            {post.images.map((m) => <li key={m.id}><Img media={m} sizes="(max-width: 700px) 100vw, 50vw" /></li>)}
          </ul>
        )}
        <Links links={[{ label: 'Toate activitățile', href: '/activitati' }, { label: 'Articolul original', href: post.source }]} />
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return metaFor({ title: post.title, description: post.summary, path: `/activitati/${post.slug}` })
}
