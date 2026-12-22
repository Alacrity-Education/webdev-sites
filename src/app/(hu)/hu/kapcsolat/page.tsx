import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { ContactPage } from '@/site/pages/Contact'

export const metadata = pageMeta(
  'hu',
  ROUTES.contact,
  'Kapcsolat',
  'A Nagykárolyi Művelődési Központ címe, telefonszáma, e-mail-címe és jegyirodájának nyitvatartása.',
)

export default function Page() {
  return <ContactPage lang="hu" />
}
