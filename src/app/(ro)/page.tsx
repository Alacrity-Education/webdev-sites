import { metadataFor, PageBySlug } from '@/components/PageBySlug'

export default function Home() {
  return <PageBySlug slug="home" />
}
export const generateMetadata = () => metadataFor('home')
