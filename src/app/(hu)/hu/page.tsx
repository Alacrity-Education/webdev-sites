import { pageMeta } from '@/lib/meta'
import { render } from '@/views'

export default function Home() {
  return render('hu', 'home')
}
export const metadata = pageMeta('hu', 'home')
