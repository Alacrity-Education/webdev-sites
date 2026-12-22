import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { type Block, RenderBlocks } from '@/blocks/RenderBlocks'
import { data } from '@/data'
import { generateMeta } from '@/utilities/generateMeta'

import type { Lang } from './content'
import { Shell } from './document'

/** A page file holds one language; `twin` names the slug of the same page in the other one. */
type PageDoc = { slug: string; lang: Lang; twin: string; layout: Block[]; meta: object }
type Args = { params: Promise<{ path?: string[] }> }

const href = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

const pages = async (lang: Lang) => {
  const res = await data.find({ collection: 'pages', limit: 0, depth: 3 })
  const all = res.docs as unknown as PageDoc[]
  for (const p of all)
    if (all.find((q) => q.slug === p.twin)?.twin !== p.slug) throw new Error(`content/pages: "${p.slug}" has no twin`)
  return all.filter((p) => p.lang === lang)
}

export const pagesOf = (lang: Lang) => {
  const root = lang === 'ro' ? 'home' : 'en'
  const find = async (params: Args['params']) => {
    const path = (await params).path
    const slug = path?.length ? (lang === 'ro' ? path : ['en', ...path]).join('/') : root
    return (await pages(lang)).find((p) => p.slug === slug)
  }
  return {
    params: async () =>
      (await pages(lang)).map(({ slug }) => ({
        path: slug === root ? [] : slug.split('/').slice(lang === 'ro' ? 0 : 1),
      })),
    metadata: async ({ params }: Args): Promise<Metadata> => {
      const page = await find(params)
      if (!page) return {}
      const meta = await generateMeta({ doc: page as never, path: href(page.slug) })
      const [ro, en] = lang === 'ro' ? [page.slug, page.twin] : [page.twin, page.slug]
      return { ...meta, alternates: { ...meta.alternates, languages: { ro: href(ro), en: href(en) } } }
    },
    Page: async ({ params }: Args) => {
      const page = await find(params)
      if (!page) notFound()
      return (
        <Shell lang={lang} twin={href(page.twin)}>
          <RenderBlocks blocks={page.layout} lang={lang} />
        </Shell>
      )
    },
  }
}
