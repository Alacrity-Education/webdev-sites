import { metadataFor, RenderPage } from '@/components/RenderPage'

export default function Page() {
  return <RenderPage slug="home" />
}

export const generateMetadata = () => metadataFor('home')
