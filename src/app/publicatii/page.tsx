import { Ext, PageHead, Photo } from '@/components/Parts'
import { getPublications } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('publicatii')

export default async function Publications() {
  const { buridava: b, regiment } = await getPublications()
  return (
    <>
      <PageHead title="Publicații" lead="Revista științifică a muzeului, volume și cataloage." />
      <div className="wrap">
        <section className="section book" id="buridava">
          <Photo img={b.image} eager />
          <div>
            <h2>Buridava. Studii și materiale</h2>
            <p>Revista muzeului, cu apariție anuală (ISSN 0258-140X). Publică studii de arheologie, istorie, etnografie, artă, muzeologie și numismatică, recenzii și cercetări făcute cu metodele științelor naturale.</p>
            <ul className="issues">{b.issues.map((i) => <li key={i.url}><Ext href={i.url}>{i.label}</Ext></li>)}</ul>
            <p>Au urmat numerele XI (lansat în 2015), XII.1/2015 și XIII/2018.</p>
            <p className="actions">
              <Ext className="btn" href={b.library}>Revista în Biblioteca Digitală</Ext>
              <Ext className="btn btn-line" href={b.site}>Pagina revistei</Ext>
            </p>
          </div>
        </section>
        <section className="section book" id="regimentul-2-dorobanti">
          <Photo img={regiment.image} />
          <div>
            <h2>Regimentul 2 Dorobanți Vâlcea</h2>
            <p>Volum de Vasile Novac, lansat la Muzeul de Istorie la 10 decembrie 2018, în proiectul „Centenarul Marii Uniri”, finanțat de Ministerul Culturii și Identității Naționale.</p>
            <p className="actions"><Ext className="btn" href={regiment.url}>Volumul în PDF</Ext></p>
          </div>
        </section>
        <section className="section book" id="catalog-perisani">
          <span className="book-empty">Copertă de completat</span>
          <div>
            <h2>100 de ani de la Marea Unire</h2>
            <p>Catalogul cercetării arheologice de la Perișani, Poiana Spinului (I. Tutulescu, C. Tulugea, C. Terteci), despre o porțiune de front din Primul Război Mondial. Cercetări de acest fel sunt rare în România, iar aceasta este prima din județul Vâlcea.</p>
            <p><Ext href="https://muzee-valcea.ro/index.php?f=news&n=64">Detalii pe site-ul muzeului</Ext></p>
          </div>
        </section>
      </div>
    </>
  )
}
