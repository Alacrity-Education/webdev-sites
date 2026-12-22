import { notFound } from 'next/navigation'
import { Inner } from '@/components/Pages'
import { keyOf, PAGE_KEYS, slugOf } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => PAGE_KEYS.map((k) => ({ slug: slugOf(k, 'en') }))

export const generateMetadata = async ({ params }: Args) => {
  const key = keyOf((await params).slug, 'en')
  return key ? pageMetadata(key, 'en') : {}
}

export default async function Page({ params }: Args) {
  const key = keyOf((await params).slug, 'en')
  if (!key) notFound()
  return <Inner lang="en" page={key} />
}
