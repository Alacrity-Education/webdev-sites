import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Facts } from '@/blocks/Facts/Component'
import { Paragraphs } from '@/components/Md'
import { Figure } from '@/components/Picture'
import { getPosts } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }))
export const dynamicParams = false

const find = async (slug: string) => (await getPosts()).find((p) => p.slug === slug)

export default async function PostPage({ params }: Args) {
  const post = await find((await params).slug)
  if (!post) notFound()
  const others = (await getPosts()).filter((p) => p.kind === post.kind && p.slug !== post.slug).slice(0, 3)
  return (
    <>
      <article className="wrap article">
        <p className="crumb">
          <Link href="/noutati">Noutăți și drumeții</Link>
        </p>
        <h1>{post.title}</h1>
        <p className="meta">
          {post.dateLabel}
          {post.kind === 'eveniment' && ', eveniment încheiat'}
        </p>
        {post.image && <Figure media={post.image} sizes="(min-width: 900px) 60vw, 100vw" />}
        <div className="article-body">
          <div className="prose">
            <Paragraphs text={post.body} />
          </div>
          {post.facts && <Facts items={post.facts} />}
          <p className="note">
            Sursa: <a href={post.source.href}>{post.source.label}</a>
          </p>
        </div>
      </article>
      <section className="band tone-mint">
        <div className="wrap">
          <h2>{post.kind === 'eveniment' ? 'Alte drumeții și evenimente' : 'Alte noutăți'}</h2>
          <ul className="post-rows post-rows-three">
            {others.map((p) => (
              <li key={p.slug}>
                <p className="meta">{p.dateLabel}</p>
                <h3>
                  <Link href={`/noutati/${p.slug}`}>{p.title}</Link>
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const post = await find((await params).slug)
  return post ? pageMetadata({ title: post.title, description: post.excerpt, path: `/noutati/${post.slug}`, image: post.image }) : {}
}
