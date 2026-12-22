import React from 'react'
import { Bullets, Ext, PageHead } from '@/site/components/ui'
import { OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/newsletter', 'Newsletter', 'Primește pe e-mail noutățile ACDB.')

export default function Page() {
  return (
    <>
      <PageHead lead="Primești un e-mail când ACDB publică noutăți." title="Newsletter">
        <p className="actions">
          <Ext className="btn" href={`${OFFICIAL}/newsletter`}>
            Abonează-te pe site-⁠ul oficial
          </Ext>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap">
          <h2>Ce se întâmplă cu adresa ta</h2>
          <Bullets
            items={[
              'ACDB colectează doar adresa de e-mail',
              'O folosește exclusiv ca să îți trimită un mesaj când apare cel puțin un articol nou',
              'Adresa este păstrată pe unul dintre serverele MailChimp',
              'O poți șterge oricând, cu butonul de dezabonare din partea de jos a fiecărui mesaj',
            ]}
          />
        </div>
      </section>
    </>
  )
}
