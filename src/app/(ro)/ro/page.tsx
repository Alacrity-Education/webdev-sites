import { PageView, pageMeta } from '@/components/views'

export default function Home() {
  return <PageView lang="ro" slug="home" />
}

export const generateMetadata = () => pageMeta('ro', 'home')
