import { Docs, Ext, PageHead } from '@/components/Parts'
import { getDocuments } from '@/site/data'
import { CHECKED, OFFICIAL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('anunturi-informatii')

export default async function Info() {
  const d = await getDocuments()
  return (
    <>
      <PageHead title="Anunțuri și informații" lead="Documentele de interes public ale muzeului. Se deschid pe site-ul oficial." />
      <div className="wrap">
        <section className="section" id="generale">
          <h2>Informații generale</h2>
          <Docs docs={d.general} />
        </section>
        <section className="section" id="anunturi">
          <h2>Anunțuri curente</h2>
          <p>La {CHECKED}, muzeul nu avea niciun anunț curent. Concursurile și examenele încheiate sunt în <Ext href={`${OFFICIAL}/inc_anunturi.php`}>arhiva de anunțuri</Ext>.</p>
        </section>
        <section className="section" id="declaratii">
          <h2>Declarații de avere și de interese</h2>
          <p>Declarațiile publicate, cele mai noi din 2024, sunt pe <Ext href={`${OFFICIAL}/inc_declaratii.php`}>pagina de declarații</Ext> a muzeului.</p>
        </section>
        <section className="section" id="anticoruptie">
          <h2>Strategia Națională Anticorupție 2021–2025</h2>
          <Docs docs={d.anticorruption} />
        </section>
        <section className="section" id="iso-9001">
          <h2>ISO 9001</h2>
          <Docs docs={d.iso.filter((x) => !x.label.startsWith('PS'))} />
          <details>
            <summary>Procedurile sistemului de management al calității</summary>
            <Docs docs={d.iso.filter((x) => x.label.startsWith('PS'))} />
          </details>
        </section>
        <section className="section" id="guvernare-deschisa">
          <h2>Guvernare deschisă</h2>
          <p><Ext href="https://sgg.gov.ro/1/resurse-utile/">Centrul de resurse bibliografice în domeniul guvernării deschise</Ext></p>
        </section>
      </div>
    </>
  )
}
