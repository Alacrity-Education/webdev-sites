import { meta } from '@/site/ui'

export const metadata = meta('Pagina nu a fost găsită', 'Pagina căutată nu există.')

export default function NotFound() {
  return (
    <main id="continut" className="pagina cadru">
      <article className="text">
        <h1>Pagina nu a fost găsită</h1>
        <p className="intro">Adresa este greșită sau pagina a fost mutată.</p>
        <p><a href="/">Prima pagină</a>, <a href="/trasee">Trasee turistice</a> sau <a href="/anunturi">Anunțuri</a></p>
      </article>
    </main>
  )
}
