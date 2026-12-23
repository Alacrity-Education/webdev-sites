import { meta } from '@/site/lang'
import { Shop } from '@/views/Shop'

export const metadata = meta('ro', 'shop', 'Magazin piese auto', 'Piese pentru camioane și semiremorci în magazinele Manolo din Arad și Deva. Telefon 0723 382 195.')

export default function Page() {
  return <Shop lang="ro" />
}
