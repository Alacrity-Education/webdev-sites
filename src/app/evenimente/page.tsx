import { Ext, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Evenimente tradiționale', 'Rugi, nedei, festivaluri și obiceiuri din satele Parcului Natural Porțile de Fier, pe localități.')

const E: [string, string, string][] = [
  ['Belobreșca, Svinița', 'Balul Turcilor', '27 februarie'],
  ['Ilovița', 'Balul Mărțișorului și Balul Izmenelor', '28 februarie'],
  ['Eibenthal', 'Farsane, sărbătoarea cehilor', 'februarie'],
  ['Cărbunari', 'Fășancul, carnaval cu măști', 'la lăsatul secului, înainte de Paște'],
  ['Sichevița', 'Balul Turcilor', '2 martie'],
  ['Moldova Nouă', 'Cumăcitu, legământ de prietenie între copii', 'prima luni după Paște'],
  ['Svinița', 'Festivalul Satelor Dunărene și Festivalul Sportului', '1–2 mai'],
  ['Dubova', 'Măsuratul oilor', 'prima sâmbătă din mai'],
  ['Pojejena', 'Măsuratul oilor', '6 mai'],
  ['Eșelnița', 'Zilele Eșelniței', '9–10 mai'],
  ['Pojejena', 'Nedeia, hramul bisericii', 'de Rusalii, trei zile'],
  ['Cărbunari', 'Ruga comunei', 'de Rusalii'],
  ['Berzasca', 'Sf. Petru și Pavel, pe stil vechi', '12 iulie'],
  ['Coronini', 'Ruga', '20 iulie, de Sf. Ilie'],
  ['Eșelnița', 'Nedei', '20–21 iulie și 15–16 august'],
  ['Ilovița', 'Fiii Satului', 'ultima duminică din iulie'],
  ['Orșova', 'Zilele Municipiului Orșova', 'în jurul zilei de Sf. Maria'],
  ['Svinița', 'Festivalul Muzical al Minorităților', 'august'],
  ['Dubova', 'Nedeia', '8 septembrie, de Sf. Maria Mică'],
  ['Breznița-Ocol', 'Nașterea Maicii Domnului; Sf. Nume al Mariei', '8 și 12 septembrie'],
  ['Gârnic', 'Sf. Cuvioasă Parascheva', '14 octombrie'],
  ['Baia Nouă', 'Sf. Varvara, Ziua Minerului', '3 decembrie'],
  ['Svinița', 'Festivalul Smochinelor', 'data nu este publicată'],
  ['Sichevița', 'Ruga satului', 'data nu este publicată'],
]

export default function Page() {
  return (
    <Pagina cale="/evenimente" titlu="Evenimente tradiționale" intro="Fiecare sat are ruga sau nedeia lui: sărbătoarea hramului, cu slujbă, muzică și musafiri." sursa={[['Evenimente tradiționale', 'comunitati3.html'], ['Obiective turistice (PDF)', 'obiective_turistice.pdf'], ['Evenimente PNPF', 'comunitati4.html']]}>
      <Lipsa>programul și datele exacte pentru anul viitor. Zilele de mai jos sunt cele obișnuite, așa cum le descrie site-ul administrației; confirmați-⁠le la primărie.</Lipsa>
      <div className="tabel"><table className="stivuit">
        <thead><tr><th>Localitate</th><th>Sărbătoare</th><th>Când</th></tr></thead>
        <tbody>{E.map(([a, b, c]) => <tr key={a + b}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table></div>
      <h2>Cum se ține o rugă</h2>
      <p>În Banat, ruga adună toți locuitorii satului și pe cei plecați departe. La Sichevița, comunitatea alege în fiecare an un „naș al rugii”, care aduce un colac și face o donație bisericii. Tinerii, numiți „căpărași”, strâng bani și tocmesc muzicanții. Ziua ține „jocul”, iar noaptea „balul”.</p>
      <p>La Pojejena, a doua zi de nedeie, satul merge cu preotul și cu steagurile la troițele din câmp, pentru binecuvântarea holdelor. Se împletește o cunună de grâu, care rămâne la steagul bisericii tot anul.</p>
      <h2>Măsuratul oilor</h2>
      <p>La Dubova, sărbătoarea deschide sezonul pastoral: se măsoară laptele oilor fiecărui gospodar, ca să se știe câtă brânză i se cuvine toamna. Urmează masa ciobănească, cu muzică.</p>
      <h2 id="pnpf">Evenimente PNPF</h2>
      <p>Parcul organizează Zilele Parcului Natural Porțile de Fier. Ultima ediție publicată este a IX-a, din 6–7 aprilie 2017; revista ei se găsește pe <Ext href={of('comunitati4.html')}>pagina oficială</Ext>.</p>
      <p>La 22 decembrie 2026, administrația nu avea publicat niciun eveniment viitor.</p>
    </Pagina>
  )
}
