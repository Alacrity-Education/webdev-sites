import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { SubscriptionsPage } from '@/site/pages/Subscriptions'

export const metadata = pageMeta(
  'ro',
  ROUTES.subscriptions,
  'Abonamente 2026–2027',
  'Trei spectacole ale Teatrului de Nord Satu Mare la Carei, cu abonamente între 75 și 150 de lei. Prețuri și locul de cumpărare.',
)

export default function Page() {
  return <SubscriptionsPage lang="ro" />
}
