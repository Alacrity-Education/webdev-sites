import { meta } from '@/site/lang'
import { Importer } from '@/views/Importer'

export const metadata = meta('ro', 'importer', 'Importator piese auto', 'Piese din import pentru punți și suprastructuri: BPW, SAF, ROR, Kögel, Krone, Schwarzmüller și altele.')

export default function Page() {
  return <Importer lang="ro" />
}
