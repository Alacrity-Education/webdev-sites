import { Ext, Lipsa, Pagina, Tel, meta, of } from '@/site/ui'

export const metadata = meta('Posibilități de cazare', 'Hoteluri, pensiuni și cabane din zona Parcului Natural Porțile de Fier, pe localități.')

const C: [string, string][] = [
  ['Drobeta-Turnu Severin', 'Motel Continental, Pensiunea Semen'],
  ['Orșova', 'Hotel Meridian, Hotel Manea, Pensiunea Alina & Sorin, Pensiunea Palos'],
  ['Eșelnița', 'Pensiunile Maria la Dorca, Steaua Dunării, La Ponton, Iulia, Septembrie'],
  ['Dubova', 'Pensiunile Melba, Decebal, La Cazane; Cabana turistică Dubova'],
  ['Svinița', 'Popas turistic Stariște'],
  ['Berzasca', 'Pensiunea Isabella Tour'],
  ['Sichevița (Liborajdea, Gornea)', 'Pensiunile Deian și Deda, Căunița'],
  ['Coronini', 'Pensiunea Elis'],
  ['Moldova Nouă', 'Pensiunile Dunărea, Melinda (Măcești)'],
  ['Pojejena (Belobreșca, Radimna, Divici)', 'Pensiunea Gina, Hotel Luisa, Pensiunea Flying Fish'],
  ['Socol (Baziaș)', 'Cabana Apus de Soare'],
]

export default function Page() {
  return (
    <Pagina cale="/cazare" titlu="Posibilități de cazare" intro="Lista publicată de administrația parcului cuprinde 26 de unități. Numerele de telefon și clasificarea sunt pe pagina oficială." sursa={[['Posibilități de cazare', 'cazare.html']]}>
      <p><Ext href={of('cazare.html')}>Tabelul oficial, cu telefoane și clasificare</Ext></p>
      <div className="tabel"><table className="stivuit">
        <thead><tr><th>Localitate</th><th>Unități de cazare</th></tr></thead>
        <tbody>{C.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
      </table></div>
      <Lipsa>data ultimei actualizări a listei. Sunați înainte de drum; pentru alte informații, administrația răspunde la <Tel />.</Lipsa>
      <p>Monografia parcului (2021) vorbește despre peste 300 de unități de cazare în zonă, deci lista nu este completă.</p>
    </Pagina>
  )
}
