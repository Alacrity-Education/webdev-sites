import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ModelPage } from '@/components/ModelPage'
import { RenderPage } from '@/components/RenderPage'
import { getModels, getPage, getPages, modelPath } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () => [
  ...(await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') })),
  ...(await getModels()).map((m) => ({ slug: modelPath(m).slice(1).split('/') })),
]

const find = async ({ params }: Args) => {
  const slug = (await params).slug.join('/')
  return { slug, page: await getPage(slug), model: (await getModels()).find((m) => modelPath(m) === `/${slug}`) }
}

export default async function Page(args: Args) {
  const { page, model } = await find(args)
  if (model) return <ModelPage model={model} />
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { slug, page, model } = await find(args)
  if (model) return pageMetadata({ slug, title: model.name, meta: { description: model.text } })
  return page ? pageMetadata(page) : {}
}
