import { ROUTES } from '@/site/i18n'
import { pageMeta } from '@/site/meta'
import { HomePage } from '@/site/pages/Home'

export const metadata = pageMeta(
  'hu',
  ROUTES.home,
  null,
  'A Nagykárolyi Művelődési Központ műsora: színház, koncertek, filmek és gyerekelőadások románul és magyarul. Jegyek, bérletek, szakkörök.',
)

export default function Page() {
  return <HomePage lang="hu" />
}
