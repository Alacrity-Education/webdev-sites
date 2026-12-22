import { notFound } from 'next/navigation'

import { TRASEE } from '@/site/trasee'
import { Ext, Marcaj, Nota, Pagina, Tel, meta } from '@/site/ui'

type P = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => TRASEE.map((t) => ({ slug: t.slug }))
export async function generateMetadata({ params }: P) {
  const { slug } = await params
  const g = TRASEE.find((x) => x.slug === slug)!
  return meta(`Traseul ${g.nume}`, `${g.intro} ${g.lungime}, ${g.durata}. Marcaj: ${g.marcaj}.`)
}

export default async function Page({ params }: P) {
  const { slug } = await params
  const i = TRASEE.findIndex((x) => x.slug === slug)
  const t = TRASEE[i]
  if (!t) notFound()
  const urm = TRASEE[(i + 1) % TRASEE.length]!
  return (
    <Pagina cale="/trasee/x" titlu={t.nume} intro={t.intro} sursa={[['Trasee turistice', 'trasee.html'], ['Monografia parcului (PDF, 6,5 MB)', 'PNPF_monografie_for_web.pdf']]}>
      <dl className="fisa">
        <dt>Marcaj</dt>
        <dd style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}><Marcaj forma={t.forma} culoare={t.culoare} /> {t.marcaj}</dd>
        <dt>Lungime</dt><dd>{t.lungime}</dd>
        <dt>Durată</dt><dd>{t.durata}</dd>
        <dt>Dificultate</dt><dd>Grad mediu. {t.efort}</dd>
        <dt>Acces</dt><dd>{t.acces}</dd>
        {(t.circuit || t.iesire) && <><dt>Întoarcere</dt><dd>{t.circuit ? 'Traseu circular: începe și se termină în același loc.' : 'Traseul se termină departe de locul de plecare. Pregătiți-⁠vă transportul la întoarcere.'}</dd></>}
      </dl>
      {t.note.length > 0 && <Nota titlu="De verificat înainte de plecare">{t.note.map((n) => <p key={n}>{n}</p>)}</Nota>}
      <h2>Harta traseului</h2>
      <figure className="foto">
        <a href={t.harta}><img src={t.harta} width="1276" height="636" alt={`Harta topografică a traseului ${t.nume}, publicată de administrația parcului`} /></a>
        <figcaption>Harta administrației parcului. <Ext href={t.harta}>Deschideți harta mărită</Ext></figcaption>
      </figure>
      <h2>Ce vedeți pe traseu</h2>
      {t.text.map((p) => <p key={p}>{p}</p>)}
      <Nota titlu="Înainte de plecare">
        <p>Întrebați administrația despre starea traseului: <Tel />. Citiți <a href="/reguli-de-vizitare">regulile de vizitare</a> și <a href="/trasee#recomandari">recomandările</a>.</p>
      </Nota>
      <p>Traseul următor: <a href={`/trasee/${urm.slug}`}>{urm.nume}</a></p>
    </Pagina>
  )
}
