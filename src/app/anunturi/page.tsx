import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, READ } from '@/site/nav'
import { Docs, Ext, Facts, PageHead, Section, Todo } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Pic } from '@/site/Pic'
import { Edition } from '@/site/Programme'

export const metadata = pageMeta(
  '/anunturi',
  'Anunțuri',
  'Anunțurile Teatrului „Tudor Vianu” din Giurgiu: concursul „Curat murdar, coane Fănică!”, posturi și programe lunare.',
)

export default async function Page() {
  const poster = await getPhoto(PHOTO.contest)
  return (
    <>
      <PageHead title="Anunțuri">
        <p>Cele mai noi anunțuri ale teatrului, citite la {READ}.</p>
        <p className="jump">
          <a href="#curat-murdar">Concursul „Curat murdar, coane Fănică!”</a>
          <a href="#posturi">Posturi vacante</a>
          <a href="#arhiva">Arhivă</a>
        </p>
      </PageHead>
      <Section title="Concursul „Curat murdar, coane Fănică!”, ediția a IV-a" id="curat-murdar">
        <div className="split poster" style={{ alignItems: 'start' }}>
          <Pic photo={poster} sizes="(min-width: 900px) 300px, 90vw" eager />
          <div>
            <p>
              <Edition from="2026-10-30" to="2026-12-09" />
            </p>
            <p>
              Concurs de piese de teatru într-{'\u2060'}un act, pe teme anticorupție, pentru elevii de liceu (clasele IX–XII) din
              județul Giurgiu. Piesa câștigătoare va fi pusă în scenă de trupa de adolescenți a teatrului, la o dată anunțată
              ulterior.
            </p>
            <Facts
              items={[
                ['Lansarea', '30 octombrie 2026'],
                ['Termen de trimitere', '24 noiembrie 2026, ora 16:00 (încheiat)'],
                ['Jurizarea', '25 noiembrie – 3 decembrie 2026'],
                ['Rezultatele', 'programate pentru 4 decembrie 2026'],
                ['Premierea', 'programată pentru 9 decembrie 2026'],
              ]}
            />
            <p className="soft" style={{ marginTop: '1rem' }}>
              Calendarul este cel de pe prima pagină a teatrului; afișul are același termen. Articolul din 30 octombrie avea
              termene mai scurte, cu limita la 10 noiembrie.
            </p>
            <p>
              Organizatori: Consiliul Județean Giurgiu, Direcția Generală Anticorupție prin serviciul județean, Teatrul „Tudor
              Vianu” și Inspectoratul Școlar Județean Giurgiu.
            </p>
            <Todo>rezultatele concursului. Nu apăreau pe site-{'\u2060'}ul teatrului la {READ}.</Todo>
            <p className="more">
              <Ext href={`${OFFICIAL}/post/curat-murdar-coane-fănică`}>Articolul despre concurs</Ext>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Posturi vacante" id="posturi" tint>
        <p>Ultimele rezultate publicate, din 22 decembrie 2026: contabil-{'\u2060'}șef (interviul) și economist (rezultatul final).</p>
        <p className="more">
          <a href="/posturi-vacante">Toate concursurile din 2026</a>
          <a href="/transparenta">Documente publice</a>
        </p>
      </Section>
      <Section title="Arhivă" id="arhiva">
        <Docs
          items={[
            ['Programul lunii octombrie 2026', `${OFFICIAL}/post/programul-lunii-octombrie-2026`],
            ['Programul lunii iunie 2026', `${OFFICIAL}/post/programul-lunii-iunie-2026`],
            ['Programul lunii mai 2026', `${OFFICIAL}/post/programul-lunii-mai-2026`],
            ['Programul lunii iunie 2024', `${OFFICIAL}/post/programul-lunii-iunie`],
            ['Programele lunilor trecute și evenimente trecute', `${OFFICIAL}/arhiva`],
            ['Spectacole din stagiunile anterioare', `${OFFICIAL}/arhiva-stagiunea-2021-2022`],
            ['Toate anunțurile, pe site-ul oficial', `${OFFICIAL}/anunturi`],
          ]}
        />
      </Section>
    </>
  )
}
