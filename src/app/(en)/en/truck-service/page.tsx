import { meta } from '@/site/lang'
import { Service } from '@/views/Service'

export const metadata = meta('en', 'service', 'Truck and trailer service', 'Diagnosis, brakes, mechanical and electrical repairs, air conditioning and bodywork for trucks and trailers in Arad, Romania. Phone +40 729 039 048.')

export default function Page() {
  return <Service lang="en" />
}
