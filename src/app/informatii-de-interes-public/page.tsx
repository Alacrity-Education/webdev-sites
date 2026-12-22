import { Docs, PageHead } from '@/components/Parts'
import { getDocuments } from '@/site/data'
import { EMAIL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('informatii-de-interes-public')

export default async function Page() {
  const d = await getDocuments()
  return (
    <>
      <PageHead title="Informații de interes public" lead="Documentele se deschid pe site-ul oficial al muzeului." />
      <div className="wrap docs-page">
        <section>
          <h2>Conducerea</h2>
          <dl className="contact">
            <div><dt>Manager</dt><dd>Monica Mare</dd></div>
            <div><dt>Contabil-șef</dt><dd>Camelia-Mirela Dragoș</dd></div>
          </dl>
        </section>
        <section id="concursuri"><h2>Concursuri și anunțuri</h2><Docs docs={d.news} /></section>
        <section id="organizare"><h2>Organizare</h2><Docs docs={d.org} /></section>
        <section id="management"><h2>Management și achiziții</h2><Docs docs={d.management} /></section>
        <section id="legislatie"><h2>Legislație</h2><Docs docs={d.laws} /></section>
        <section id="functii">
          <h2>Lista funcțiilor</h2>
          <Docs docs={d.jobs.slice(0, 2)} />
          <details><summary>Listele din 2020–2025</summary><Docs docs={d.jobs.slice(2)} /></details>
        </section>
        <section>
          <h2>Sesizări și sugestii</h2>
          <p>Compartimentul Financiar-Contabil-Resurse Umane, la Muzeul Satului, etajul I, sau <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </section>
      </div>
    </>
  )
}
