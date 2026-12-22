import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { AboutPage } from '@/site/pages/About'

export const metadata = pageMeta(
  'hu',
  ROUTES.about,
  'Rólunk',
  'A Károlyi-kastélyban működő művelődési háztól a mai központig: az intézmény és a Castelanii együttes története.',
)

export default function Page() {
  return <AboutPage lang="hu" />
}
