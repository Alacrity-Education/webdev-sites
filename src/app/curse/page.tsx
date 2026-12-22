import type { Metadata } from 'next'

import { READ } from '@content/company'
import { connections, routes } from '@content/routes'
import { Booking, DaysGap } from '@/components/Bits'
import { Finder } from '@/components/Finder'

export const metadata: Metadata = {
  title: 'Informații curse: toate orarele',
  description: 'Toate cursele Romdantrans cu orele de plecare, căutare după localitate și lista plecărilor din Bârlad în ordinea orelor.',
}

const board = connections(['Bârlad'], null)
  .flatMap((c) => c.trips.map((t) => ({ time: t.dep, end: c.end, route: c.route })))
  .sort((a, b) => a.time.localeCompare(b.time) || a.end.localeCompare(b.end, 'ro'))

export default function Page() {
  return (
    <>
      <Finder title="Informații curse" intro={<p>{routes.length} trasee, citite pe site-ul oficial la {READ}.</p>} note={<DaysGap />} />
      <section className="band">
        <div className="wrap section">
          <h2>Plecări din Bârlad, în ordinea orelor</h2>
          <table className="tt board">
            <caption className="sr">Toate plecările din Bârlad</caption>
            <thead><tr><th scope="col">Ora</th><th scope="col">Spre</th></tr></thead>
            <tbody>
              {board.map((b, i) => (
                <tr key={i}><td>{b.time}</td><th scope="row"><a href={`/curse/${b.route.slug}`}>{b.end}</a></th></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="wrap section prose">
        <h2>Rezervări</h2>
        <Booking />
      </section>
    </>
  )
}
