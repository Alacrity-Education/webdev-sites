import { meta } from '@/site/pages'
import { Services } from '@/views/Services'

export const metadata = meta('services', 'ro')

export default function Page() {
  return <Services l="ro" />
}
