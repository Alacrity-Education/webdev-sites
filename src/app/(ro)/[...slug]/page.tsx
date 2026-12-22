import React from 'react'
import { getPages } from '@/data/site'
import { pageMetadata, SitePage } from '../../SitePage'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.slug.ro).map((p) => ({ slug: p.slug.ro.split('/') }))

export default async function Page({ params }: Args) {
  return <SitePage lang="ro" slug={(await params).slug.join('/')} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata('ro', (await params).slug.join('/'))
