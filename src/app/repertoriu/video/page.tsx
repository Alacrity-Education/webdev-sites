import { LinkList, PageHead } from '@/components/Parts'
import { RepertoireTabs } from '@/components/RepertoirePage'
import { getVideos } from '@/site/data'
import { page } from '@/site/meta'

export const metadata = page('Video', 'Trailere și secvențe video din spectacolele Teatrului Luceafărul Iași și din festivalul FITPTI.')

export default async function Page() {
  return (
    <>
      <PageHead title="Video" lead="Trailere și secvențe din spectacole și din festival. Se deschid pe YouTube." />
      <div className="wrap section">
        <RepertoireTabs path="/repertoriu/video" />
        <LinkList items={await getVideos()} />
      </div>
    </>
  )
}
