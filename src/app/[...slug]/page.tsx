import React from 'react'
import { getPages } from '@/data/site'
import { pageMetadata, SitePage } from '../SitePage'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.slug).map((p) => ({ slug: p.slug.split('/') }))

export default async function Page({ params }: Args) {
  return <SitePage slug={(await params).slug.join('/')} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata((await params).slug.join('/'))
