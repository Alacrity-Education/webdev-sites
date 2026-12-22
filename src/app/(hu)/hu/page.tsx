import { PageView, pageMeta } from '@/components/views'

export default function Home() {
  return <PageView lang="hu" slug="home" />
}

export const generateMetadata = () => pageMeta('hu', 'home')
