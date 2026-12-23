import { meta } from '@/site/pages'
import { About } from '@/views/About'

export const metadata = meta('about', 'ro')

export default function Page() {
  return <About l="ro" />
}
