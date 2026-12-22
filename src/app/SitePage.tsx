import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Text } from '@/components/ui'
import { getPages } from '@/data/site'
import { SITE_NAME } from '@/utilities/site'

const find = async (slug: string) => (await getPages()).find((p) => p.slug === slug)

export async function SitePage({ slug }: { slug: string }) {
  const page = await find(slug)
  if (!page) notFound()
  return (
    <>
      {slug && (
        <div className="page-head">
          <div className="wrap">
            <h1 className="barred">{page.title}</h1>
            {page.lead && (
              <p className="lead">
                <Text>{page.lead}</Text>
              </p>
            )}
          </div>
        </div>
      )}
      <RenderBlocks blocks={page.layout} />
    </>
  )
}

export const pageMetadata = async (slug: string): Promise<Metadata> => {
  const page = await find(slug)
  if (!page) return {}
  const title = slug ? `${page.title} | ${SITE_NAME}` : page.title
  const { description } = page
  const url = `/${slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url, images: ['/og.jpg'] },
  }
}
