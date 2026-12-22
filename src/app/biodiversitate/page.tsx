import { Foto, Pagina, meta } from '@/site/ui'

export const metadata = meta('Biodiversitate', 'Pădurile, plantele și peisajele din Parcul Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/biodiversitate" titlu="Biodiversitate" intro="Pădurea acoperă munții Almăjului și Locvei în proporție de 80%. Pe versanții calcaroși de la Dunăre, care par golași, cresc plante rare și endemice." sursa={[['Biodiversitate', 'biodiv.html']]}>
      <h2>Amestec de nord și sud</h2>
      <p>În parc se întâlnesc plante de munte și plante mediteraneene. Unele coboară neobișnuit de jos, altele urcă:</p>
      <ul>
        <li>fagul crește pe Valea Mraconiei la cea mai joasă altitudine din țară</li>
        <li>tisa, relict terțiar, trăiește pe versanții Cazanelor Mari</li>
        <li>afinul se găsește pe stâncile Trescovățului</li>
      </ul>
      <Foto src="/images/padure-parc.webp" w={1000} h={667} alt="Versant acoperit de pădure de pin și foioase, cu o poiană la bază" legenda="Pădure din parc" />
      <h2>Câte specii sunt</h2>
      <div className="tabel"><table className="stivuit">
        <caption>Numărul de specii cunoscute în parc, după site-ul administrației</caption>
        <thead><tr><th>Grup</th><th>Specii</th></tr></thead>
        <tbody>
          <tr><th scope="row">Plante vasculare</th><td>1.395</td></tr>
          <tr><th scope="row">Ciuperci</th><td>1.077</td></tr>
          <tr><th scope="row">Alge</th><td>549</td></tr>
          <tr><th scope="row">Licheni</th><td>375</td></tr>
          <tr><th scope="row">Mușchi</th><td>296</td></tr>
        </tbody>
      </table></div>
      <h2>Mai departe</h2>
      <ul>
        <li><a href="/flora">Floră</a>: laleaua de Cazane, bujorul de Banat, clopoțeii de Cazane</li>
        <li><a href="/fauna">Faună</a>: croitorul alpin, racul de ponoare, rădașca</li>
        <li><a href="/habitate">Habitate</a>: tipurile de habitate Natura 2000 din parc</li>
        <li><a href="/informatii-generale#rezervatii">Rezervații</a>: cele 18 arii protejate din parc</li>
      </ul>
      <Foto src="/images/parau-in-padure.webp" w={1000} h={750} alt="Pârâu cu praguri mici printr-⁠o pădure de foioase, primăvara devreme" legenda="Pârâu de munte din parc" />
    </Pagina>
  )
}
