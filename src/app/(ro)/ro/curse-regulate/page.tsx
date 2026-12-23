import { pageMeta } from '@/lib/meta'
import { Timetables } from '@/views/Timetables'

export const metadata = pageMeta('ro', 'timetables')
export default function Page() {
  return <Timetables lang="ro" />
}
