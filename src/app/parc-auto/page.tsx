import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { Confirm, PageHead, Picture, Year } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Parc auto',
  description: 'Flota Kargo Express în 2011: autofurgonete, autoutilitare Mercedes Sprinter, camionete MAN, autocare Setra, microbuze și autoturisme, cu volum, tonaj și locuri.',
}

const fleet = [
  { n: 3, name: 'Autofurgonete', size: '', use: 'Curier rapid' },
  { n: 12, name: 'Autoutilitare Mercedes Sprinter', size: '13–22 m³, 1–2 t', use: 'Mărfuri generale sau ADR' },
  { n: 2, name: 'Camionete MAN', size: '40–48 m³, 3,5 t, lungime 7,5 m', use: 'Mărfuri generale' },
  { n: 14, name: 'Autocare turistice Setra', size: '30–54 de locuri', use: 'Transport de persoane' },
  { n: 20, name: 'Microbuze turistice', size: '16–20 de locuri', use: 'Transport de persoane, intern și internațional' },
  { n: 9, name: 'Autoturisme', size: '', use: 'Rent a car, transfer la aeroport, transporturi speciale sau ocazionale' },
]

export default function Fleet() {
  return (
    <>
      <PageHead title="Parc auto" lead="Încercăm întotdeauna să reînnoim parcul auto, pentru siguranță și confort." />
      <section className="wrap section">
        <h2>Flota <Year /></h2>
        <Confirm>Mașinile disponibile se pot schimba.</Confirm>
        <table className="fleet">
          <thead><tr><th scope="col">Număr</th><th scope="col">Vehicule</th><th scope="col">Capacitate</th><th scope="col">Folosite pentru</th></tr></thead>
          <tbody>
            {fleet.map((f) => (
              <tr key={f.name}><td className="n">{f.n}</td><th scope="row">{f.name}</th><td>{f.size}</td><td>{f.use}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <div className="wrap section-tail">
        <div className="grid trio"><Picture photo={photos.vans} /><Picture photo={photos.truck} /><Picture photo={photos.minibuses} /></div>
        <p className="more"><a href="/galerie-foto">Toate fotografiile</a></p>
      </div>
    </>
  )
}
