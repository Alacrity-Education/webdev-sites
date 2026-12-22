import { Ext, Missing, PageHead } from '@/components/Parts'
import { getTeam } from '@/site/data'
import { COUNCIL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('echipa')

export default async function Page() {
  const { items, source } = await getTeam()
  return (
    <>
      <PageHead title="Echipa" up={{ label: 'Contact', href: '/contact' }} />
      <section className="section wrap split">
        <div>
          <h2>Oamenii muzeului, în ianuarie 2023</h2>
          <dl className="facts team">{items.map(([n, r]) => <div key={n}><dt>{n}</dt><dd>{r}</dd></div>)}</dl>
          <p className="muted source">Sursa: <Ext href={source}>Echipa</Ext>, pagină actualizată la 10 ianuarie 2023. Anunțurile din 2026 o numesc și pe Teodora Ruskal, muzeograf.</p>
          <Missing>Lista de astăzi a echipei.</Missing>
        </div>
        <div className="prose">
          <h2>Cum este organizat</h2>
          <p>Muzeul este în subordinea <Ext href={COUNCIL}>Consiliului Județean Maramureș</Ext> și este condus de un manager, care este directorul muzeului.</p>
          <ul className="list">
            <li>Consiliul de administrație, cu rol consultativ</li>
            <li>Consiliul științific, consiliu de specialitate cu rol consultativ</li>
            <li>Secția Mineralogie</li>
            <li>Compartimentul Financiar, Resurse Umane, Administrativ</li>
          </ul>
        </div>
      </section>
    </>
  )
}
