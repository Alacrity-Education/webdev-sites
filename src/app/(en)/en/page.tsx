import { PageView, pageMeta } from '@/components/views'

export default function Home() {
  return <PageView lang="en" slug="home" />
}

export const generateMetadata = () => pageMeta('en', 'home')
