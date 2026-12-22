import { Ext, PageHead } from '@/components/Parts'
import { getDocuments } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('in-lumea-celor-fara-cer')

export default async function Page() {
  const { archive } = await getDocuments()
  return (
    <>
      <PageHead title="În lumea celor fără cer" lead="Mărturii de muncă și de viață ale lucrătorilor din minerit." up={{ label: 'Proiecte', href: '/proiecte' }} />
      <section className="section wrap">
        <div className="prose">
          <p>Arhiva este rezultatul proiectului cultural cu același nume, cofinanțat de AFCN. Mărturiile sunt anonimizate: apar numai inițialele și meseria.</p>
          <p>Arhiva completă, video, audio și scrisă, se consultă la sediul muzeului. Informațiile pot fi folosite doar în scopuri științifice și culturale, după informarea prealabilă a deținătorului.</p>
        </div>
        <h2>{archive.length} de mărturii (PDF)</h2>
        <ul className="archive">{archive.map((d) => { const [who, job] = d.label.split(' - '); return <li key={d.url}><Ext href={d.url}>{job}, {who}</Ext></li> })}</ul>
        <p className="muted source">Sursa: <Ext href="https://www.muzeuminbm.ro/in-lumea-celor-fara-cer/">pagina oficială</Ext></p>
      </section>
    </>
  )
}
