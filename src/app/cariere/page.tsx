import type { Metadata } from 'next'

import { EMAIL } from '@content/company'
import { Head, Mail } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cariere',
  description: 'Locuri de muncă la Labirint Com, Frătăuții Vechi: trimiteți CV-⁠ul la labirintcom@labirintcom.ro.',
}

export default function Page() {
  return (
    <>
      <Head title="Cariere la Labirint Com" lead="La noi este mereu nevoie de oameni noi.">
        <p className="buttons"><a className="btn" href={`mailto:${EMAIL}?subject=CV`}>Trimiteți CV-⁠ul pe e-mail</a></p>
      </Head>
      <div className="wrap section">
        <div className="two">
          <section className="prose">
            <h2>Echipa Labirint</h2>
            <p>Suntem o echipă consolidată, energică și adaptabilă. Privim fiecare proiect ca pe o nouă provocare și căutăm soluții personalizate pentru fiecare client.</p>
          </section>
          <section className="prose" id="dezvoltare">
            <h2>Dezvoltare profesională</h2>
            <p>Serviciile noastre pornesc de la satisfacția clientului. Pentru asta e nevoie de competență, calitate și adaptare la cerințele fiecăruia.</p>
            <p>Valorile pe care le împărtășim: respectul față de angajați și clienți, seriozitatea, eficiența și profesionalismul.</p>
          </section>
        </div>
      </div>
      <section className="tint" id="locuri">
        <div className="wrap section prose">
          <h2>Locuri disponibile</h2>
          <p>Posturile libere se schimbă des, așa că nu ținem o listă. Trimiteți CV-⁠ul la <Mail /> și vă răspundem în cel mai scurt timp posibil.</p>
        </div>
      </section>
    </>
  )
}
