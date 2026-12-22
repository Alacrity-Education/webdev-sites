import { Ext, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Consiliul Științific și Consiliul Consultativ', 'Componența și documentele consiliilor Parcului Natural Porțile de Fier.')

export default function Page() {
  return (
    <Pagina cale="/consilii" titlu="Consiliile parcului" intro="Administrația parcului este îndrumată de un consiliu științific și se consultă cu un consiliu al instituțiilor și comunităților din zonă." sursa={[['Consiliul Științific', 'consiliu_st.html'], ['Consiliul Consultativ', 'consiliu_con.html']]}>
      <h2 id="stiintific">Consiliul Științific</h2>
      <p>Este autoritatea științifică pe teritoriul parcului (OUG 57/2007, art. 19). Unele avize se dau numai pe baza hotărârii lui.</p>
      <h3>Componență</h3>
      <ul>
        <li>prof. dr. Mihai Emilian Popa, geolog</li>
        <li>prof. dr. Laurențiu Rozylowicz, ecolog</li>
        <li>lect. dr. Gheorghe Florescu, sociolog</li>
        <li>biol. dr. Sorina Ștefania Matacă</li>
        <li>biol. dr. Irina Gabriela Goia</li>
        <li>biol. dr. Szilárd-Lehel Bücs</li>
        <li>ing. Spencer Coca, geolog</li>
        <li>ing. Radu-Ciprian Bădescu, inginer silvic</li>
        <li>ing. Mihai Vergheleț, inginer silvic</li>
        <li>CS I dr. Monica Ștefania Dumitrașcu, geograf, reprezentanta Academiei Române, Comisia pentru Ocrotirea Monumentelor Naturii</li>
        <li>dr. ing. Ilie Mihalache, reprezentantul ministerului de resort, Direcția Generală Biodiversitate</li>
        <li>directorul administrației parcului</li>
        <li>biologul administrației parcului</li>
      </ul>
      <h3>Documente</h3>
      <ul>
        <li><Ext href={of('ordin%202027%20_17.09.2024.pdf')}>Ordinul nr. 2027 din 17 septembrie 2024, componența (PDF)</Ext></li>
        <li><Ext href={of('consiliu_st.html')}>Ordinul nr. 1075/2015, regulamentul de funcționare, pe pagina oficială</Ext></li>
      </ul>

      <h2 id="consultativ">Consiliul Consultativ de Administrare</h2>
      <p>Reunește instituții, organizații economice și neguvernamentale, autorități și comunități locale care dețin suprafețe sau au interese în parc ori în vecinătate. Din el fac parte, între alții:</p>
      <ul>
        <li>consiliile județene Caraș-Severin și Mehedinți și consiliile locale din parc</li>
        <li>agențiile pentru protecția mediului, direcțiile silvice, sistemele de gospodărire a apelor</li>
        <li>poliția de frontieră, jandarmeria și inspectoratele pentru situații de urgență</li>
        <li>muzeele din Drobeta-Turnu Severin, Reșița și Timișoara</li>
        <li>universități din București, Brașov și Timișoara</li>
        <li>Hidroelectrica, prin sucursala Porțile de Fier, și asociația „Speo-Alpin” Mehedinți</li>
      </ul>
      <ul>
        <li><Ext href={of('consiliu_con.html')}>Lista completă a membrilor</Ext></li>
        <li><Ext href={of('OM%2045%20din%2012%2001%202013%20componenta%20si%20ROF%20CCA.PDF')}>Ordinul nr. 45/2013, componența și regulamentul (PDF)</Ext></li>
      </ul>
      <Lipsa>o listă actualizată a membrilor Consiliului Consultativ. Cea publicată se bazează pe un ordin din 2013.</Lipsa>
    </Pagina>
  )
}
