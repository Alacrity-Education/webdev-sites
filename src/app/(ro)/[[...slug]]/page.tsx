import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage, RenderPlot } from '@/components/RenderPage'
import { getPage, getPages, getPlots, plotUrl } from '@/data/site'
import { metadataOf } from '@/site/metadata'
import { addressOf, num, SITE_NAME } from '@/site/strings'

type Args = { params: Promise<{ slug?: string[] }> }
const slugOf = async ({ params }: Args) => (await params).slug?.join('/') ?? 'home'
const plotOf = async (slug: string) => (await getPlots()).find((p) => plotUrl(p) === `/${slug}`)

export const dynamicParams = false
export const generateStaticParams = async () => [
  ...(await getPages()).filter((p) => p.slug !== 'es').map((p) => ({ slug: p.slug === 'home' ? [] : [p.slug] })),
  ...(await getPlots()).map((p) => ({ slug: ['terenuri', p.slug] })),
]

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const slug = await slugOf(args)
  const plot = await plotOf(slug)
  if (plot) {
    const text = `${plot.use}, ${num(plot.area)} m², județul ${plot.county}. ${plot.short}`
    return metadataOf(`Teren de vânzare ${plot.name} | ${SITE_NAME}`, text, plotUrl(plot))
  }
  const page = await getPage(slug)
  if (!page) return {}
  return metadataOf(page.meta.title ?? `${page.title} | ${SITE_NAME}`, page.meta.description, addressOf(slug))
}

export default async function Page(args: Args) {
  const slug = await slugOf(args)
  const plot = await plotOf(slug)
  if (plot) return <RenderPlot plot={plot} />
  const page = await getPage(slug)
  if (!page) notFound()
  return <RenderPage page={page} />
}
