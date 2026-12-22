import { Cover, Docs, Ext, PageHead, Pic, Todo } from '@/site/components/ui'
import { photos, publications } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/f-de',
  'Fotografia-document etnografic (F-⁠DE)',
  'Concursul național „Fotografia-document etnografic”: ediția a XXIII-⁠a din 2026, albumele și premiile din 2004 până astăzi.',
)
const d = (label: string, slug: string, note?: string) => ({ label, href: `${OFFICIAL}/${slug}/`, note })
const OLD = Array.from({ length: 16 }, (_, i) => 16 - i)

export default async function Fde() {
  const [pics, pub] = [await photos(), await publications()]
  return (
    <>
      <PageHead lead="Concurs național de fotografie, din 2004." title="Fotografia-document etnografic (F-⁠DE)" />
      <section className="wrap band with-side">
        <div className="prose">
          <h2>Ediția a XXIII-⁠a, 2026</h2>
          <p>
            Concursul este organizat de Centrul „Tradiții Clujene”, în parteneriat cu Asociația ArtImage și Muzeul
            Etnografic al Transilvaniei. Fotografiile s-⁠au putut trimite până la 1 septembrie 2026.
          </p>
          <p>
            <Todo>rezultatele ediției 2026 și data expoziției</Todo>
          </p>
          <Docs
            items={[
              { label: 'Regulament de participare 2026', href: `${OFFICIAL}/wp-content/uploads/2026/07/Regulament-FDE-2026.doc`, note: 'Document Word' },
              { label: 'Talon de participare 2026', href: `${OFFICIAL}/wp-content/uploads/2026/08/Talon-de-participare-FDE-2026.doc`, note: 'Document Word' },
              d('Anunțul concursului', 'va-asteptam-la-f-de-2026', '28 iulie 2026'),
            ]}
          />
        </div>
        <aside>
          <Pic className="poster" photo={pics.fde} />
        </aside>
      </section>
      <section className="tint band" id="albume">
        <div className="wrap">
          <h2>Albume F-⁠DE</h2>
          <p>Albume foto apărute la Editura „Tradiții Clujene”, cu lucrări din expozițiile concursului.</p>
          <ul className="covers">
            {pub.carti
              .filter((c) => /F-\u2060?DE/.test(c.title))
              .map((c) => (
                <Cover item={c} key={c.href} />
              ))}
          </ul>
        </div>
      </section>
      <section className="wrap band" id="premii">
        <h2>Premiile F-⁠DE</h2>
        <p>Premiile primelor 16 ediții, câte o pagină pentru fiecare an.</p>
        <ul className="years">
          {OLD.map((n) => (
            <li key={n}>
              <a href={`${OFFICIAL}/editia-${n}-${2003 + n}/`}>
                <b>{2003 + n}</b> ediția {n}
                <span aria-hidden="true">{'\u00a0'}↗</span>
                <span className="vh"> (pe alt site)</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="split top gap">
          <div>
            <h3>Edițiile mai noi</h3>
            <Docs
              items={[
                d('Ediția a XXII-⁠a', 'concursul-national-fotografia-document-etnografic-editia-a-xxii-a-iunie-octombrie-2025', 'Iunie–octombrie 2025'),
                d('F-⁠DE 21', 'vernisaj-fde-21', '2024'),
                d('F-⁠DE la 20 de ani', 'expo-fde-la-20-de-ani', '2023'),
                d('Ediția a XIX-⁠a', 'expozitia-concurs-national-fotografia-document-etnografic-editia-xix-2022', '2022'),
                d('Ediția a XVIII-⁠a', 'concursul-national-fotografia-document-etnografic-18-2021', '2021'),
                d('Ediția a XVII-⁠a', 'fde-17', '2020, cu expoziția la începutul lui 2021'),
              ]}
            />
          </div>
          <figure>
            <Pic className="shot" photo={pics.vernisaj} />
            <figcaption>
              La vernisajul F-⁠DE 20, Muzeul de Artă din Cluj-⁠Napoca, 3 noiembrie 2023.{' '}
              <Ext href={`${OFFICIAL}/instantanee-de-la-vernisajul-f-de-20/`}>Mai multe fotografii</Ext>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
