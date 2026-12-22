import Link from 'next/link'
import { baseMetadata } from '@/utilities/siteMetadata'
import { Shell } from './shell'

export const metadata = {
  ...baseMetadata,
  title: 'Pagina nu există | Asociația Kogayon',
  description: 'Adresa căutată nu există pe acest site.',
}

export default function NotFound() {
  return (
    <Shell lang="ro">
      <section className="wrap lost">
        <p className="lost-code" aria-hidden="true">
          404
        </p>
        <h1>Ai ieșit de pe traseu</h1>
        <p className="lead">Adresa căutată nu există. Întoarce-te la un drum marcat.</p>
        <ul className="plates">
          <li>
            <Link href="/" className="plate">
              <strong>Pagina de început</strong>
            </Link>
          </li>
          <li>
            <Link href="/trasee" className="plate">
              <strong>Trasee marcate</strong>
            </Link>
          </li>
          <li>
            <Link href="/contact" className="plate">
              <strong>Contact</strong>
            </Link>
          </li>
        </ul>
      </section>
    </Shell>
  )
}
