import { Ext, PageHead, Photo } from '@/components/Parts'
import { getFestival, getNews } from '@/site/data'
import { OFFICIAL } from '@/site/links'
import { page } from '@/site/meta'

export const metadata = page('FITPTI', 'Festivalul Internațional de Teatru pentru Publicul Tânăr Iași: edițiile din 2008 până azi, cu datele și temele lor.')

export default async function Page() {
  const [{ editions }, news] = await Promise.all([getFestival(), getNews()])
  const photo = news.find((n) => n.slug === 'fitpti-la-jumatatea-programului')!.photo
  return (
    <>
      <PageHead title="Festivalul Internațional de Teatru pentru Publicul Tânăr Iași" lead="FITPTI, organizat de Teatrul Luceafărul în prima parte a lunii octombrie. Curator: Oltița Cîntec, teatrolog." />
      <section className="wrap section split">
        <div>
          <h2>Ediția 2026</h2>
          <p>
            Ediția a XIX-a s-a încheiat pe 8 octombrie 2026. Tema a fost „Societatea spectacolului”, iar programul a cuprins peste
            100 de evenimente în peste 25 de locuri din oraș, cu 18 companii din străinătate venite pentru prima dată în România.
          </p>
          <p>Ediția 2027 va fi a 20-a.</p>
          <p className="actions">
            <a className="btn" href="/fitpti/2026">FITPTI 2026, zi cu zi</a>
            <a className="btn btn-line" href="/blog">Cronici pe blog</a>
          </p>
        </div>
        <Photo photo={photo} />
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>Toate edițiile</h2>
          <div className="table-wrap">
            <table className="editions">
              <thead><tr><th scope="col">Ediția</th><th scope="col">Tema</th><th scope="col">Data</th><th scope="col">Program</th></tr></thead>
              <tbody>
                {editions.map((e) => (
                  <tr key={e.number}>
                    <th scope="row">{e.number}</th>
                    <td>{e.theme}</td>
                    <td>{e.dates}</td>
                    <td>
                      {e.dates.endsWith('2026')
                        ? <a href="/fitpti/2026">Programul<span className="sr"> ediției 2026</span></a>
                        : e.url ? <Ext href={e.url}>Site oficial<span className="sr"> {e.dates.slice(-4)}</span></Ext> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="after"><Ext href={`${OFFICIAL}/category/festivalul-international-de-teatru-pentru-publicul-tanar/`}>Arhiva festivalului pe site-ul oficial</Ext></p>
        </div>
      </section>
    </>
  )
}
