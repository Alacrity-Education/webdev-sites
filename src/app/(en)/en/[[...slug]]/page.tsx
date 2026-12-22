import React from 'react'
import { getPages } from '@/data/site'
import { pageMetadata, SitePage } from '../../../SitePage'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) => ((await params).slug ?? []).join('/')

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).map((p) => ({ slug: p.slug.en ? p.slug.en.split('/') : [] }))

export default async function Page({ params }: Args) {
  return <SitePage lang="en" slug={await slugOf(params)} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata('en', await slugOf(params))
