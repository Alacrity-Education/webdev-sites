import React from 'react'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, YOUTUBE } from '@/site/nav'
import { Docs, Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta('/media', 'Media', 'Filme de la Festivalul „Povești” și din viața Teatrului de Păpuși „Prichindel” Alba Iulia.')

const yt = (label: string, id: string) => ({ label, href: `https://www.youtube.com/watch?v=${id}` })

export default function Media() {
  return (
    <>
      <PageHead title="Media">
        <p>
          Filmele se deschid pe <Ext href={YOUTUBE}>canalul YouTube al teatrului</Ext>.
        </p>
      </PageHead>
      <Section title="Festivalul „Povești”, ediția a XIX-⁠a, 2026">
        <Docs
          items={[
            yt('Filmul ediției, 16–22 mai 2026', 'CAWXaKlA5NA'),
            yt('Sâmbătă, 16 mai', '6HLjmH8DP1U'),
            yt('Duminică, 17 mai', 'UQa4kC_BRZw'),
            yt('Luni, 18 mai', 'sf4NeAyGsic'),
            yt('Marți, 19 mai', '7Qr5FIwkJVg'),
            yt('Miercuri, 20 mai', '2dc7lCP084g'),
            yt('Joi, 21 mai', 'nYxuDAkZChY'),
            yt('Vineri, 22 mai', 'yIyVDl3sqU0'),
          ]}
        />
      </Section>
      <Section title="Arhiva video" tint>
        <Docs
          items={[
            yt('Prichindel 70', 'iIVrSTewB24'),
            yt('Sala 67 a teatrului', '2lT_xMkNTrU'),
            yt('„Povești în parc”, regia Decebal Marin, trailer', 'EosSknM70I0'),
            yt('Festivalul „Povești”, ediția a XVIII-⁠a, 17–23 mai 2025', 'MlDUU-mHlRg'),
            yt('Festivalul „Povești”, ediția a XVII-⁠a, 19–25 mai 2024', 'uRWRng-8tY4'),
            yt('Festivalul „Povești”, ediția a XVI-⁠a, 14–20 mai 2023', 'LvaquHM-iyQ'),
            yt('Festivalul „Povești”, ediția a XV-⁠a, 15–21 mai 2022', '19bHH2zi1W4'),
            yt('Festivalul „Povești”, ediția a XIV-⁠a, prima zi', 'd7Od-7fwY_s'),
          ]}
        />
        <p>
          <Ext href={`${OFFICIAL}media/`}>Toate filmele, zi cu zi, pe site-{'\u2060'}ul teatrului</Ext>
        </p>
      </Section>
    </>
  )
}
