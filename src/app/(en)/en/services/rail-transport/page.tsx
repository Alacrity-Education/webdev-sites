import { meta } from '@/site/pages'
import { ServicePage } from '@/views/Services'

export const metadata = meta('rail', 'en')
export default function Page() {
  return <ServicePage l="en" id="rail" />
}
