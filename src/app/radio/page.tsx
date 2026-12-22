import { RadioPlayer } from '@/site/components/RadioPlayer'
import { Cover, Ext, PageHead } from '@/site/components/ui'
import { publications } from '@/site/content'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/radio', 'Radio Tradiții Clujene', 'Ascultă online Radio Tradiții Clujene, postul Centrului de Cultură și Artă „Tradiții Clujene”.')

export default async function Radio() {
  const { audio } = await publications()
  return (
    <>
      <PageHead lead="Postul online al Centrului." title="Radio Tradiții Clujene">
        <RadioPlayer />
        <p>
          Playerul vine de la radio.co, un serviciu extern, și se încarcă doar după ce apeși butonul. Poți asculta și pe{' '}
          <Ext href={`${OFFICIAL}/radio/`}>site-⁠ul oficial</Ext>.
        </p>
      </PageHead>
      <section className="wrap band">
        <h2>Albume din biblioteca audio</h2>
        <ul className="covers four">
          {audio.slice(0, 4).map((a) => (
            <Cover item={a} key={a.href} />
          ))}
        </ul>
        <p className="more">
          <a href="/editura/audio">Toate albumele audio</a>
        </p>
      </section>
    </>
  )
}
