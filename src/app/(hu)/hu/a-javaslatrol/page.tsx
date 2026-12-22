import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { NoticePage } from '@/site/pages/Notice'

export const metadata = pageMeta(
  'hu',
  ROUTES.notice,
  'A javaslatról',
  'Mi ez a nem hivatalos oldal, honnan származnak az adatok, és milyen adatokat használ.',
)

export default function Page() {
  return <NoticePage lang="hu" />
}
