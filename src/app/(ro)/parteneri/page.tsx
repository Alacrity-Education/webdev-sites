import React from 'react'
import { Ext, PageHead } from '@/site/components/ui'
import { partners } from '@/site/content'
import { EMAIL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/parteneri', 'Parteneri ACDB', 'Partenerii și sponsorii care susțin sau au susținut ACDB.')

export default async function Page() {
  return (
    <>
      <PageHead
        lead="Mulțumim partenerilor și sponsorilor care au fost sau sunt alături de noi. Cu ajutorul lor am realizat activități și am implementat proiecte."
        title="Parteneri ACDB"
      />
      <section className="band">
        <div className="wrap">
          <ul className="names">
            {(await partners()).map((p) => (
              <li key={p.name}>{p.href ? <Ext href={p.href}>{p.name}</Ext> : p.name}</li>
            ))}
          </ul>
          <p className="notice">
            Vrei să faci parte din povestea ACDB? Scrie-⁠ne la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
