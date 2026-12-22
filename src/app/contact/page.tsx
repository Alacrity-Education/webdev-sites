import { EMAIL, Ext, Lipsa, Pagina, Tel, meta } from '@/site/ui'

export const metadata = meta('Contact', 'Adresa, telefonul, programul și audiențele Administrației Parcului Natural Porțile de Fier, Orșova.')

export default function Page() {
  return (
    <Pagina cale="/contact" titlu="Contact" intro="R.N.P. Romsilva – Administrația Parcului Natural Porțile de Fier R.A." sursa={[['Date de contact', 'contact.html'], ['Buletinul informativ pe 2025 (PDF)', 'Buletin%20Informativ%202025_felix.pdf'], ['Reguli de vizitare', 'regulii_de_vizitare.html']]}>
      <dl className="fisa">
        <dt>Adresă</dt><dd>str. Pamfil Șeicaru nr. 3, Orșova 225200, județul Mehedinți</dd>
        <dt>Telefon și fax</dt><dd><Tel /></dd>
        <dt>E-mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
        <dt>Facebook</dt><dd><Ext href="https://www.facebook.com/pnportiledefier/">Parcul Natural Porțile de Fier</Ext></dd>
        <dt>Cod fiscal</dt><dd>RO 25641582</dd>
      </dl>

      <h2 id="program">Programul administrației</h2>
      <div className="tabel"><table>
        <caption>După buletinul informativ pe 2025, publicat în 2026</caption>
        <tbody>
          <tr><th scope="row">Luni – joi</th><td>08:00–16:30</td></tr>
          <tr><th scope="row">Vineri</th><td>08:00–14:00</td></tr>
        </tbody>
      </table></div>

      <h2 id="audiente">Audiențe la director</h2>
      <p>Directorul, ing. Felix Baratky, primește lunea, între 10:00 și 12:00, la str. Pamfil Șeicaru nr. 3. Vă înscrieți la <Tel />, la sediu, prin poștă sau la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

      <h2 id="centrul-de-vizitare">Centrul de Vizitare</h2>
      <p>Orșova, Centru Civic nr. 2, 08:00–16:30, tot anul. Vedeți și <a href="/reguli-de-vizitare#informare">punctele de informare de vară</a>.</p>
      <Lipsa>adresa exactă a Centrului de Vizitare. Pagina cu reguli, actualizată la 18 decembrie 2026, indică Centru Civic nr. 2; buletinul pe 2025 indică str. Pamfil Șeicaru nr. 3.</Lipsa>

      <h2 id="sugestii">Sugestii și recomandări</h2>
      <p>Scrieți la <a href="mailto:sugestii.recomandari@pnportiledefier.ro?subject=Sugestii">sugestii.recomandari@pnportiledefier.ro</a>.</p>

      <h2 id="urgente">Urgențe</h2>
      <p>Pentru accidente, incendii sau persoane rătăcite, sunați la 112.</p>
    </Pagina>
  )
}
