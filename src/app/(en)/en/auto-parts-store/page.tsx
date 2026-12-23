import { meta } from '@/site/lang'
import { Shop } from '@/views/Shop'

export const metadata = meta('en', 'shop', 'Auto parts store', 'Truck and trailer parts in the Manolo stores in Arad and Deva, Romania. Phone +40 723 382 195.')

export default function Page() {
  return <Shop lang="en" />
}
