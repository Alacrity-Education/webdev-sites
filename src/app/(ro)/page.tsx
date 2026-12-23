import { metadataFor, RenderPage } from '@/components/RenderPage'

export default function Home() {
  return <RenderPage lang="ro" />
}

export const generateMetadata = () => metadataFor('ro')
