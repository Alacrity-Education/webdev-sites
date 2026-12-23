import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPages, pairs, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { LANGUAGES, siteName } from '@/utilities/site'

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
  const plain = page.title.replaceAll('­', '')
  const title = slug ? `${plain} | ${siteName(lang)}` : plain
  const { description } = page
  const url = pathOf(page)
  const languages: Record<string, string> = { [lang]: url }
  for (const l of LANGUAGES) {
    const other = (await pairs(lang, l))[url]
    if (other?.same) languages[l] = other.href
  }
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      siteName: siteName(lang),
      locale: { hu: 'hu_HU', ro: 'ro_RO', en: 'en_GB' }[lang],
      title,
      description,
      url,
      images: ['/og.jpg'],
    },
  }
}
