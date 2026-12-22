import { Ext, Foto, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Localizare și hartă', 'Unde se află Parcul Natural Porțile de Fier, pe unde se intră și harta publicată de administrație.')

export default function Page() {
  return (
    <Pagina cale="/localizare" titlu="Localizare și hartă" intro="Parcul se află în sud-vestul României, pe malul stâng al Dunării, între Baziaș și Gura Văii, în județele Caraș-Severin și Mehedinți." sursa={[['Localizare', 'localizare.html'], ['Hartă', 'harta.html']]}>
      <h2>Pe unde intrați</h2>
      <ul>
        <li>DN6, la Drobeta-Turnu Severin</li>
        <li>DN6, la Orșova</li>
        <li>DN57, la Naidăș</li>
        <li>DN57A, la Socol</li>
      </ul>
      <p>Din monografia parcului (2021): transportul public local este practic inexistent, așa că planificați drumul din timp.</p>
      <h2 id="harta">Harta parcului</h2>
      <figure className="foto">
        <a href={of('harta5.jpg')}><img src={of('harta5.jpg')} width="735" height="551" alt="Harta parcului, cu rezervații, peșteri, drumuri, localități, muzee și mănăstiri" loading="lazy" /></a>
        <figcaption>Harta administrației parcului. <Ext href={of('harta5.jpg')}>Deschideți harta</Ext></figcaption>
      </figure>
      <p>Fiecare traseu are și o hartă topografică: <a href="/trasee">Trasee turistice</a>. Puteți vedea parcul și în <Ext href={of('Tur_Virtual/')}>Turul Virtual 3D</Ext>.</p>
      <h2>Localizarea în România</h2>
      <Foto src="image04051.jpg" w={735} h={520} alt="Harta României cu parcul marcat în sud-vest, pe Dunăre" />
    </Pagina>
  )
}
