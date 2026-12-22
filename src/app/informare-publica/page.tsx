import hotarari from '../../../content/hotarari.json'
import { dataRo } from '@/site/data'
import { EMAIL, Ext, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Informare publică', 'Buletin informativ, hotărârile Comitetului Director, situații financiare, audit și informația de mediu.')

export default function Page() {
  return (
    <Pagina cale="/informare-publica" titlu="Informare publică" intro="Documentele publicate de administrație în baza legislației privind informațiile de interes public." sursa={[['Informare publică', 'informpub.html'], ['Informația de mediu', 'informatia_de_mediu.html']]}>
      <h2>Buletin informativ</h2>
      <ul>
        <li><Ext href={of('Buletin%20Informativ%202025_felix.pdf')}>Buletinul informativ pe 2025 (PDF)</Ext></li>
        <li><Ext href={of('Buletin%20informativ2015.pdf')}>Buletinul informativ din 2015 (PDF)</Ext></li>
      </ul>
      <h2>Cum cereți o informație</h2>
      <p>Scrieți la <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau depuneți cererea la sediu, str. Pamfil Șeicaru nr. 3, Orșova. Procedura este descrisă în buletinul informativ.</p>

      <h2 id="comitet-director">Hotărârile Comitetului Director</h2>
      {['2026', '2025'].map((an) => (
        <section key={an}>
          <h3>{an}</h3>
          <ul>
            {hotarari.filter((h) => h.data.startsWith(an)).map((h) => (
              <li key={h.nr}><Ext href={h.url}>{`Hotărârea nr. ${h.nr} din ${dataRo(h.data)}`}</Ext></li>
            ))}
          </ul>
        </section>
      ))}
      <Lipsa>Hotărârea nr. 295 din 2026 este trecută în listă fără document. Lipsește și componența Comitetului Director.</Lipsa>

      <h2>Situații financiare și audit</h2>
      <ul>
        <li><Ext href={of('Bilant_APNPF_1225_XML_270326-semnat-scanat.pdf')}>Situații financiare la 31 decembrie 2025 (PDF)</Ext></li>
        <li><Ext href={of('RaportAudit_Romsilva_2025_final_semnat.pdf')}>Raportul de audit pe 2025 (PDF)</Ext></li>
      </ul>

      <h2 id="informatia-de-mediu">Informația de mediu</h2>
      <ul>
        <li><Ext href={of('hotarare%20nr%20878_2005%20din%2028%20iulie%202005.pdf')}>Hotărârea Guvernului nr. 878 din 28 iulie 2005 (PDF)</Ext></li>
        <li><Ext href={of('ordin_1608.pdf')}>Ordinul nr. 1608 din 18 iulie 2024 (PDF)</Ext></li>
      </ul>

      <h2>Alte documente</h2>
      <ul>
        <li><a href="/plan-de-management">Planul de management</a></li>
        <li><Ext href={of('gdpr.html')}>Declarații de avere și de interese</Ext></li>
        <li><Ext href={of('idcp.html')}>Prelucrarea datelor cu caracter personal</Ext></li>
      </ul>
    </Pagina>
  )
}
