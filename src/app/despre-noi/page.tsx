import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Photo } from '@/components/Bits'
import type { PhotoName } from '@/site/photos'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Mancar Motors, service auto în Constanța: atelierul, sala de așteptare, terasa și fotografii din curte și din hale.',
}
const shots: PhotoName[] = [
  'hale-deschise', 'curte', 'sala-asteptare-2',
  'golf-elevator', 'microbuz-elevator', 'mecanic-duba',
  'duba-elevator', 'fata-demontata-2', 'vopsitor-capota',
  'vopsire-piese', 'usi-vopsitorie', 'sala-asteptare',
]

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p>
          Mancar Motors oferă servicii complete pentru repararea și întreținerea autoturismelor și autovehiculelor cu un tonaj
          maxim de <span className="nb">3,5 tone</span>, din gama VW, Audi, Seat și Skoda.
        </p>
      </PageHead>
      <section className="wrap split block">
        <Photo eager name="fatada-hale" sizes="(min-width: 900px) 580px, 100vw" />
        <div>
          <h2>Ce avem în atelier</h2>
          <ul className="dots">
            <li>Diagnoză computerizată și testare electronică</li>
            <li>Electrică și mecanică</li>
            <li>Tinichigerie, cu stand de redresat caroserii</li>
            <li>Vopsitorie</li>
            <li>Reglaj computerizat al direcției</li>
            <li>Inspecție tehnică periodică</li>
          </ul>
          <blockquote>
            <p>„Suntem profesioniști în ceea ce facem și căutăm în fiecare proiect să ne depășim pe noi înșine, tinzând către perfecțiune.”</p>
            <footer>Mancar Motors, pe site-ul oficial</footer>
          </blockquote>
          <a className="more" href="/service">
            Toate lucrările și dotările
          </a>
        </div>
      </section>
      <section className="tint">
        <div className="wrap split">
          <div>
            <h2>Cât așteptați</h2>
            <p>
              Aveți la dispoziție o terasă în aer liber și o sală de așteptare. De acolo puteți urmări video mașina pe toată
              durata reparației: posturile de lucru pentru electrică și mecanică sunt monitorizate.
            </p>
            <p>Accesul la internet este liber în toată unitatea.</p>
            <h3>Accesul în hale</h3>
            <p>
              Clienții și persoanele neautorizate nu pot intra în zonele de lucru, pentru buna desfășurare a reparațiilor.
            </p>
          </div>
          <Photo name="terasa" sizes="(min-width: 900px) 580px, 100vw" />
        </div>
      </section>
      <section className="wrap block">
        <h2>Fotografii</h2>
        <div className="grid">
          {shots.map((n) => (
            <Photo key={n} name={n} sizes="(min-width: 1000px) 400px, 50vw" />
          ))}
        </div>
        <p className="source">Fotografiile sunt ale firmei, de pe site-ul oficial. Nu au dată.</p>
      </section>
    </>
  )
}
