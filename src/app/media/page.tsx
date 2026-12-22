import { Gallery } from '@/components/Gallery'
import { Ext, PageHead, Photo } from '@/components/Parts'
import { Video } from '@/components/Video'
import { getGallery } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('media')

export default async function Media() {
  const { photos, video } = await getGallery()
  return (
    <>
      <PageHead title="Media" lead="Fotografii și un film la 360° de la Castelul Corvinilor." />
      <div className="wrap section stack">
        <section>
          <h2>Foto</h2>
          <Gallery images={photos} />
        </section>
        <section>
          <h2>Video</h2>
          <Video id={video.id} title={video.title}><Photo img={video.poster} alt="" /></Video>
          <p className="note">„{video.title}”, film la 360° de {video.author}, pe YouTube. Dacă nu pornește aici, <Ext href={`https://www.youtube.com/watch?v=${video.id}`}>deschideți-l pe YouTube</Ext>.</p>
        </section>
      </div>
    </>
  )
}
