import type { Metadata } from 'next'

import { offerHref, services } from '@content/company'
import { CallButton, Gap, PageHead } from '@/components/Bits'
import { LoadPicture } from '@/components/Loads'

export const metadata: Metadata = {
  title: 'Servicii',
  description: 'Transport național și internațional de mărfuri generale, utilaje agricole, autovehicule și transporturi specializate în construcții.',
}

export default function Services() {
  return (
    <>
      <PageHead title="Transport național și internațional" lead="Transportăm mărfuri oriunde în țară și, în principal, în Europa. Camioanele noastre au ajuns și ajung și pe alte continente. Întrebați pentru destinații din afara Europei." />
      <div className="wrap services">
        {services.map((s) => (
          <section key={s.id} id={s.id}>
            <LoadPicture id={s.id} />
            <h2>{s.name}</h2>
            <p>{s.about}</p>
            <p className="more"><a href={offerHref(s.subject)}>Cereți o ofertă<span className="sr"> pe e-mail pentru {s.name.toLowerCase()}</span></a></p>
          </section>
        ))}
      </div>
      <section className="band">
        <div className="wrap section about">
          <h2>Pentru orice informație, ne puteți contacta</h2>
          <div className="stack">
            <p>Spuneți-ne ce trebuie transportat, de unde, până unde și când.</p>
            <p className="buttons"><CallButton /><a className="btn btn-line" href={offerHref()}>Scrieți un e-mail</a></p>
            <p><Gap>camioanele și remorcile folosite, cu capacitatea lor.</Gap></p>
          </div>
        </div>
      </section>
    </>
  )
}
