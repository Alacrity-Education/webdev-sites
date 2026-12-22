import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getGlobal } from '@/data/site'
import type { Block, Hero as HeroData } from '@/types'

type English = { title: string; description: string; hero: HeroData; layout: Block[] }

export default async function EnglishPage() {
  const page = await getGlobal<English>('en')
  return (
    <>
      <Hero hero={page.hero} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}

export const generateMetadata = async (): Promise<Metadata> => {
  const { title, description } = await getGlobal<English>('en')
  return { title, description, alternates: { canonical: '/en' } }
}
