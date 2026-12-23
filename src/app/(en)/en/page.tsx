import { metadataFor, RenderPage } from '@/components/RenderPage'

export default function Page() {
  return <RenderPage slug="en" />
}

export const generateMetadata = () => metadataFor('en')
