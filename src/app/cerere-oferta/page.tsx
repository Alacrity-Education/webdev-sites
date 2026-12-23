import type { Metadata } from 'next'

import { QUOTE_FORM, QUOTE_MAIL } from '@content/company'
import { Head, Phones } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cerere ofertă',
  description: 'Cereți o ofertă de transport de la Opris Trans, prin e-mail, la telefon sau prin formularul online: de unde pleacă marfa, unde ajunge și descrierea ei.',
}

export default function Quote() {
  return (
    <>
      <Head title="Cerere ofertă">
        <p className="lead">Spuneți-ne trei lucruri. În cel mai scurt timp veți fi contactat cu posibilitățile pe care vi le oferim și cu soluțiile potrivite pentru afacerea dumneavoastră.</p>
      </Head>
      <div className="wrap section">
        <ol className="ask">
          <li><strong>De la</strong><span>locul de plecare</span></li>
          <li><strong>Destinația</strong><span>locul de sosire</span></li>
          <li><strong>Descriere</strong><span>ce transport vă trebuie</span></li>
        </ol>
        <p className="buttons">
          <a className="btn" href={QUOTE_MAIL}>Scrie un e-mail</a>
          <a className="btn btn-line" href={QUOTE_FORM}>Formularul de pe opristrans.ro</a>
        </p>
        <p className="after">E-mailul se deschide cu cele trei rubrici gata de completat.</p>
      </div>
      <section className="tint">
        <div className="wrap section split">
          <h2>Sau direct</h2>
          <Phones />
        </div>
      </section>
    </>
  )
}
