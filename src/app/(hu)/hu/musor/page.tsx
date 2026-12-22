import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { ProgramPage } from '@/site/pages/Program'

export const metadata = pageMeta(
  'hu',
  ROUTES.program,
  'Események',
  'A Nagykárolyi Művelődési Központ közelgő és korábbi eseményei: időpontok, helyszínek és árak, típus és nyelv szerint szűrve.',
)

export default function Page() {
  return <ProgramPage lang="hu" />
}
