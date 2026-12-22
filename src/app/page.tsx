import React from 'react'
import { Offer, Tel } from '@/components/Bits'
import { Section } from '@/components/Section'
import { total } from '@/site/works'

const works = [
  ['Restaurantul „Caru’ cu bere”', 'București', 'instalație de gaze naturale'],
  ['Cartierul „Casa din Vis”', 'Tărtășești, Dâmbovița', 'rețea, branșamente și instalații de gaze naturale'],
  ['Spitalul Județean de Urgență', 'Reșița, Caraș-Severin', 'proiect de alimentare cu gaze naturale'],
  ['Popești, Corușu și Săliștea Nouă', 'comuna Baciu, Cluj', 'alimentare cu apă'],
  ['Comuna Semlac', 'Arad', 'rețele de canalizare și stație de epurare'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>Instalații de gaze, apă, canal și termice</h1>
            <p>Le proiectăm și le executăm: de la conducta din stradă până la centrala din casă.</p>
            <div className="buttons">
              <a className="button" href="#oferta">
                Cereți o ofertă
              </a>
              <a className="button plain" href="/servicii">
                Vedeți serviciile
              </a>
            </div>
          </div>
          <Section />
        </div>
      </section>

      <section className="urgent">
        <div className="wrap">
          <div>
            <h2>Intervenții gaze, 24h/7z</h2>
            <p>Remedierea defecțiunilor și verificări. Programul este cel publicat de firmă pe o pagină nedatată: confirmați-l la telefon.</p>
          </div>
          <Tel className="big" />
        </div>
      </section>

      <section className="wrap block">
        <h2>Ce facem</h2>
        <dl className="rows">
          <div>
            <dt>
              <a href="/servicii#gaze">Gaze naturale</a>
            </dt>
            <dd>Extinderi de rețele, branșamente și instalații de utilizare: proiectare și execuție</dd>
          </div>
          <div>
            <dt>
              <a href="/servicii#apa-canal">Apă și canal</a>
            </dt>
            <dd>Extinderi de rețele, branșamente și instalații de utilizare: proiectare și execuție</dd>
          </div>
          <div>
            <dt>
              <a href="/servicii#termice">Instalații termice și sanitare</a>
            </dt>
            <dd>Proiectare și execuție</dd>
          </div>
          <div>
            <dt>
              <a href="/servicii#centrale">Centrale termice</a>
            </dt>
            <dd>Vânzare și montaj</dd>
          </div>
        </dl>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Din portofoliu</h2>
          <ul className="picks">
            {works.map(([name, place, what]) => (
              <li key={name}>
                <b>{name}</b>
                <span>{place}</span>
                <span>{what}</span>
              </li>
            ))}
          </ul>
          <p className="more">
            <a href="/portofoliu">Toate cele {total} de poziții din portofoliu</a> (listă publicată de firmă, fără date ale lucrărilor)
          </p>
          <p>
            Printre clienții prezentați de firmă: E.ON, Transgaz, Romgaz, Petrom, Bricostore și Romstal. <a href="/clienti">Vedeți toți clienții</a>
          </p>
        </div>
      </section>

      <div id="oferta">
        <Offer />
      </div>
    </>
  )
}
