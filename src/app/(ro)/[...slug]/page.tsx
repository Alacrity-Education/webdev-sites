import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoutePage } from '@/site/components/Pages'
import { metadataFor } from '@/site/meta'
import { find, params } from '@/site/routes'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false
export const generateStaticParams = () => params('ro')

export const generateMetadata = async ({ params: p }: Args): Promise<Metadata> => {
  const route = await find('ro', (await p).slug)
  return route ? metadataFor(route, 'ro') : {}
}

export default async function Page({ params: p }: Args) {
  const route = await find('ro', (await p).slug)
  if (!route) notFound()
  return <RoutePage lang="ro" route={route} />
}
