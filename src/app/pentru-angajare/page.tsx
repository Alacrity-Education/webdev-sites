import type { Metadata } from 'next'

import { page, READ } from '@content/company'
import { CallButton, Gap, Mail, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Pentru angajare',
  description: 'Cum trimiteți o solicitare de angajare la Liber Trans Com, Giurgiu.',
}

export default function Jobs() {
  return (
    <>
      <PageHead title="Pentru angajare" lead="Trimiteți firmei o solicitare de angajare." />
      <div className="wrap section two">
        <section>
          <h2>Solicitare de angajare</h2>
          <p>Formularul se completează pe site-ul oficial. Pregătiți:</p>
          <ul>
            <li>numele, adresa, telefonul și e-⁠mailul</li>
            <li>studiile</li>
            <li>experiența profesională</li>
            <li>abilitățile și o scrisoare de intenție, dacă doriți</li>
          </ul>
          <p className="buttons"><a className="btn" href={page('cariera')}>Formularul de pe libertrans.ro</a><CallButton line /></p>
          <p>Pentru întrebări: <Mail />.</p>
        </section>
        <section>
          <h2>Posturi libere</h2>
          <Gap>La {READ}, pagina oficială avea numai formularul, fără o listă de posturi sau condiții.</Gap>
        </section>
      </div>
    </>
  )
}
