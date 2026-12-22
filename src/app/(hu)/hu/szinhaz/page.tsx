import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { TheatrePage } from '@/site/pages/Theatre'

export const metadata = pageMeta(
  'hu',
  ROUTES.theatre,
  'A Városi Színház',
  'Az 1907-ben Kopecsek György tervei alapján épült Nagykárolyi Városi Színház története, fényképekkel.',
)

export default function Page() {
  return <TheatrePage lang="hu" />
}
