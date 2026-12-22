import type { Metadata } from 'next'

import Page, { generateMetadata as metaFor } from './[slug]/page'

const params = Promise.resolve({})

export default function Home() {
  return <Page params={params} />
}

export const generateMetadata = (): Promise<Metadata> => metaFor({ params })
