import React from 'react'

import { findPages } from '@/components/site/content'

import { pageMetadata, SitePage } from '../../SitePage'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await findPages())
    .filter((p) => p.lang === 'ro' && p.slug !== 'home')
    .map((p) => ({ slug: p.slug.split('/') }))
}

export default async function Page({ params }: Args) {
  return <SitePage slug={(await params).slug.join('/')} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata((await params).slug.join('/'))
