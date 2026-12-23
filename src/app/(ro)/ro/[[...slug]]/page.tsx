import React from 'react'
import { pageMetadata, SitePage, slugParams } from '../../../SitePage'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) => ((await params).slug ?? []).join('/')

export const dynamicParams = false

export const generateStaticParams = () => slugParams('ro')

export default async function Page({ params }: Args) {
  return <SitePage lang="ro" slug={await slugOf(params)} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata('ro', await slugOf(params))
