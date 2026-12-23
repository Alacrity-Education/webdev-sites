import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectPage } from '@/components/ProjectPage'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages, getProjects, hasPage, projectHref } from '@/data/site'
import { metadataFor, pageMetadata, SITE_NAME } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

const project = async (path: string) => (await getProjects()).find((p) => hasPage(p) && projectHref(p) === `/${path}`)

export const generateStaticParams = async () => [
  ...(await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') })),
  ...(await getProjects()).filter(hasPage).map((p) => ({ slug: projectHref(p).slice(1).split('/') })),
]

export default async function Page({ params }: Args) {
  const path = (await params).slug.join('/')
  const page = await getPage(path)
  if (page) return <RenderPage page={page} />
  const p = await project(path)
  if (!p) notFound()
  return <ProjectPage project={p} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const path = (await params).slug.join('/')
  const page = await getPage(path)
  if (page) return pageMetadata(page)
  const p = await project(path)
  return p ? metadataFor(projectHref(p), `${p.title}, ${p.place} | ${SITE_NAME}`, p.description!) : {}
}
