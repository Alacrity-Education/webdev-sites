import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { ProgramPage } from '@/site/pages/Program'

export const metadata = pageMeta(
  'ro',
  ROUTES.program,
  'Evenimente',
  'Ce urmează și ce s-a jucat la Centrul Cultural Carei: date, ore, săli și prețuri, cu filtre după gen și limbă.',
)

export default function Page() {
  return <ProgramPage lang="ro" />
}
