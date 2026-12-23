import type { Metadata } from 'next'
import { ProjectPage } from '@/components/ProjectPage'
import { getProjects } from '@/data/site'
import { projectMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getProjects()).flatMap((p) => (p.slug ? [{ slug: p.slug.en }] : []))

export default async function Page({ params }: Args) {
  return <ProjectPage lang="en" slug={(await params).slug} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> =>
  projectMetadata('en', (await params).slug)
