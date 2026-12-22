import { Ext, Missing, PageHead } from '@/components/Parts'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('stand')

export default function Page() {
  return (
    <>
      <PageHead title="Stand și publicații" lead="Ce puteți cumpăra la muzeu, la sfârșitul vizitei." />
      <section className="section wrap split">
        <div className="prose">
          <h2>La stand</h2>
          <ul className="list">
            <li>Cărți și albume de specialitate, reviste, pliante și hărți</li>
            <li>Cărți poștale și magneți</li>
            <li>Bijuterii din pietre semiprețioase: coliere, brățări, cercei</li>
            <li>Pietre șlefuite, pietre brute și eșantioane</li>
            <li>CD-uri și DVD-uri</li>
          </ul>
          <p className="muted source">Sursa: <Ext href="https://www.muzeuminbm.ro/stand/">Stand</Ext>, cu fotografii ale cărților poștale</p>
        </div>
        <Missing>Prețurile produselor de la stand și dacă se pot comanda prin poștă.</Missing>
      </section>
      <section className="section band" id="publicatii">
        <div className="wrap">
          <h2>Publicații</h2>
          <div className="projects">
            <article>
              <h3>Muzeul de Mineralogie Baia Mare, CD multimedia</h3>
              <p>Istoria muzeului, fotografii cu cele mai frumoase piese și un film documentar. În română, engleză și maghiară. Editura Eurotip, ISBN 978-606-8170-50-3.</p>
              <p>15 lei în 2013</p>
            </article>
            <article>
              <h3>Muzeul de Mineralogie Baia Mare, DVD video</h3>
              <p>Filmul documentar la rezoluție mai bună: istoria colecției, o incursiune în subteran și expozițiile din Europa. În română și engleză. Editura Eurotip.</p>
              <p>20 lei în 2013</p>
            </article>
            <article>
              <h3>Revista „Patrimoniul natural”</h3>
              <p>Editată de muzeu pentru simpozionul cu același nume. Primul număr a apărut în 2023, iar până în martie 2025 au apărut două.</p>
              <p><Ext href="https://www.muzeuminbm.ro/wp-content/uploads/2018/11/Raport-de-activitate-MusMin-2022-2025.pdf">Raportul de activitate 2022–2025 (PDF)</Ext></p>
            </article>
          </div>
          <Missing>Prețurile actuale și lista completă a publicațiilor de după 2013.</Missing>
          <p className="muted source">Sursa: <Ext href="https://www.muzeuminbm.ro/media/publicatii/">Publicații</Ext></p>
        </div>
      </section>
    </>
  )
}
