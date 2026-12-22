import { Pagina, meta } from '@/site/ui'

export const metadata = meta('Istoricul cercetărilor', 'Cercetarea științifică în Defileul Dunării, din secolul al XIX-lea până azi.')

export default function Page() {
  return (
    <Pagina cale="/istoricul-cercetarilor" titlu="Istoricul cercetărilor" intro="Flora defileului atrage botaniști încă din secolul al XIX-lea, când Schott, Heuffel, Grisellini, Janka și Pančić au descris de aici specii noi pentru știință." sursa={[['Istoricul cercetărilor', 'biodiv1.html']]}>
      <h2>Secolul al XX-lea</h2>
      <ul>
        <li><strong>1931:</strong> Al. Borza conduce aici a VI-a excursie fitogeografică internațională din România, de la Svinița la Gura Văii.</li>
        <li><strong>1932:</strong> K. Domin publică primele date despre vegetația de la Cazane, Ada-Kaleh și Vârciorova.</li>
        <li><strong>Anii 1960:</strong> înainte de construirea barajului, cercetători români și sârbi studiază împreună zonele care urmau să fie inundate. Botaniștii descoperă o specie nouă pentru știință, colilia <em>Stipa danubialis</em>, 17 taxoni noi pentru flora țării și 25 de taxoni rari găsiți numai la Porțile de Fier.</li>
      </ul>
      <p>Odată cu inundarea zonei, mai ales a insulei Ada-Kaleh, din flora locală au dispărut 18 taxoni.</p>
      <h2>Cercetarea de azi</h2>
      <p>Administrația are date despre floră și vegetație, nevertebrate, reptile, păsări și mamifere. Păsările de apă sunt numărate în fiecare an, iar liliecii sunt monitorizați în mai multe puncte din parc. Studenți de la mai multe facultăți își fac aici practica de teren.</p>
      <h2>Vreți să faceți cercetare în parc?</h2>
      <p>Aveți nevoie de avizul administrației. Actele sunt la <a href="/avize#cercetare">Documente avizare</a>.</p>
    </Pagina>
  )
}
