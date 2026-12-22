import { Ext, Lipsa, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Muzee', 'Muzeul Regiunii Porților de Fier, Muzeul Hidrocentralei Porțile de Fier I și colecțiile din Gornea, Eșelnița și Gârnic.')

export default function Page() {
  return (
    <Pagina cale="/muzee" titlu="Muzee" intro="Muzee și colecții din parc și din apropiere." sursa={[['Muzee (PDF)', 'Muzee.pdf'], ['Obiective turistice (PDF)', 'obiective_turistice.pdf'], ['Monografia parcului, 2021 (PDF)', 'PNPF_monografie_for_web.pdf']]}>
      <h2>Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin</h2>
      <p>Are secții de istorie-arheologie, științele naturii cu acvariu de pești dunăreni, etnografie și artă. În parcul arheologic se află castrul roman Drobeta și rămășițele podului construit de Apolodor din Damasc. Secțiunea „Amintiri din Ada-Kaleh” păstrează obiecte de pe insula inundată.</p>
      <p>Muzeul are o secție și la Orșova.</p>
      <h2>Muzeul Hidrocentralei Porțile de Fier I</h2>
      <p>Prezintă Dunărea, așezările din zonă și construcția barajului, un interior turcesc de pe Ada-Kaleh și o moară de apă. Vizita se încheie în sala turbinelor.</p>
      <h2>Muzeul sătesc din Gornea</h2>
      <p>Înființat în 1970, în comuna Sichevița. Expune descoperiri arheologice din comună și obiecte de pescuit.</p>
      <h2>Colecțiile din Eșelnița și Gârnic</h2>
      <p>La Eșelnița, două colecții mici arată mobilier, port, ceramică, icoane și fotografii din satele inundate. La Gârnic există un muzeu etnografic și arheologic.</p>
      <Lipsa>programul, tarifele și datele de contact ale muzeelor.</Lipsa>
      <p><Ext href={of('Muzee.pdf')}>Prezentarea completă a muzeelor (PDF)</Ext></p>
    </Pagina>
  )
}
