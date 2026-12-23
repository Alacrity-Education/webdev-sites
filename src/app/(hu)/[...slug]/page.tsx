import React from 'react'
import { pageMetadata, SitePage, slugParams } from '../../SitePage'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () => (await slugParams('hu')).filter((p) => p.slug.length)

export default async function Page({ params }: Args) {
  return <SitePage lang="hu" slug={(await params).slug.join('/')} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata('hu', (await params).slug.join('/'))
