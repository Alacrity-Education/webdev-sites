import type { Metadata } from 'next'

import { fleet } from '@content/photos'
import { PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = { title: 'Flota', description: 'Autocarele și microbuzele Romdantrans, de la 7 la 53 de locuri, cu fotografii din galeria companiei.' }

export default function Page() {
  return (
    <>
      <PageHead title="Flota" lead="Autocare și microbuze de la 7 la 53 de locuri, din galeria foto a companiei. La închiriere, oferta începe de la 8 locuri." />
      <div className="wrap section fleet">
        {fleet.map((g) => (
          <section key={g.id} id={g.id}>
            <h2>{g.title}</h2>
            <div className="shots">
              {g.items.map((p) => <Picture key={p.id} photo={p} sizes="(max-width: 700px) 100vw, 400px" />)}
            </div>
          </section>
        ))}
      </div>
      <section className="band">
        <div className="wrap section prose">
          <h2>Dotări</h2>
          <p>Wi-Fi gratuit, microfon, frigider, aer condiționat și încălzire auxiliară. Compania mai amintește radio CD și spațiu de bagaje.</p>
          <p className="buttons"><a className="btn" href="/inchirieri-autocare">Închiriază o mașină</a></p>
          <p className="small">Fotografiile sunt din 2016, 2017 și 2023. Sursa: <a href="https://romdantrans.ro/foto.php">romdantrans.ro/foto.php</a>.</p>
        </div>
      </section>
    </>
  )
}
