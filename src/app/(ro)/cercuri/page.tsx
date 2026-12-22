import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { ClubsPage } from '@/site/pages/Clubs'

export const metadata = pageMeta(
  'ro',
  ROUTES.clubs,
  'Cercuri',
  'Cercurile gratuite ale Centrului Cultural Carei: teatru în română și maghiară, muzică, chitară, dans modern și dans popular.',
)

export default function Page() {
  return <ClubsPage lang="ro" />
}
