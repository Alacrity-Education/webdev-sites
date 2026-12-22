import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { HomePage } from '@/site/pages/Home'

export const metadata = pageMeta(
  'ro',
  ROUTES.home,
  null,
  'Programul Centrului Cultural Carei: teatru, concerte, filme și spectacole pentru copii, în română și în maghiară. Bilete, abonamente și cercuri.',
)

export default function Page() {
  return <HomePage lang="ro" />
}
