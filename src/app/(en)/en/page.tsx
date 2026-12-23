import { pageMeta } from '@/lib/meta'
import { render } from '@/views'

export default function Home() {
  return render('en', 'home')
}
export const metadata = pageMeta('en', 'home')
