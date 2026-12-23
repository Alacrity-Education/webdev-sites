import { meta } from '@/site/lang'
import { Importer } from '@/views/Importer'

export const metadata = meta('en', 'importer', 'Auto parts importer', 'Imported axle and superstructure parts: BPW, SAF, ROR, Kögel, Krone, Schwarzmüller and others.')

export default function Page() {
  return <Importer lang="en" />
}
