import { Blocks } from '@/components/Blocks'
import { getPage } from '@/data'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta('home')
export default function Home() {
  return <Blocks layout={getPage('home')!.layout} />
}
