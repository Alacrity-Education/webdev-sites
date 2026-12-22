import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Blocks, InnerPage } from '@/components/InnerPage'
import { getPages } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getPages()).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
}

const load = async ({ params }: Args) => {
  const { slug } = await params
  return (await getPages()).find((p) => p.slug === slug) ?? notFound()
}

export default async function Page(args: Args) {
  const page = await load(args)
  return (
    <InnerPage path={`/${page.slug}`} title={page.title} lead={page.lead}>
      <Blocks blocks={page.blocks} />
    </InnerPage>
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const page = await load(args)
  return pageMeta(`/${page.slug}`, page.meta.title, page.meta.description)
}
