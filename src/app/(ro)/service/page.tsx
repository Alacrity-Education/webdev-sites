import { meta } from '@/site/lang'
import { Service } from '@/views/Service'

export const metadata = meta('ro', 'service', 'Service pentru camioane și semiremorci', 'Diagnoză, frâne, mecanică, electrică, climatizare, tinichigerie și ITP pentru camioane și semiremorci la Arad. Telefon 0729 039 048.')

export default function Page() {
  return <Service lang="ro" />
}
