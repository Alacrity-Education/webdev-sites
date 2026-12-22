import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Facts } from '@/blocks/Facts/Component'
import { Section } from '@/blocks/Section/Component'
import { PostCard } from '@/components/Card'
import { PlainHero } from '@/components/Hero'
import { A, Paragraphs } from '@/components/Md'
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
    <article>
      <PlainHero title={post.title} crumb={<Link href="/noutati">Noutăți și drumeții</Link>}>
        <p className="lead">
          {post.dateLabel}
          {post.kind === 'eveniment' && ', eveniment încheiat'}
        </p>
      </PlainHero>
      <div className="wrap band article">
        {post.image && <Figure media={post.image} sizes="(min-width: 900px) 60vw, 100vw" />}
        <div className="article-body">
          <div className="prose">
            <Paragraphs text={post.body} />
          </div>
          {post.facts && <Facts items={post.facts} />}
          <p className="note">
            Sursa: <A href={post.source.href}>{post.source.label}</A>
          </p>
        </div>
      </div>
      <Section title={post.kind === 'eveniment' ? 'Alte drumeții și evenimente' : 'Alte noutăți'} tone="mint">
        <ul className="cards">
          {others.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </ul>
      </Section>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const post = await find((await params).slug)
  return post ? pageMetadata({ title: post.title, description: post.excerpt, path: `/noutati/${post.slug}`, image: post.image }) : {}
}
