import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Img } from '@/components/Img'
import { PageHead } from '@/components/PageHead'
import { Body, Links } from '@/components/Text'
import { getMedia, getPost, getPosts } from '@/data'
import { formatDate } from '@/lib/dates'
import { metaFor } from '@/lib/meta'

/** Building with the round window, in every article heading; the article's own picture stands beside the text. */
const HEAD_IMAGE = 6

type Args = { params: Promise<{ slug: string }> }

export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }))

export default async function PostPage({ params }: Args) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return (
    <article>
      <PageHead title={post.title} lead={post.summary} image={getMedia(HEAD_IMAGE)} />
      <div className="wrap post">
        <aside>
          <dl>
            <div><dt>Categorie</dt><dd>{post.kind}</dd></div>
            {post.when && <div><dt>Când</dt><dd>{post.when}</dd></div>}
            {post.where && <div><dt>Unde</dt><dd>{post.where}</dd></div>}
            <div><dt>Publicat de bibliotecă</dt><dd>{formatDate(post.publishedAt)}</dd></div>
          </dl>
          <p><a href={post.source}>Articolul original pe bjteleorman.ro</a></p>
        </aside>
        <div className="prose reading">
          <Body parts={post.body} />
          <Links links={[{ label: 'Toate noutățile', href: '/noutati' }]} />
        </div>
        {post.image && <figure><Img media={post.image} sizes="(max-width: 900px) 100vw, 30vw" /></figure>}
      </div>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return metaFor({ title: post.title, description: post.summary, path: `/noutati/${post.slug}` })
}
