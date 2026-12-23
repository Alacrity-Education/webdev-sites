import type { Metadata } from 'next'

import { depts, ORDER_FORM } from '@content/company'
import { Head, Reach } from '@/components/Bits'
import { OrderDetails, orderMail } from '@/components/Order'

export const metadata: Metadata = {
  title: 'Precomandă transport',
  description: 'Cereți o ofertă de transport la Labirint Com: ce date trebuie trimise, formularul, telefonul și adresa de e-mail. Răspuns în maximum 48 de ore.',
}

export default function Page() {
  return (
    <>
      <Head
        title="Precomandă transport"
        lead="Primiți un răspuns în maximum 48 de ore, cu disponibilitatea, prețul și condițiile de plată."
        aside={<Reach dept={depts.transport} />}
      >
        <p className="buttons"><a className="btn" href={ORDER_FORM}>Completează formularul <span aria-hidden="true">↗</span></a> <a className="btn btn-line" href={orderMail}>Scrie pe e-mail</a></p>
      </Head>
      <div className="wrap section two">
        <div className="prose">
          <h2>Ce date ne trebuie</h2>
          <p>Punctul de încărcare și cel de descărcare sunt obligatorii. Completați și celelalte date pe care le aveți.</p>
          <p>Butonul de e-mail deschide un mesaj cu lista deja scrisă. Pentru un transport urgent, sunați.</p>
        </div>
        <OrderDetails />
      </div>
    </>
  )
}
