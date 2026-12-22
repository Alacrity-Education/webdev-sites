import { Foto, Pagina, meta } from '@/site/ui'

export const metadata = meta('Scurt istoric', 'Defileul Dunării înainte și după barajul Porțile de Fier I.')

export default function Page() {
  return (
    <Pagina cale="/scurt-istoric" titlu="Scurt istoric" intro="Defileul Dunării este locuit din paleolitic, pe ambele maluri. A fost drum de transport și comerț, în ciuda pericolelor de la Cazane și de la Porțile de Fier." sursa={[['Scurt istoric', 'turism.html']]}>
      <h2>O barieră de stânci și ape</h2>
      <p>Alexandru Boariu descrie locul prin numele lui: Porta Ferea în latină, Danje Djerdap în sârbă, Vaskapu în maghiară, Demir-kapi în turcă, Porțile de Fier în română. Timp de secole, stâncile și apele învolburate au făcut aproape imposibilă navigația la intrarea Dunării în România, iar mulți navigatori și-⁠au pierdut viața aici.</p>
      <Foto src="cazan4_mare.JPG" w={800} h={607} alt="Dunărea între pereții stâncoși ai Cazanelor, toamna" legenda="Cazanele Dunării" />
      <h2>După baraj</h2>
      <p>Astăzi stâncile se află sub lacul de acumulare creat de Hidrocentrala Porțile de Fier I, iar vapoarele trec în liniște pe deasupra lor.</p>
      <p>Lacul a schimbat și harta satelor: unele localități au dispărut, altele au fost mutate. Vedeți <a href="/asezari-umane">Așezările umane</a>.</p>
      <p>Amintirea vechiului defileu a rămas în <a href="/legende">legende</a> și în mărturiile celor care l-⁠au străbătut.</p>
    </Pagina>
  )
}
