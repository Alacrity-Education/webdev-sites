import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { SITE_NAME } from '@/utilities/site'

const find = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)

export async function SitePage({ lang, slug }: { lang: Lang; slug: string }) {
  const page = await find(lang, slug)
  if (!page) notFound()
  return (
    <>
      {slug && (
        <div className="page-head">
          <div className="wrap">
            <h1>{page.title}</h1>
            {page.lead && <p className="lead">{page.lead}</p>}
          </div>
        </div>
      )}
      <RenderBlocks blocks={page.layout} lang={lang} />
    </>
  )
}

export const slugParams = async (lang: Lang) =>
  (await getPages(lang)).map((p) => ({ slug: p.slug ? p.slug.split('/') : [] }))

export const pageMetadata = async (lang: Lang, slug: string): Promise<Metadata> => {
  const page = await find(lang, slug)
  if (!page) return {}
  const title = slug ? `${page.title} | ${SITE_NAME}` : page.title
  const { description } = page
  const url = pathOf({ slug: { ro: page.slug } }, lang)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'ro_RO',
      title,
      description,
      url,
      images: ['/og.jpg'],
    },
  }
}
