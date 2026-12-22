import { Ext, PageHead } from '@/site/components/ui'
import { EMAIL, LIB, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/comunicare-strategii',
  'Secțiunea Comunicare / Strategii',
  'Promovarea evenimentelor, sprijin pentru căminele culturale din județ și sesiunile de finanțare nerambursabilă.',
)

export default function Strategy() {
  return (
    <>
      <PageHead
        lead="Ține legătura cu publicul, cu presa și cu așezămintele culturale din județ."
        title="Secțiunea Comunicare / Strategii"
      />
      <div className="wrap band docs">
        <section>
          <h2>Pentru public și presă</h2>
          <p>
            Promovează evenimentele centrului și răspunde la întrebări despre activitatea lui. Scrie la{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> sau sună la <a href={PHONE.href}>{PHONE.label}</a>.
          </p>
        </section>
        <section>
          <h2>Pentru cămine culturale și case de cultură</h2>
          <p>
            Le sprijină să își facă agendele anuale și să întocmească proiecte și programe culturale. Urmărește activitatea
            culturală din județ prin anchete și sondaje.
          </p>
        </section>
        <section>
          <h2>Pentru asociații și fundații</h2>
          <p>
            Organizează sesiunile prin care se acordă bani pentru proiecte culturale de interes județean, în baza Legii
            350/2005.
          </p>
          <p className="more">
            <a href="/finantari-nerambursabile">Finanțări nerambursabile</a>
          </p>
        </section>
        <section>
          <h2>Festivaluri organizate de serviciu</h2>
          <p>
            Printre ele, în programul pe 2025: Zilele Județului, „Mimesis Fest”, „Belcanto”, „Ion Dolănescu”, „Crizantema de
            Aur”, „Moștenirea Văcăreștilor” și „Ileana Sărăroiu”.
          </p>
          <p className="more">
            <a href="/programul-anual">Programul anual</a>
          </p>
          <p className="note" style={{ marginTop: '1.5rem' }}>
            Sursa atribuțiilor: <Ext href={`${LIB}/ROF-CJCD-2024-mazb9hzo.pdf`}>Regulamentul din 2024, articolul 22</Ext>
          </p>
        </section>
      </div>
    </>
  )
}
