import { ContactFacts } from '@/site/components/ContactFacts'
import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Piața Poligon nr. 2, Brăila. Telefon 0239 614 118, contact@culturabraila.ro, luni–vineri, 08:00–16:00.',
)

export default async function Contact() {
  return (
    <>
      <PageHead lead="Sună sau scrie pentru evenimente, cursuri și plimbări pe Dunăre." title="Contact" />
      <section className="band">
        <div className="wrap split top">
          <ContactFacts booking />
          <figure>
            <Pic className="shot" eager photo={await photo(1)} sizes="(min-width: 900px) 560px, 92vw" />
            <figcaption>Casa Goangă, sediul Centrului Cultural, în Piața Poligon.</figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
