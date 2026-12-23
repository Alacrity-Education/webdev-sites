import type { Metadata } from 'next'

import { ADMIN, LEGAL } from '@content/company'
import { trailer } from '@content/photos'
import { Gap, Head, Lines, Offer, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Telefon 0740 15 22 22 și 0372 04 22 22, e-mail manoila@grigman.ro, adresa Arbore nr. 1049, județul Suceava.',
}

export default function Page() {
  return (
    <>
      <Head title="Contact"><p>Pentru o ofertă sau informații suplimentare, vă rugăm să ne contactați.</p></Head>
      <div className="wrap section two">
        <div>
          <Lines />
          <p className="after">Administrator {LEGAL}: {ADMIN}</p>
        </div>
        <div className="prose">
          <Picture photo={trailer} sizes="(max-width: 860px) 100vw, 580px" />
          <p>Sunați înainte să veniți la sediu. <a href="/localizare">Cum ajungeți în Arbore</a></p>
          <Gap>programul de lucru</Gap>
        </div>
      </div>
      <Offer />
    </>
  )
}
