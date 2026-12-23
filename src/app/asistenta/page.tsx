import React from 'react'
import { PageHead, Sheet } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Asistență',
  'Datele mașinii pe care le cere AutoCSI ca să vă poată ajuta la telefon sau prin e-mail.',
)

export default function Help() {
  return (
    <>
      <PageHead title="Asistență">
        <p className="lead">
          Ca să vă putem oferi asistență, dați-⁠ne câteva detalii despre dumneavoastră și despre mașină, la telefon sau prin
          e-⁠mail.
        </p>
      </PageHead>
      <section className="wrap block split">
        <div>
          <h2>Pregătiți aceste date</h2>
          <p>Butonul pentru e-⁠mail deschide un mesaj în care lista este deja scrisă. Completați-⁠o și trimiteți mesajul.</p>
          <p>Dacă nu știți o valoare, sunați-⁠ne.</p>
        </div>
        <Sheet title="Datele mașinii" />
      </section>
    </>
  )
}
