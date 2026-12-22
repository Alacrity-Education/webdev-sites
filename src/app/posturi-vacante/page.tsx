import React from 'react'
import { pageMeta } from '@/site/meta'
import { doc, OFFICIAL, PHONE, READ } from '@/site/nav'
import { Docs, Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/posturi-vacante',
  'Posturi vacante',
  'Concursurile pentru posturi vacante la Teatrul „Tudor Vianu” din Giurgiu, cu anunțuri și rezultate din toamna anului 2026.',
)

/** Newest first, as published. */
const JOBS: [string, string, [string, string][]][] = [
  ['Contabil-șef', 'Fără rezultat final publicat la data citirii', [
    ['Rezultatul interviului din 21 decembrie 2026', 'fee25624346a48f3aa337166018d4cdb'],
    ['Rezultatul probei scrise, 16 decembrie 2026', '149cc9055a664e128ac6dac8a8d227b5'],
    ['Selecția dosarelor, 9 decembrie 2026', '4ad6685f52464792bb388a790b8f0958'],
    ['Anunțul, 19 noiembrie 2026', 'd74a61fe3f0f44c0883004bd0048279e'],
    ['Concursul anterior: rezultatul probei scrise, 16 octombrie 2026', '8ae03e92d9404727b9cfd249be426ba2'],
    ['Concursul anterior: selecția dosarelor, 9 octombrie 2026', '306a21de60064113b7870fd8379bbbcc'],
    ['Concursul anterior: anunțul, 23 septembrie 2026', 'fa4c13376b1e4a688edee0decf78c430'],
  ]],
  ['Economist', 'Încheiat', [
    ['Rezultatul final, 22 decembrie 2026', 'ffb72f71eb484050b26a745d3e2a38b1'],
    ['Rezultatul interviului, 16 decembrie 2026', '5703166a69b248c6a813bb09304d3ce5'],
    ['Rezultatul probei scrise, 11 decembrie 2026', '32de38c4a41c41f780ccf1237ac007ba'],
    ['Selecția dosarelor, 4 decembrie 2026', '90a4ab8174f2402aadc0e30a0b64239f'],
    ['Anunțul, 16 noiembrie 2026', '7048e9f3351340d796e550f47e40981d'],
  ]],
  ['Recuziter', 'Încheiat', [
    ['Rezultatul final, 9 noiembrie 2026', 'f54c1cd3bdde433bacd8b26126fbdd5a'],
    ['Rezultatul interviului, 4 noiembrie 2026', 'bde82c712f894104aa80e5f473a6e8d4'],
    ['Rezultatul probei scrise, 27 octombrie 2026', 'cdc4cce681c4456292bbc9d1b229f3b3'],
    ['Selecția dosarelor, 22 octombrie 2026', '0cb582659a5c4c558f4fbf92654c04f7'],
    ['Anunțul pentru recuziter și electrician iluminare scenă, 5 octombrie 2026', '6d0560bd87cc41bfa1751a62b2e2ede6'],
  ]],
  ['Șofer', 'Încheiat', [
    ['Rezultatul final, 4 noiembrie 2026', '55b4db0f22fb4140aee1f5e2b1ba5cf5'],
    ['Rezultatul interviului, 29 octombrie 2026', 'b0e2b02068e449c68f8055b2e2ff27c3'],
    ['Rezultatul probei scrise, 23 octombrie 2026', '9aa24141afc742e0a633443458deba90'],
    ['Selecția dosarelor, 19 octombrie 2026', '19261fd946504467b114c46db31f3e3d'],
    ['Anunțul, 1 octombrie 2026', '79275dbed9e64d1592368a8604471609'],
  ]],
  ['Croitor-confecționer costume de teatru', 'Încheiat', [
    ['Rezultatul final, 30 octombrie 2026', 'e61b1ec9395441238db993218858f355'],
    ['Rezultatul interviului, 27 octombrie 2026', '924ab166a3fa43f4bef36467b2f14e96'],
    ['Rezultatul probei practice, 20 octombrie 2026', '4751e1f329c841b5bf9902b9b75719d0'],
    ['Selecția dosarelor, 15 octombrie 2026', '44989fcd2da14623ac7ab17b94fa87e5'],
    ['Anunțul, 28 septembrie 2026', 'c0180419d50341b4a2299c662e6fccdd'],
  ]],
  ['Casier', 'Încheiat', [
    ['Rezultatul final, 29 octombrie 2026', '8c81307cf9ea4f408d23b24409fe0f60'],
    ['Rezultatul interviului, 23 octombrie 2026', 'da92ad414029419fbd6ed66c2e2a643d'],
    ['Rezultatul probei scrise, 19 octombrie 2026', 'a63815ae2fcd47269c513c9eeacc69c5'],
    ['Contestații, 16 octombrie 2026', '97081c4c77ad4f98a4c18f6d928ee1b1'],
    ['Selecția dosarelor, 14 octombrie 2026', 'b173c095ff1245bd861efc5cf2165398'],
    ['Anunțul, 25 septembrie 2026', '9534c851133646148dcf25155de8540e'],
  ]],
]

export default function Page() {
  return (
    <>
      <PageHead title="Posturi vacante">
        <p>
          Concursurile din toamna anului 2026, cu documentele de pe site-{'\u2060'}ul oficial, citit la {READ}. Întrebări la
          secretariat: <a href={PHONE.href}>{PHONE.label}</a>.
        </p>
      </PageHead>
      <Section>
        <div className="two">
          {JOBS.map(([title, status, items]) => (
            <div key={title}>
              <h2 style={{ marginBottom: '0.3rem' }}>{title}</h2>
              <p className="soft">{status}</p>
              <Docs items={items.map(([l, id]) => [l, doc(id)])} />
            </div>
          ))}
        </div>
        <p>
          <Ext href={`${OFFICIAL}/posturi-vacante`}>Concursurile mai vechi, pe site-{'\u2060'}ul oficial</Ext>
        </p>
      </Section>
    </>
  )
}
