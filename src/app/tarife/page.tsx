import { EMAIL, Ext, Lipsa, Nota, Pagina, Tel, meta, of } from '@/site/ui'

export const metadata = meta('Tarife prestații servicii', 'Tarife de vizitare, ghidaj, filmare și analiză a documentațiilor pentru avize în Parcul Natural Porțile de Fier.')

const AVIZ: [string, string, string][] = [
  ['Construcții și investiții cu impact minor (case, pensiuni, hoteluri, hale)', '350', '220'],
  ['Reparații și modernizări ale acestora', '245', '154'],
  ['Împrejmuiri de terenuri, apărări de mal', '245', '154'],
  ['Amenajamente silvice', '1.050', ''],
  ['Derogări de la prevederile amenajamentelor silvice', '350', ''],
  ['Infrastructură de transport și comunicații (rețele electrice, drumuri)', '1.400', '880'],
  ['Producere de energie, regularizare de torenți, captări de apă', '1.400', '880'],
  ['Planuri și programe în alte domenii (PUG, PUZ)', '1.400', '880'],
  ['Exploatare de resurse minerale, obținerea permisului sau a licenței', '3.500', ''],
  ['Exploatare de resurse minerale, prelungirea valabilității', '2.100', ''],
  ['Prospecțiuni geologice', '350', ''],
  ['Alte activități economice', '550', '350'],
]

export default function Page() {
  return (
    <Pagina cale="/tarife" titlu="Tarife prestații servicii" intro="Administrația publică două liste: una din 2013, pentru vizitare, filmare și avize, și una din 2022, pentru ghidaj." sursa={[['Tarife prestații servicii', 'tarife.html']]}>
      <Nota titlu="Confirmați tariful">
        <p>Listele sunt cele publicate la data consultării. Înainte de plată, confirmați suma la <Tel /> sau <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      </Nota>

      <h2 id="vizitare">Vizitare</h2>
      <div className="tabel"><table className="stivuit">
        <caption>Listă avizată de minister la 18 septembrie 2013</caption>
        <thead><tr><th>Serviciu</th><th>Tarif</th></tr></thead>
        <tbody>
          <tr><th scope="row">Vizitare la obiectiv fix</th><td className="numar">6 lei / persoană</td></tr>
          <tr><th scope="row">Vizitare pe trasee turistice cu ghid, grup de cel puțin 3 persoane</th><td className="numar">20 lei / persoană / traseu</td></tr>
        </tbody>
      </table></div>
      <h3>Cine nu plătește vizitarea</h3>
      <ul>
        <li>membrii comunităților locale, proprietarii, concesionarii și administratorii de terenuri și luciu de apă din ariile protejate</li>
        <li>persoanele cu handicap</li>
        <li>persoanele care fac cercetare în ariile protejate</li>
        <li>personalul administrației, membrii Consiliului Științific, personalul Academiei Române și reprezentanții autorităților centrale de mediu</li>
        <li>personalul care supraveghează animalele pe pășunile contractate și persoanele cu activități autorizate</li>
      </ul>

      <h2 id="ghidaj">Ghidaj și acces însoțit</h2>
      <div className="tabel"><table className="stivuit">
        <caption>Decizia nr. 627 din 27 aprilie 2022, valabilă de la 1 mai 2022. Tarifele nu includ TVA.</caption>
        <thead><tr><th>Serviciu</th><th>Tarif fără TVA</th></tr></thead>
        <tbody>
          <tr><th scope="row">Ghidaj la Peștera Veterani</th><td className="numar">8,40 lei / vizitator</td></tr>
          <tr><th scope="row">Acces pe Ostrovul Moldova Veche</th><td className="numar">8,40 lei / vizitator</td></tr>
          <tr><th scope="row">Ghidaj pe traseul acvatic Mraconia</th><td className="numar">33,60 lei / vizitator</td></tr>
          <tr><th scope="row">Ghidaj pe traseul acvatic Ostrov Moldova Veche</th><td className="numar">42,02 lei / vizitator</td></tr>
          <tr><th scope="row">Ghidaj la cascadele Modavița și Burăul Mare</th><td className="numar">42,02 lei / vizitator</td></tr>
        </tbody>
      </table></div>
      <Lipsa>cum se face programarea, durata turelor și tariful cu TVA.</Lipsa>

      <h2 id="filmare">Filmare și fotografiere în scop comercial</h2>
      <div className="tabel"><table className="stivuit">
        <caption>Echivalentul în lei, pe zi și pe operator (lista din 2013)</caption>
        <thead><tr><th>Activitate</th><th>Tarif</th></tr></thead>
        <tbody>
          <tr><th scope="row">Film documentar</th><td className="numar">500 euro</td></tr>
          <tr><th scope="row">Film artistic</th><td className="numar">1.000 euro</td></tr>
          <tr><th scope="row">Spot publicitar</th><td className="numar">200 euro</td></tr>
          <tr><th scope="row">Fotografie comercială</th><td className="numar">100 euro</td></tr>
        </tbody>
      </table></div>
      <p>Regulile de vizitare trimit, pentru aceste tarife, la un act din 2017 (nr. 1433/2017), mai nou decât lista. Confirmați suma înainte de filmare.</p>
      <p>Cercetătorii sunt scutiți dacă materialele nu sunt folosite în scop comercial.</p>

      <h2 id="avize">Analiza documentațiilor pentru avize</h2>
      <div className="tabel"><table className="stivuit">
        <caption>Lei pentru fiecare solicitare (lista din 2013)</caption>
        <thead><tr><th>Tipul documentației</th><th>Cu analiza Consiliului Științific</th><th>Fără analiza Consiliului Științific</th></tr></thead>
        <tbody>
          {AVIZ.map(([a, b, c]) => (
            <tr key={a}><th scope="row">{a}</th><td data-l="Cu analiza Consiliului" className="numar">{b} lei</td><td data-l="Fără analiza Consiliului" className="numar">{c ? `${c} lei` : 'nu este prevăzut'}</td></tr>
          ))}
        </tbody>
      </table></div>
      <p><a href="/avize">Ce acte depuneți pentru un aviz</a></p>

      <h2 id="permis">Permis de acces în zonele de protecție integrală</h2>
      <Lipsa>tariful permisului individual de acces, pe care regulamentul cere să fie afișat pe site.</Lipsa>

      <h2>Documentele oficiale</h2>
      <ul>
        <li><Ext href={of('tarife_APNPF.pdf')}>Tarife de vizitare, filmare și analiză, 2013 (PDF)</Ext></li>
        <li><Ext href={of('Tarife%20servicii%20prestate%20APNPF.pdf')}>Tarife pentru servicii prestate, 2022 (PDF)</Ext></li>
      </ul>
    </Pagina>
  )
}
