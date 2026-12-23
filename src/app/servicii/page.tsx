import type { Metadata } from 'next'

import { Gap, Head } from '@/components/Bits'
import { Load, type loads } from '@/components/Loads'

export const metadata: Metadata = {
  title: 'Servicii: grupaj, complet, ADR, agabaritice',
  description: 'Transport de marfă intern și internațional în regim de grupaj și complet, transporturi ADR și agabaritice, depozitare și manipulare.',
}

const groups: { title: string; items: { kind: keyof typeof loads; name?: string; text: string }[] }[] = [
  {
    title: 'Transport intern și internațional',
    items: [
      { kind: 'grupaj', name: 'Grupaj', text: 'Marfa dumneavoastră împarte camionul cu mărfurile altor clienți.' },
      { kind: 'complet', name: 'Complet', text: 'Tot camionul este pentru marfa dumneavoastră.' },
    ],
  },
  {
    title: 'Transporturi speciale',
    items: [
      { kind: 'adr', name: 'ADR', text: 'Transport de mărfuri periculoase.' },
      { kind: 'agabaritic', name: 'Agabaritice', text: 'Transport de mărfuri care depășesc dimensiunile obișnuite.' },
    ],
  },
  {
    title: 'Depozitare și manipulare',
    items: [{ kind: 'depozitare', text: 'Depozităm și manipulăm marfa clienților.' }],
  },
]

export default function Services() {
  return (
    <>
      <Head title="Servicii">
        <p className="lead">Obiectivul nostru principal este satisfacerea cerințelor clienților. Pentru oferte detaliate și servicii personalizate, contactați-ne telefonic, prin <span className="nowrap">e-mail</span> sau prin formular.</p>
      </Head>
      <div className="wrap section services">
        {groups.map((g) => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            <ul>
              {g.items.map((i) => (
                <li key={i.kind}><Load kind={i.kind} /><div>{i.name && <h3>{i.name}</h3>}<p>{i.text}</p></div></li>
              ))}
            </ul>
          </section>
        ))}
        <Gap>clasele ADR acceptate, limitele pentru agabaritice, adresa și suprafața de depozitare.</Gap>
        <p className="buttons"><a className="btn" href="/cerere-oferta">Cere ofertă</a> <a className="btn btn-line" href="/#parc-auto">Vezi mașinile</a></p>
      </div>
    </>
  )
}
