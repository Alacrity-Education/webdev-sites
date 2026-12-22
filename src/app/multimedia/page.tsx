import { Gallery } from '@/components/Gallery'
import { Docs, Ext, PageHead } from '@/components/Parts'
import { getMultimedia } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('multimedia')

export default async function Page() {
  const { photos, albums, videos } = await getMultimedia()
  return (
    <>
      <PageHead title="Multimedia" lead="Fotografii din Muzeul Satului și din expoziția de bază, albume și filme." />
      <section className="section wrap" id="foto">
        <h2>Galerie foto</h2>
        <Gallery images={photos} />
        <h3>Albume pe site-ul muzeului</h3>
        <Docs docs={albums} />
      </section>
      <section className="section band" id="video">
        <div className="wrap">
          <h2>Galerie video</h2>
          <ul className="videos">
            {videos.map((v) => (
              <li key={v.id}>
                <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M0 0h24v24H0z" /><path d="M9 7l8 5-8 5z" className="play" /></svg>
                <Ext href={`https://www.youtube.com/watch?v=${v.id}`}>{v.title}</Ext>
              </li>
            ))}
          </ul>
          <p className="muted">Filmele se deschid pe YouTube.</p>
        </div>
      </section>
    </>
  )
}
