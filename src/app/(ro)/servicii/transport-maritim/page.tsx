import { meta } from '@/site/pages'
import { ServicePage } from '@/views/Services'

export const metadata = meta('sea', 'ro')
export default function Page() {
  return <ServicePage l="ro" id="sea" />
}
