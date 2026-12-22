import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export default async function EnglishPage() {
  const page = await getPage('en')
  if (!page) notFound()
  return <RenderPage page={page} lang="en" />
}

export async function generateMetadata() {
  const page = await getPage('en')
  return page ? pageMetadata({ ...page.meta, path: '/en', locale: 'en_GB' }) : {}
}
