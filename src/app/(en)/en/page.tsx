import { meta } from '@/site/lang'
import { Home } from '@/views/Home'

export const metadata = meta('en', 'home', 'Manolo Arad: international transportation, truck service and auto parts', 'International road freight, truck and trailer service and auto parts store in Arad, Romania, since 1994. Phone +40 257 279 542.')

export default function Page() {
  return <Home lang="en" />
}
