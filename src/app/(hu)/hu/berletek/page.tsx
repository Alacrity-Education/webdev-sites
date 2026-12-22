import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { SubscriptionsPage } from '@/site/pages/Subscriptions'

export const metadata = pageMeta(
  'hu',
  ROUTES.subscriptions,
  'Bérletek 2026–2027',
  'A szatmárnémeti Északi Színház három előadása Nagykárolyban, 75 és 150 lej közötti bérletekkel. Árak és vásárlás.',
)

export default function Page() {
  return <SubscriptionsPage lang="hu" />
}
