import { About } from '@/components/pages'
import { meta } from '@/site/routes'

export const metadata = meta('ro', 'about')
export default function Page() {
  return <About l="ro" />
}
