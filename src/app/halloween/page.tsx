import React from 'react'
import { getPhotos } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, Facts, PageHead, Section } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Gallery, Pic } from '@/site/Pic'
import { Edition } from '@/site/Programme'

export const metadata = pageMeta(
  '/halloween',
  'Halloween: Casa Groazei',
  'Casa Groazei, seara de Halloween de la Teatrul „Tudor Vianu” din Giurgiu: edițiile din 2026, 2024, 2023 și 2022.',
)

export default async function Page() {
  const p = await getPhotos([
    PHOTO.h26, PHOTO.h24a, PHOTO.h24b, PHOTO.h24c, PHOTO.h23a, PHOTO.h23b, PHOTO.h23c, PHOTO.h22a, PHOTO.h22b,
  ])
  return (
    <>
      <PageHead title="Halloween: Casa Groazei">
        <p>În seara de 31 octombrie, teatrul se transformă în Casa Groazei.</p>
        <p className="jump">
          <a href="#editia-2026">2026</a>
          <a href="#editia-2024">2024</a>
          <a href="#editia-2023">2023</a>
          <a href="#editia-2022">2022</a>
        </p>
      </PageHead>
      <Section title="Casa Groazei 2026" id="editia-2026">
        <div className="split poster" style={{ alignItems: 'start' }}>
          <Pic photo={p[0]!} sizes="(min-width: 900px) 300px, 90vw" eager />
          <div>
            <p>
              <Edition from="2026-10-31" />
            </p>
            <p>Personaje misterioase, surprize la fiecare pas și o aventură de povestit prietenilor.</p>
            <Facts
              items={[
                ['Când', 'Anunțată pentru sâmbătă, 31 octombrie 2026, 17:30–20:00'],
                ['Bilet', '50 lei'],
                ['Cu', 'Anca Pascu, Vlad Bînzoiu, Evelyn Marcu, Robert Poiană, Georgiana Vrațiu, Mădălina Borș, Claudia Moroșanu, Ștefan Liță'],
              ]}
            />
            <p className="more">
              <Ext href={`${OFFICIAL}/event-details-registration/halloween-casa-groazei-3`}>Pagina evenimentului</Ext>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Casa Groazei 2024" id="editia-2024" tint>
        <p>
          31 octombrie 2024, 18:00–20:00. Bilet 40 de lei. Copiii sub 12 ani, doar cu un adult. Cu platformă video 360° și
          tombolă.
        </p>
        <Gallery photos={p.slice(1, 4)} credit="TerFilms" />
        <p className="more">
          <Ext href={`${OFFICIAL}/post/halloween-casa-groazei-2024`}>Toate fotografiile din 2024</Ext>
        </p>
      </Section>
      <Section title="Casa Groazei 2023, ediția a doua" id="editia-2023">
        <p>
          31 octombrie 2023, 18:00–20:00. Bilet 35 de lei. Copiii sub 12 ani, doar cu un adult. Scenografia: Ana-Maria Udeanu.
        </p>
        <Gallery photos={p.slice(4, 7)} credit="TerFilms" />
        <p className="more">
          <Ext href={`${OFFICIAL}/post/halloween-casa-groazei-1`}>Toate fotografiile din 2023</Ext>
        </p>
      </Section>
      <Section title="Casa Groazei 2022, prima ediție" id="editia-2022" tint>
        <p>31 octombrie 2022, ora 17:00. Intrarea 25 de lei. Copiii sub 14 ani, doar cu un adult.</p>
        <Gallery photos={p.slice(7)} />
        <p className="more">
          <Ext href={`${OFFICIAL}/post/halloween-casa-groazei`}>Toate fotografiile din 2022</Ext>
        </p>
      </Section>
    </>
  )
}
