import { pageMeta, SitePage } from '@/components/site/pages'

export default function Home() {
  return <SitePage slug="home" />
}

export const generateMetadata = () => pageMeta('home')
