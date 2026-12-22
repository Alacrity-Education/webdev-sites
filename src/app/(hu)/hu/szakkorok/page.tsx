import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { ClubsPage } from '@/site/pages/Clubs'

export const metadata = pageMeta(
  'hu',
  ROUTES.clubs,
  'Szakkörök',
  'A Nagykárolyi Művelődési Központ ingyenes szakkörei: román és magyar színjátszás, zene, gitár, modern tánc és néptánc.',
)

export default function Page() {
  return <ClubsPage lang="hu" />
}
