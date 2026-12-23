import { meta } from '@/site/pages'
import { ServicePage } from '@/views/Services'

export const metadata = meta('road', 'ro')
export default function Page() {
  return <ServicePage l="ro" id="road" />
}
