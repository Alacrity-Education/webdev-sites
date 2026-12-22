import React from 'react'
import { getPhotos } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, Facts, PageHead, Section } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Gallery, Pic } from '@/site/Pic'
import { Edition } from '@/site/Programme'

export const metadata = pageMeta(
  '/mos-craciun',
  'Casa lui Moș Crăciun',
  'Casa lui Moș Crăciun, în foaierul Teatrului „Tudor Vianu” din Giurgiu: ateliere pentru copii, edițiile 2022–2026.',
)

export default async function Page() {
  const [m26, m25, m24, ...p] = await getPhotos([
    PHOTO.m26, PHOTO.m25, PHOTO.m24, PHOTO.m23a, PHOTO.m23b, PHOTO.m23c, PHOTO.m22a, PHOTO.m22b,
  ])
  return (
    <>
      <PageHead title="Casa lui Moș Crăciun">
        <p>În decembrie, foaierul teatrului devine casa Moșului: ateliere, scrisori și fotografii pentru copii.</p>
        <p className="jump">
          <a href="#editia-2026">2026</a>
          <a href="#editia-2025">2025</a>
          <a href="#editia-2024">2024</a>
          <a href="#editia-2023">2023</a>
          <a href="#editia-2022">2022</a>
        </p>
      </PageHead>
      <Section title="Casa lui Moș Crăciun 2026" id="editia-2026">
        <div className="split poster" style={{ alignItems: 'start' }}>
          <Pic photo={m26!} sizes="(min-width: 900px) 300px, 90vw" eager />
          <div>
            <p>
              <Edition from="2026-12-18" />
            </p>
            <Facts
              items={[
                ['Când', 'Anunțată pentru vineri, 18 decembrie 2026, 11:00–14:00'],
                ['Unde', 'Foaierul teatrului'],
                ['Bilet', '40 lei'],
                ['Ce se face', 'Conuri pictate, globuri pentru brad, pictură pe față, scrisori pentru Moșul'],
                ['Ajutoarele Moșului', 'Ștefan Liță, Georgiana Vrațiu, Evelyn Marcu, Mădălina Borș, Vlad Bînzoiu, Robert Poiană, Vlad Ianuș'],
              ]}
            />
            <p className="more">
              <Ext href={`${OFFICIAL}/event-details-registration/casa-lui-mos-craciun-3`}>Pagina evenimentului</Ext>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Edițiile din 2025 și 2024" tint>
        <div className="two">
          <div id="editia-2025" className="poster">
            <h3>2025, ediția a patra</h3>
            <p>19 decembrie 2025, 11:00–14:00. Bilet 40 de lei.</p>
            <p>Ornamente, scrisori, felicitări, pictură pe față, baloane modelate și un atelier „IQ în acțiune”.</p>
            <Pic photo={m25!} sizes="380px" />
            <p className="more">
              <Ext href={`${OFFICIAL}/post/casa-lui-moș-crăciun-1`}>Anunțul din 2025</Ext>
            </p>
          </div>
          <div id="editia-2024" className="poster">
            <h3>2024</h3>
            <p>20 decembrie 2024, 11:00–16:00. Bilet 40 de lei.</p>
            <p>Ornamente din conuri, felicitări, globuri pictate, figurine din baloane și atelier de robotică.</p>
            <Pic photo={m24!} sizes="380px" />
            <p className="more">
              <Ext href={`${OFFICIAL}/post/casa-lui-mos-craciun-2024`}>Anunțul din 2024</Ext>
            </p>
          </div>
        </div>
      </Section>
      <Section title="2023" id="editia-2023">
        <p>21 decembrie 2023, 11:00–16:00, în foaier. Bilet 35 de lei.</p>
        <Gallery photos={p.slice(0, 3)} credit="TerFilms" />
        <p className="more">
          <Ext href={`${OFFICIAL}/post/casa-lui-moș-crăciun`}>Toate fotografiile din 2023</Ext>
        </p>
      </Section>
      <Section title="Un Moș Crăciun adevărat, 2022" id="editia-2022" tint>
        <p>21 decembrie 2022, de la ora 12:00, în foaier.</p>
        <Gallery photos={p.slice(3)} />
        <p className="more">
          <Ext href={`${OFFICIAL}/post/un-moș-crăciun-adevărat`}>Toate fotografiile din 2022</Ext>
        </p>
      </Section>
    </>
  )
}
