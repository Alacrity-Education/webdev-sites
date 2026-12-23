import { pageMeta } from '@/lib/meta'
import { Timetables } from '@/views/Timetables'

export const metadata = pageMeta('hu', 'timetables')
export default function Page() {
  return <Timetables lang="hu" />
}
