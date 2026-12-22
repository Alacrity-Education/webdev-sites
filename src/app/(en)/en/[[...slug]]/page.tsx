import React from 'react'

import { findPages } from '@/components/site/content'

import { pageMetadata, SitePage } from '../../../SitePage'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async (params: Args['params']) => ['en', ...((await params).slug ?? [])].join('/')

export const dynamicParams = false

export async function generateStaticParams() {
  return (await findPages())
    .filter((p) => p.lang === 'en')
    .map((p) => ({ slug: p.slug.split('/').slice(1) }))
}

export default async function Page({ params }: Args) {
  return <SitePage slug={await slugOf(params)} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata(await slugOf(params))
