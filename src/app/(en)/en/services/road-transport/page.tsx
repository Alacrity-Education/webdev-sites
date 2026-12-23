import { meta } from '@/site/pages'
import { ServicePage } from '@/views/Services'

export const metadata = meta('road', 'en')
export default function Page() {
  return <ServicePage l="en" id="road" />
}
