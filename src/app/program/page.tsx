import React from 'react'
import { getProgramme } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { Programme } from '@/site/Programme'

export const metadata = pageMeta(
  '/program',
  'Program',
  'Programul spectacolelor Teatrului „Alexandru Davila” Pitești, cu dată, oră, sală, preț și bilete.',
)

export default async function Page() {
  return (
    <>
      <PageHead title="Program">
        <p>Spectacolele anunțate, cu ora, sala și prețul biletului.</p>
      </PageHead>
      <Section>
        <Programme items={await getProgramme()} />
        <p className="note">
          Datele se pot schimba; varianta actualizată este pe <Ext href={OFFICIAL}>teatruldavila.ro</Ext>.
        </p>
      </Section>
    </>
  )
}
