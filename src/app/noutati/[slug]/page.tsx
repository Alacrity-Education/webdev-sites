import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Img } from '@/components/Img'
import { PageHead } from '@/components/PageHead'
import { Body, Links, SmartLink } from '@/components/Text'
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
          <Body parts={post.body} />
          <Links links={[{ label: 'Toate noutățile', href: '/noutati' }]} />
        </div>
        <aside>
          {post.image && <Img media={post.image} sizes="(max-width: 900px) 100vw, 30vw" />}
          <dl>
            <div><dt>Categorie</dt><dd>{post.kind}</dd></div>
            {post.when && <div><dt>Când</dt><dd>{post.when}</dd></div>}
            {post.where && <div><dt>Unde</dt><dd>{post.where}</dd></div>}
            <div><dt>Publicat de bibliotecă</dt><dd>{formatDate(post.publishedAt)}</dd></div>
          </dl>
          <p><SmartLink href={post.source}>Articolul original pe bjteleorman.ro</SmartLink></p>
        </aside>
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return metaFor({ title: post.title, description: post.summary, path: `/noutati/${post.slug}` })
}
