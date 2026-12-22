import { Ext, Nota, Pagina, meta, of } from '@/site/ui'

export const metadata = meta('Plan de management', 'Planul de management al Parcului Natural Porțile de Fier, aprobat prin Ordinul 244/2026.')

export default function Page() {
  return (
    <Pagina cale="/plan-de-management" titlu="Plan de management" intro="Planul în vigoare a fost aprobat prin Ordinul ministrului nr. 244/2026, publicat în Monitorul Oficial, Partea I, nr. 112 bis din 11 februarie 2026." sursa={[['Plan de management', 'management.html'], ['Informare publică', 'informpub.html']]}>
      <h2>Documente</h2>
      <ul>
        <li><Ext href={of('om244.pdf')}>Ordinul nr. 244/2026 (PDF)</Ext></li>
        <li><Ext href={of('Plan%20de%20Management%20PNPF.pdf')}>Planul de management, Monitorul Oficial nr. 112 bis (PDF, 514 MB)</Ext></li>
        <li><Ext href={of('PM%20PNPF%20revizuit_final_2025.pdf')}>Varianta trimisă ministerului la 15 octombrie 2025 (PDF, 71 MB)</Ext></li>
      </ul>
      <Nota titlu="Fișiere mari"><p>Descărcați planul pe o conexiune fixă. Regulile pentru vizitatori sunt rezumate la <a href="/regulament">Regulamentul Parcului</a>.</p></Nota>
      <h2>La ce folosește</h2>
      <p>Planul stabilește cadrul în care administrația lucrează pentru obiectivele ariei protejate. Leagă protecția naturii și a patrimoniului cultural de dezvoltarea comunităților și ajută dialogul dintre instituțiile care gestionează resursele zonei.</p>
      <p>Scopul lui este un mod de administrare care permite dezvoltarea durabilă a comunităților și păstrează peisajul și diversitatea biologică.</p>
    </Pagina>
  )
}
