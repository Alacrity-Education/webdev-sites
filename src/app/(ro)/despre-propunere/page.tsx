import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { NoticePage } from '@/site/pages/Notice'

export const metadata = pageMeta(
  'ro',
  ROUTES.notice,
  'Despre această propunere',
  'Ce este acest site neoficial, de unde vin informațiile și ce date folosește.',
)

export default function Page() {
  return <NoticePage lang="ro" />
}
