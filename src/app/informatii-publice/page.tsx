import { Docs, Ext, PageHead } from '@/components/Parts'
import { getDocuments } from '@/site/data'
import { OFFICIAL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('informatii-publice')

export default async function Page() {
  const d = await getDocuments()
  const recent = (list: { label: string; url: string }[], n: number, name: string) => (
    <>
      <Docs docs={list.slice(0, n)} />
      {list.length > n && <details><summary>{name}</summary><Docs docs={list.slice(n)} /></details>}
    </>
  )
  const groups = [
    { id: 'declaratii', title: 'Declarații de avere și de interese', body: <><h3>Declarații de avere</h3>{recent(d.declarations, 3, 'Declarații de avere mai vechi')}<h3>Declarații de interese</h3>{recent(d.interests, 3, 'Declarații de interese mai vechi')}</> },
    { id: 'functii', title: 'Lista funcțiilor', body: recent(d.functions, 4, 'Listele din 2017–2024') },
    { id: 'rapoarte', title: 'Rapoarte de activitate', body: <Docs docs={d.reports} /> },
    { id: 'regulamente', title: 'Regulamente', body: <Docs docs={d.rules} /> },
    { id: 'achizitii', title: 'Plan achiziții publice', body: <Docs docs={d.purchases} /> },
    { id: 'sna', title: 'Strategia Națională Anticorupție 2021–2025', body: <Docs docs={d.integrity} /> },
    { id: 'formulare', title: 'Formulare', body: <Docs docs={d.forms} /> },
    { id: 'concursuri', title: 'Concursuri pentru posturi vacante', body: <p>Ultimul concurs publicat este din martie 2026, pentru un post de referent de specialitate. Anunțurile și rezultatele sunt pe <Ext href={`${OFFICIAL}/concursuri-posturi-vacante/`}>pagina oficială</Ext>.</p> },
    { id: 'examene', title: 'Examene de promovare', body: <p>Ultimul examen publicat este din noiembrie 2026, pentru funcția de inginer grad principal. Anunțurile și rezultatele sunt pe <Ext href={`${OFFICIAL}/informatii-2/examen-promovare/`}>pagina oficială</Ext>.</p> },
  ]
  return (
    <>
      <PageHead title="Informații publice" lead="Documentele se deschid de pe site-ul oficial al muzeului.">
        <ul className="jump">{groups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.title}</a></li>)}</ul>
      </PageHead>
      <div className="wrap docs-page">
        {groups.map((g) => <section key={g.id} id={g.id}><h2>{g.title}</h2><div>{g.body}</div></section>)}
      </div>
    </>
  )
}
