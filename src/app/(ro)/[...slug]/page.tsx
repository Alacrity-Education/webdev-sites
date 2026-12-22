import React from 'react'
import { pageMetadata, SitePage, slugParams } from '../../SitePage'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () => (await slugParams('ro')).filter((p) => p.slug.length)

export default async function Page({ params }: Args) {
  return <SitePage lang="ro" slug={(await params).slug.join('/')} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata('ro', (await params).slug.join('/'))
