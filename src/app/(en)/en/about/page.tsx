import { meta } from '@/site/pages'
import { About } from '@/views/About'

export const metadata = meta('about', 'en')

export default function Page() {
  return <About l="en" />
}
