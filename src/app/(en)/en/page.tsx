import { metadataFor, PageBySlug } from '@/components/PageBySlug'

export default function Home() {
  return <PageBySlug slug="en" />
}
export const generateMetadata = () => metadataFor('en')
