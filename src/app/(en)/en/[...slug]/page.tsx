import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoutePage } from '@/site/components/Pages'
import { metadataFor } from '@/site/meta'
import { find, params } from '@/site/routes'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => params('en')

export const generateMetadata = async ({ params: p }: Args): Promise<Metadata> => {
  const route = await find('en', (await p).slug)
  return route ? metadataFor(route, 'en') : {}
}

export default async function Page({ params: p }: Args) {
  const route = await find('en', (await p).slug)
  if (!route) notFound()
  return <RoutePage lang="en" route={route} />
}
