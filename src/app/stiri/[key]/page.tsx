import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Article } from '@/blocks/site/News'
import { getNews } from '@/components/site/content'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ key: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getNews()).map(({ key }) => ({ key }))
}

export default async function NewsPage({ params }: Args) {
  const { key } = await params
  const news = await getNews()
  const i = news.findIndex((n) => n.key === key)
  if (i < 0) notFound()
  return <Article item={news[i]!} newer={news[i - 1]} older={news[i + 1]} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { key } = await params
  const item = (await getNews()).find((n) => n.key === key)
  if (!item) return {}
  const title = titleFor(item.title)
  const url = `/stiri/${key}`
  return {
    title,
    description: item.excerpt,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: item.excerpt, url }),
  }
}
