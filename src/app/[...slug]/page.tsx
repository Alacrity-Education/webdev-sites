import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { WorkPage } from '@/components/WorkPage'
import { getPage, getPages, getWork, getWorks, SECTIONS, workPath } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () => [
  ...(await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') })),
  ...(await getWorks()).map((w) => ({ slug: workPath(w).slice(1).split('/') })),
]

export default async function Page({ params }: Args) {
  const path = (await params).slug.join('/')
  const page = await getPage(path)
  if (page) return <RenderPage page={page} />
  const work = await getWork(path)
  if (!work) notFound()
  return <WorkPage work={work} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const path = (await params).slug.join('/')
  const page = await getPage(path)
  if (page) return metadataFor(`/${path}`, page.meta.title ?? page.title, page.meta.description)
  const w = await getWork(path)
  if (!w) return {}
  const name = w.original && w.original !== w.title ? `${w.title} (${w.original})` : w.title
  return metadataFor(`/${path}`, w.title, w.summary ?? `${name}: photos of the work by MobiRomantik. ${SECTIONS[w.section].label}.`)
}
