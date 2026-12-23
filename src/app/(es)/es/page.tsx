import type { Metadata } from 'next'
import { RenderPage } from '@/components/RenderPage'
import { getPage } from '@/data/site'
import { metadataOf } from '@/site/metadata'

export const generateMetadata = async (): Promise<Metadata> => {
  const page = (await getPage('es'))!
  return metadataOf(page.meta.title!, page.meta.description, '/es', 'es_ES')
}

export default async function Page() {
  return <RenderPage lang="es" page={(await getPage('es'))!} />
}
