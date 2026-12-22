import { PlainHero } from '@/components/Hero'
import { Buttons } from '@/components/Md'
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
      <PlainHero title="Ai ieșit de pe traseu">
        <p className="lead">Eroare 404: adresa căutată nu există. Întoarce-te la un drum marcat.</p>
      </PlainHero>
      <div className="wrap band">
        <Buttons
          actions={[
            { label: 'Pagina de început', href: '/' },
            { label: 'Trasee turistice', href: '/trasee' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </div>
    </Shell>
  )
}
