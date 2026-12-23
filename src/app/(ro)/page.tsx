import { Home } from '@/components/pages'
import { meta } from '@/site/routes'

export const metadata = meta('ro', 'home')
export default function Page() {
  return <Home l="ro" />
}
