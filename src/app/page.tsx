import PageTemplate, { generateMetadata as pageMetadata } from './[...slug]/page'

const params = Promise.resolve({})

export default function Home() {
  return <PageTemplate params={params} />
}

export const generateMetadata = () => pageMetadata({ params })
