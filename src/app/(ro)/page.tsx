import { pageMeta } from '@/lib/meta'
import { render } from '@/views'

export default function Home() {
  return render('ro', 'home')
}
export const metadata = pageMeta('ro', 'home')
