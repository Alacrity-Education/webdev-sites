import type { Metadata } from 'next'
import React from 'react'
import { Call, PageHead, Photo } from '@/components/Bits'
import { services } from '@/site/services'

export const metadata: Metadata = {
  title: 'Service',
  description:
    'Electrică, mecanică, direcție, tinichigerie, vopsitorie și service roți la Mancar Motors, Constanța: lucrări și dotări.',
}

const List = ({ title, items }: { title: string; items?: string[] }) =>
  items ? (
    <div>
      <h3>{title}</h3>
      <ul className="dots">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  ) : null

export default function ServicePage() {
  return (
    <>
      <PageHead title="Service">
        <p>
          Pentru autoturisme și autovehicule de până la <span className="nb">3,5 tone</span> din gama VW, Audi, Seat și Skoda.
          Pentru o programare sau un preț, sunați.
        </p>
        <Call />
      </PageHead>
      {services.map((s) => (
        <section className="work" id={s.id} key={s.id}>
          <div className="wrap">
            <h2>{s.title}</h2>
            {s.posts && <p className="posts">{s.posts}</p>}
            <div className="work-cols" data-photos={s.photos.length || undefined}>
              <div className="lists">
                <List items={s.jobs} title="Lucrări" />
                <List items={s.tools} title="Dotări" />
                {s.id === 'mecanica' && (
                  <div className="turbo" id="turbosuflante">
                    <h3>Turbosuflante</h3>
                    <p>
                      Firma se prezintă drept reprezentanță în Constanța pentru reparații de turbosuflante, în sistem cu
                      turbosuflantă la schimb.
                    </p>
                    <ul className="dots">
                      <li>Montaj și recondiționare cu garanție 1 an</li>
                      <li>Peste 30 de tipuri de turbosuflante recondiționate în stoc</li>
                    </ul>
                    <p className="source">
                      Sursa: <a href="http://mancarmotors.ro/mecanica.html">pagina „mecanica” a site-ului oficial</a>, care nu
                      are dată. Confirmați la telefon stocul și garanția.
                    </p>
                  </div>
                )}
              </div>
              {s.photos.length > 0 && (
                <div className="shots">
                  {s.photos.map((p) => (
                    <Photo key={p} name={p} sizes="(min-width: 900px) 480px, (min-width: 600px) 50vw, 100vw" />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
      <section className="tint">
        <div className="wrap block">
          <h2>Inspecția tehnică periodică</h2>
          <p>Stația ITP are pagina ei, cu dotările și ce trebuie să întrebați înainte să veniți.</p>
          <a className="button plain" href="/itp">
            Pagina ITP
          </a>
        </div>
      </section>
    </>
  )
}
