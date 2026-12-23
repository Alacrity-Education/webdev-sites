import type { Metadata } from 'next'

import { EMAIL } from '@content/company'
import { Gap, Head, Mail, Source } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cariere',
  description: 'Lucrați la Trans Expres Prompt: trimiteți CV-ul și scrisoarea de intenție la office@transexpresprompt.ro.',
}

export default function Careers() {
  return (
    <>
      <Head title="Cariere" lead="Îți oferim un loc de muncă dinamic și provocator, într-⁠o echipă tânără și motivată.">
        <p className="buttons"><a className="btn" href={`mailto:${EMAIL}?subject=CV`}>Trimite CV-ul</a></p>
      </Head>
      <section className="wrap section split">
        <h2>Cum aplici</h2>
        <div className="prose">
          <p>Trimite CV-ul și scrisoarea de intenție la <Mail />.</p>
          <p>
            Sperăm că vei considera compania noastră o posibilă oportunitate de dezvoltare a carierei tale. Ai tot sprijinul
            necesar pentru a obține rezultate foarte bune.
          </p>
          <Gap>Posturile deschise și cerințele pentru fiecare nu sunt publicate pe site-ul oficial.</Gap>
          <Source page="cariere.html" />
        </div>
      </section>
    </>
  )
}
