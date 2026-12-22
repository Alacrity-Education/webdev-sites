import React from 'react'
import { Head } from '@/components/Bits'
import { clients } from '@/site/clients'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Clienți | Infra Plan',
  'O parte din clienții Infra Plan, așa cum îi prezintă firma: E.ON, GDF Suez, Transgaz, Romgaz, Petrom, Bricostore, Romstal și alții.',
)

export default function Clients() {
  return (
    <>
      <Head title="O parte din clienții noștri">
        <p>Siglele sunt cele prezentate de firmă pe site-{'⁠'}ul ei. Unde există, legătura duce la lucrările din portofoliu.</p>
      </Head>
      <div className="wrap block">
        <ul className="clients">
          {clients.map((c) => (
            <li key={c.name}>
              <div className="logo-box">
                {c.logo && c.size ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt="" height={c.size[1]} loading="lazy" src={c.logo} width={c.size[0]} />
                ) : (
                  <b>{c.name}</b>
                )}
              </div>
              {c.logo && <b>{c.name}</b>}
              {c.work && c.find && (
                <a href={`/portofoliu?cauta=${encodeURIComponent(c.find)}`}>{c.work}</a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
