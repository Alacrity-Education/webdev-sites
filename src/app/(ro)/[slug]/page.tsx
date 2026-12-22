import { notFound } from 'next/navigation'
import { Inner } from '@/components/Pages'
import { keyOf, PAGE_KEYS, slugOf } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => PAGE_KEYS.map((k) => ({ slug: slugOf(k, 'ro') }))

export const generateMetadata = async ({ params }: Args) => {
  const key = keyOf((await params).slug, 'ro')
  return key ? pageMetadata(key, 'ro') : {}
}

export default async function Page({ params }: Args) {
  const key = keyOf((await params).slug, 'ro')
  if (!key) notFound()
  return <Inner lang="ro" page={key} />
}
