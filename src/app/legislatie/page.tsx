import { Pagina, meta } from '@/site/ui'

export const metadata = meta('Legislație', 'Actele normative aplicabile în Parcul Natural Porțile de Fier.')

const L: [string, string][] = [
  ['O.U.G. nr. 57/2007', 'regimul ariilor naturale protejate, conservarea habitatelor naturale, a florei și faunei sălbatice'],
  ['Ordinul MMAP nr. 244/2026', 'aprobarea Planului de management al Parcului Natural Porțile de Fier și al siturilor Natura 2000 aferente'],
  ['O.U.G. nr. 195/2005', 'protecția mediului'],
  ['Legea nr. 331/2024', 'Codul silvic'],
  ['Legea nr. 171/2010', 'stabilirea și sancționarea contravențiilor silvice'],
  ['Legea nr. 176/2024', 'pescuitul și protecția resursei acvatice vii'],
  ['Legea nr. 407/2006', 'vânătoarea și protecția fondului cinegetic'],
  ['O.U.G. nr. 92/2021', 'regimul deșeurilor'],
  ['Legea nr. 54/2012', 'desfășurarea activităților de picnic'],
  ['Legea nr. 107/1996', 'legea apelor'],
  ['Legea nr. 307/2006', 'apărarea împotriva incendiilor'],
  ['O.G. nr. 2/2001', 'regimul juridic al contravențiilor'],
  ['Legea nr. 5/2000', 'Planul de amenajare a teritoriului național, Secțiunea a III-a, zone protejate'],
  ['H.G. nr. 230/2003', 'delimitarea rezervațiilor biosferei, parcurilor naționale și parcurilor naturale și constituirea administrațiilor acestora'],
  ['Directiva 92/43/CEE', 'conservarea habitatelor naturale și a speciilor de faună și floră sălbatică'],
  ['Directiva 2009/147/CE', 'conservarea păsărilor sălbatice'],
]

export default function Page() {
  return (
    <Pagina cale="/legislatie" titlu="Legislație" intro="Lista publicată de administrație. Actele se aplică în forma în vigoare, cu modificările ulterioare; lista are caracter informativ și nu este completă." sursa={[['Legislație', 'legisl.html']]}>
      <div className="tabel"><table className="stivuit">
        <thead><tr><th>Act normativ</th><th>Despre</th></tr></thead>
        <tbody>{L.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
      </table></div>
      <p>Oricine desfășoară activități în parc trebuie să respecte legea și <a href="/regulament">regulamentul parcului</a>.</p>
    </Pagina>
  )
}
