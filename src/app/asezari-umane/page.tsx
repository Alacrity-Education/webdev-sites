import { Ext, Foto, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Așezările umane', 'Orașele, comunele și satele din Parcul Natural Porțile de Fier și localitățile acoperite de lacul de acumulare.')

const A: [string, string, string][] = [
  ['Moldova Nouă', 'Moldova Nouă, Moldova Veche, Moldovița, Măcești', 'moldova_noua.pdf'],
  ['Pojejena', 'Pojejena, Divici, Radimna, Belobreșca, Șușca', 'pojejena.pdf'],
  ['Cărbunari', '', 'carbunari.pdf'],
  ['Coronini', 'Coronini, Sfânta Elena', 'coronini.pdf'],
  ['Gârnic', 'Gârnic, Pădina Matei', ''],
  ['Șopotu Nou', 'Cârșa Roșie, Valea Roșie, Urcu (parțial), Valea Răchitei (parțial)', 'sopotul_nou.pdf'],
  ['Sichevița', '19 sate, între care Sichevița, Gornea, Liborajdea, Camenița, Valea Ravensca și Zăsloane', 'sichevita.pdf'],
  ['Berzasca', 'Berzasca, Liubcova, Bigăr, Cozla', 'berzeasca.pdf'],
]
const M: [string, string, string][] = [
  ['Drobeta-Turnu Severin', 'Gura Văii și Dudașu Schelei; orașul se află în afara parcului', ''],
  ['Orșova', 'Orșova', 'orsova.pdf'],
  ['Dubova', 'Dubova, Baia Nouă, Eibenthal', 'dubova.pdf'],
  ['Eșelnița', 'Eșelnița', 'eselnita.pdf'],
  ['Ilovița', 'Ilovița, Bahna', 'ilovita.pdf'],
  ['Svinița', 'Svinița', 'svinita.pdf'],
  ['Breznița-Ocol', 'Breznița-Ocol (parțial)', 'breznita_ocol.pdf'],
]
const Tabel = ({ titlu, r }: { titlu: string; r: [string, string, string][] }) => (
  <div className="tabel"><table className="stivuit">
    <caption>{titlu}</caption>
    <thead><tr><th>Oraș sau comună</th><th>Așezări din parc</th><th>Fișă</th></tr></thead>
    <tbody>{r.map(([a, b, f]) => <tr key={a}><th scope="row">{a}</th><td>{b || '–'}</td><td>{f ? <Ext href={of(f)}>{`${a}, PDF`}</Ext> : '–'}</td></tr>)}</tbody>
  </table></div>
)

export default function Page() {
  return (
    <Pagina cale="/asezari-umane" titlu="Așezările umane" intro="Defileul este locuit din paleolitic, dar cele mai multe așezări sunt atestate din evul mediu și din secolul al XIX-lea." sursa={[['Așezările umane', 'comunitati1.html']]}>
      <Tabel titlu="Județul Caraș-Severin" r={A} />
      <Tabel titlu="Județul Mehedinți" r={M} />
      <h2>Satele de sub apă</h2>
      <p>Lacul de acumulare Porțile de Fier I a schimbat defileul:</p>
      <ul>
        <li>Tișovița, Plavișevița și Ogradena au fost inundate în 1969 și desființate. Cele mai multe familii s-⁠au mutat la Eșelnița.</li>
        <li>Vârciorova a fost desființată; oamenii au plecat la Drobeta-Turnu Severin și la Ilovița.</li>
        <li>Gura Văii, Orșova, Eșelnița, Dubova și Svinița au fost reconstruite pe vetre noi.</li>
        <li>Tufări, Jupalnic și Coramnic au fost înglobate în noua Orșovă.</li>
        <li>Ada-Kaleh a dispărut odată cu insula. Locuitorii, cei mai mulți turci, s-⁠au mutat în diferite orașe ale țării.</li>
        <li>Drencova a dispărut; numele a rămas portului.</li>
      </ul>
      <Foto src="cetate_trikule2_mare.JPG" w={800} h={598} alt="Turnurile de piatră ale cetății Tricule, pe malul Dunării" legenda="Turnurile de la Tricule, lângă Svinița" />
      <h2>Sălașele</h2>
      <p>Pe lângă satele permanente există sălașe, gospodării temporare folosite pentru terenurile îndepărtate. Cele mai multe sunt în Munții Almăjului, între Dunăre și linia Cozla–Dubova.</p>
    </Pagina>
  )
}
