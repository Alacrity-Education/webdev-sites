import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { AboutPage } from '@/site/pages/About'

export const metadata = pageMeta(
  'ro',
  ROUTES.about,
  'Despre noi',
  'De la Casa de Cultură din Castelul Károlyi la Centrul Cultural de azi: istoria instituției și a formației Castelanii.',
)

export default function Page() {
  return <AboutPage lang="ro" />
}
