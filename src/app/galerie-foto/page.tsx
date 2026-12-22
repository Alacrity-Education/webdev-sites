import galerie from '../../../content/galerie.json'
import { Ext, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Galerie foto și prezentări', 'Fotografii din Cazanele Dunării, Ostrovul Moldova Veche, Trescovăț, Balta Nera, Ponicova și Tricule.')

export default function Page() {
  return (
    <Pagina cale="/galerie-foto" titlu="Galerie foto" lata intro="Fotografii publicate de administrația parcului. Apăsați pe o imagine ca să o vedeți întreagă." sursa={[['Galerie foto', 'turism_foto.html'], ['Prezentări', 'prezentari.html']]}>
      {galerie.map((g) => (
        <section key={g.titlu}>
          <h2>{g.titlu}</h2>
          <div className="galerie" style={{ marginTop: '0.9rem' }}>
            {g.poze.map((p, i) => (
              <a key={p} href={of(p)}><img src={of(p)} alt={`${g.alt}, fotografia ${i + 1} din ${g.poze.length}`} width="800" height="600" loading="lazy" /></a>
            ))}
          </div>
        </section>
      ))}
      <h2 id="prezentari">Prezentări</h2>
      <ul>
        <li><Ext href="https://youtu.be/Yvg44PEfJfg">Anotimpurile Banatului, documentar turistic (YouTube)</Ext></li>
        <li><Ext href={of('comunicat%20Pe%20urmele%20lui%20Hercules.pdf')}>Pe urmele lui Hercules, comunicat (PDF)</Ext></li>
        <li><Ext href="https://www.youtube.com/channel/UC_Frq1f257928u1GFKqk2Ow">Canalul YouTube al parcului</Ext></li>
        <li><Ext href={of('Tur_Virtual/')}>Tur Virtual 3D</Ext></li>
      </ul>
    </Pagina>
  )
}
