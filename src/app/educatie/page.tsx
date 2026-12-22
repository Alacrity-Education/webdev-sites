import { Ext, Missing, PageHead, tel } from '@/components/Parts'
import { getEducation } from '@/site/data'
import { EMAIL, pageMeta, PHONES } from '@/site/meta'

export const generateMetadata = () => pageMeta('educatie')

export default async function Page() {
  const { lessons, source } = await getEducation()
  return (
    <>
      <PageHead title="Programe educaționale" lead="Lecții interactive la muzeu, pentru școlile și liceele din Baia Mare și din județ.">
        <p className="actions">
          <a className="btn" href={`mailto:${EMAIL}`}>Scrieți pentru programare</a>
          <a className="btn btn-line" href={tel(PHONES[0]!)}>Sunați la {PHONES[0]}</a>
        </p>
      </PageHead>
      <section className="section wrap">
        <h2>Temele lecțiilor</h2>
        <dl className="lessons">
          {lessons.map((l) => <div key={l.title}><dt>{l.title} <span>{l.time}</span></dt><dd>{l.text}</dd></div>)}
        </dl>
        <p>Lecțiile se țin la sediu, în B-dul Traian nr. 8, pe bază de programare. O clasă poate alege una sau mai multe teme ori poate propune alta.</p>
        <Missing>Tariful de astăzi al unei lecții. Pagina oficială, din 2015, menționează 3 lei de persoană, dar pagina de tarife din 2026 nu îl mai cuprinde.</Missing>
        <p className="muted source">Sursa: <Ext href={source}>Module educație</Ext></p>
      </section>
      <section className="section band">
        <div className="wrap split">
          <div className="prose">
            <h2>Muzeul copiilor</h2>
            <p>Muzeul le spune copiilor o poveste cu comori. Prima îi așteaptă chiar la intrare: un fragment de lemn silicifiat, vechi de peste 7 milioane de ani, pe care au voie să îl atingă.</p>
            <p>A doua este povestea lui Hexa. Văzută din satelit, clădirea muzeului are formă de hexagon. Hexagonul se regăsește în coloanele de la parter, în vitrinele de la etaj, în cristalele de cuarț și în fulgii de zăpadă.</p>
            <p><Ext href="https://www.muzeuminbm.ro/muzedu/muzeul-copiilor/">Povestea întreagă, pe site-ul oficial</Ext></p>
          </div>
          <div className="prose">
            <h2>Școala Altfel</h2>
            <p>Între 19 și 23 octombrie 2026, 56 de grupuri școlare din nouă județe au venit la muzeu. În patru zile au trecut pragul 2.038 de vizitatori.</p>
            <p><Ext href="https://www.muzeuminbm.ro/2026/10/peste-2-000-de-vizitatori-la-muzeul-de-mineralogie-in-cadrul-programului-scoala-altfel/">Anunțul muzeului</Ext></p>
          </div>
        </div>
      </section>
    </>
  )
}
