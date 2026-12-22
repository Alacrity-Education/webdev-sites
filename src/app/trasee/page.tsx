import { ListaTrasee } from '@/site/ListaTrasee'
import { TRASEE } from '@/site/trasee'
import { Lipsa, Nota, Pagina, Tel, meta } from '@/site/ui'

export const metadata = meta('Trasee turistice', 'Cele 15 trasee marcate din Parcul Natural Porțile de Fier: lungime, durată, marcaj, acces și hartă.')

export default function Page() {
  return (
    <Pagina cale="/trasee" titlu="Trasee turistice" lata intro="15 trasee marcate de administrația parcului. Administrația le trece pe toate la grad mediu de dificultate." sursa={[['Trasee turistice', 'trasee.html']]}>
      <Lipsa>starea la zi a traseelor. Până atunci, întrebați la <Tel /> înainte de plecare.</Lipsa>
      <h2 className="ascuns">Lista traseelor</h2>
      <ListaTrasee trasee={TRASEE} />
      <h2 id="recomandari">Recomandările administrației</h2>
      <ul>
        <li>Din primăvară până în toamnă, atenție la vipere.</li>
        <li>Nu vă abateți de la traseul marcat și de la poteca de acces: vă puteți rătăci.</li>
        <li>Nu porniți pe ploaie, pe ninsoare sau când zăpada trece de 20 cm.</li>
        <li>Nu mergeți noaptea și nu înnoptați pe traseu: pot apărea urși și lupi.</li>
        <li>Copiii sub 14 ani merg numai cu părinții sau cu un cadru didactic.</li>
        <li>Pe vârfuri și lângă marginile abrupte, păstrați o distanță de 5 m.</li>
        <li>La punctele de belvedere, faceți o pauză de cel puțin 20 de minute.</li>
      </ul>
      <Nota titlu="Ce luați cu dumneavoastră">
        <ul>
          <li>bocanci și haine care rezistă la vânt și ploaie</li>
          <li>cel puțin 1 litru de apă de persoană; pe trasee nu vă bazați pe izvoare</li>
          <li>un băț de sprijin</li>
          <li>actul de identitate</li>
        </ul>
      </Nota>
      <p><a href="/reguli-de-vizitare">Toate regulile de vizitare</a></p>
    </Pagina>
  )
}
