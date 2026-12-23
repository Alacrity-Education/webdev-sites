import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RangePage } from '@/components/RangePage'
import { getRanges } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }
const DIR = 'produse/'

export const dynamicParams = false

const find = async ({ params }: Args) => {
  const slug = DIR + (await params).slug
  return (await getRanges()).find((r) => r.slug === slug)
}

export const generateStaticParams = async () =>
  (await getRanges()).filter((r) => r.slug.startsWith(DIR)).map((r) => ({ slug: r.slug.slice(DIR.length) }))

export default async function Page(args: Args) {
  const range = await find(args)
  if (!range) notFound()
  return <RangePage range={range} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const r = await find(args)
  return r ? metadataFor(`/${r.slug}`, `${r.title} | Coffee Expert`, r.description) : {}
}
