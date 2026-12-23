import { meta } from '@/site/pages'
import { Certificates } from '@/views/Certificates'

export const metadata = meta('certificates', 'en')

export default function Page() {
  return <Certificates l="en" />
}
