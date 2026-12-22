import { Docs } from '@/site/components/Docs'
import { PageHead } from '@/site/components/ui'
import { FUNDING } from '@/site/docs'
import { EMAIL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/finantari-nerambursabile',
  'Finanțări nerambursabile',
  'Bani pentru proiecte culturale de interes județean: sesiunea 2026, rezultate, rapoarte și arhivă.',
)

export default function Funding() {
  return (
    <>
      <PageHead
        lead="Bani din bugetul centrului pentru proiecte culturale nonprofit de interes județean."
        title="Finanțări nerambursabile"
      />
      <div className="wrap band docs">
        <section>
          <h2>Sesiunea 2026 pe scurt</h2>
          <p className="notice">
            Depunerea proiectelor s-⁠a încheiat la 31 iulie 2026. Următoarea sesiune nu este
            anunțată pe site-⁠ul oficial.
          </p>
          <dl className="pairs" style={{ marginTop: '1.5rem' }}>
            <div>
              <dt>Suma totală</dt>
              <dd>50.000 de lei</dd>
            </div>
            <div>
              <dt>Cel mult pe proiect</dt>
              <dd>16.600 de lei</dd>
            </div>
            <div>
              <dt>Depunere</dt>
              <dd>
                1–31 iulie 2026, pe hârtie la secretariat sau la{' '}
                <a href="mailto:strategiiculturale@yahoo.com">strategiiculturale@yahoo.com</a>
              </dd>
            </div>
            <div>
              <dt>Rezultate</dt>
              <dd>7 august 2026</dd>
            </div>
          </dl>
        </section>
        <section>
          <h2>Proiectele finanțate în 2026</h2>
          <dl className="pairs">
            <div>
              <dt>Asociația Societatea Scriitorilor Târgovișteni</dt>
              <dd>
                Simpozionul Național „Școala de la Târgoviște”, ediția a XIII-a: 16.000 de lei
              </dd>
            </div>
            <div>
              <dt>Asociația SonoArt</dt>
              <dd>„Pe urmele lui Enescu – Muzica ce vindecă suflete”: 16.600 de lei</dd>
            </div>
            <div>
              <dt>Asociația Planeta Creativă</dt>
              <dd>„Copiii digitalizează patrimoniul târgoviștean”: 5.900 de lei</dd>
            </div>
          </dl>
        </section>
        <Docs groups={FUNDING} />
        <section>
          <h2>Întrebări</h2>
          <p>
            Secretariatul centrului: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </section>
      </div>
    </>
  )
}
