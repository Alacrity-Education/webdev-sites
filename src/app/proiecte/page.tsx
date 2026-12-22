import { Ext, PageHead } from '@/components/Parts'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('proiecte')

export default function Page() {
  return (
    <>
      <PageHead title="Proiecte" lead="Proiecte culturale cofinanțate de Administrația Fondului Cultural Național (AFCN) și viitorul geoparc Gutâi-Maramureș." />
      <section className="section wrap">
        <div className="projects">
          <article>
            <h2><a href="/proiecte/in-lumea-celor-fara-cer">În lumea celor fără cer</a></h2>
            <p>Mărturii de muncă și de viață ale lucrătorilor din minerit, adunate într-o arhivă care se poate citi online.</p>
          </article>
          <article>
            <h2><Ext href="https://www.muzeuminbm.ro/category/afcn/">Minerale românești – contributor la patrimoniul cultural european</Ext></h2>
            <p>În 2019, muzeul a adunat pentru prima dată într-o expoziție itinerantă mineralele descrise prima oară în România. Vernisajul a avut loc la 28 mai 2019, la Baia Mare. Sub numele „Zestrea minerală a României”, expoziția a avut 19 vernisaje în țară, ultimul la București, la 13 iunie 2024. <Ext href="https://www.muzeuminbm.ro/2024/06/longevitatea-unui-proiect-de-succes-zestrea-minerala-a-romaniei/">Anunțul muzeului</Ext></p>
          </article>
          <article>
            <h2><Ext href="https://www.muzeuminbm.ro/category/afcn/">Percepții senzoriale inedite – fascinația cristalelor</Ext></h2>
            <p>O expoziție pentru persoanele cu deficiențe de vedere, cu exponate care se pot atinge. S-a deschis la 1 septembrie 2017, în parteneriat cu Asociația Nevăzătorilor din România, filiala Baia Mare, și a fost redeschisă în iunie 2025.</p>
          </article>
          <article>
            <h2><Ext href="https://www.muzeuminbm.ro/2026/10/invitatie-la-drumetie-4/">Geoparcul Internațional UNESCO Gutâi-Maramureș</Ext></h2>
            <p>Din 2024, muzeul lucrează la înființarea geoparcului împreună cu Consiliul Județean Maramureș, Universitatea din București și Asociația pentru Promovarea Turismului și Dezvoltare Durabilă Nord-Vest. Drumețiile, școala de vară și Ziua Vulcanilor fac parte din proiect.</p>
          </article>
        </div>
      </section>
    </>
  )
}
