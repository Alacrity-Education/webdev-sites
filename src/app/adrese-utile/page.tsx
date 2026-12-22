import adrese from '../../../content/adrese.json'
import { Ext, Pagina, meta } from '@/site/ui'

export const metadata = meta('Adrese utile', 'Alte parcuri naționale și naturale din România și instituții de mediu.')

const PARC = /^(Parcul|Geoparcul|Rezervația)/

export default function Page() {
  const lista = (parc: boolean) => (
    <ul>{adrese.filter(([n]) => PARC.test(n!) === parc).map(([n, u]) => <li key={u}><Ext href={u!}>{n}</Ext></li>)}</ul>
  )
  return (
    <Pagina cale="/adrese-utile" titlu="Adrese utile" sursa={[['Adrese utile', 'adrese.html']]}>
      <h2>Instituții</h2>
      {lista(false)}
      <h2>Parcuri și rezervații</h2>
      {lista(true)}
      <p className="mic">Lista oficială cuprinde și Parcul Național Cheile Nerei–Beușnița și Geoparcul Dinozaurilor Țara Hațegului. Adresele lor nu răspundeau la 22 decembrie 2026, așa că nu au link aici.</p>
      <p className="mic">Adresele sunt cele publicate de administrația parcului. Unele pot fi schimbate între timp.</p>
    </Pagina>
  )
}
