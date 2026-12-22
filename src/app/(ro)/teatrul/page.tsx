import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { TheatrePage } from '@/site/pages/Theatre'

export const metadata = pageMeta(
  'ro',
  ROUTES.theatre,
  'Teatrul Municipal',
  'Istoria Teatrului Municipal Carei, construit în 1907 după planurile lui Kopecsek György, cu fotografii din sală.',
)

export default function Page() {
  return <TheatrePage lang="ro" />
}
