import { joined } from '@/components/Md'
import { Ask, Docs, PageHead } from '@/components/Parts'
import { Picture } from '@/components/Picture'
import { getPage } from '@/data/site'
import type { SensorsPage } from '@/types'
import { metadataFor } from '@/utilities/siteMetadata'

export default async function Sensors() {
  const p = await getPage<SensorsPage>('senzori-honeywell')
  return (
    <>
      <PageHead lead={p.lead} title={p.title} trail={[{ label: 'Produse', href: '/produse' }]} />
      <div className="wrap two band-top">
        <div>
          <h2>Găsiți senzorul după cod</h2>
          <ol className="steps">
            {p.steps.map((s) => (
              <li key={s}>{joined(s)}</li>
            ))}
          </ol>
          <Docs docs={[p.doc]} title="Lista completă, septembrie 2016" />
        </div>
        <div className="side-photo">
          <Picture media={p.photo} />
        </div>
      </div>
      <section className="wrap band">
        <h2>Familii mari din listă</h2>
        <p className="intro">Denumirile sunt ale producătorului, în engleză, așa cum apar în dreptul codurilor.</p>
        <ul className="families" lang="en">
          {p.families.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>
      <Ask />
    </>
  )
}

export const generateMetadata = async () => {
  const p = await getPage('senzori-honeywell')
  return metadataFor('/senzori-honeywell', p.title, p.meta.description)
}
