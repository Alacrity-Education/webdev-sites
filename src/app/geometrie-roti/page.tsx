import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { Camber, Caster, Toe } from '@/components/Drawings'
import { points } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Geometrie roți',
  'Când se verifică geometria roților și ce înseamnă unghiul de cădere, unghiul de fugă și convergența. Două adrese în București.',
)

const Fig = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <figure>
    {children}
    <figcaption>{title}</figcaption>
  </figure>
)

export default function Page() {
  return (
    <>
      <PageHead title="Geometrie roți">
        <p className="lead">
          Verificarea și reglarea geometriei previn uzura prematură a anvelopelor și apariția unor evenimente rutiere
          neplăcute.
        </p>
      </PageHead>
      <div className="wrap block split">
        <div>
          <h2>Când o verificați</h2>
          <ul className="ticks">
            <li>la cel mult 10.000 km parcurși</li>
            <li>de fiecare dată când schimbați anvelopele</li>
          </ul>
          <p>
            Alinierea roților față de direcția de mers și a unei roți față de cealaltă este foarte importantă pentru
            manevrabilitate și pentru siguranța în timpul deplasării. Abaterile de la paralelism duc la uzura neuniformă a
            anvelopelor și a sistemului de suspensie.
          </p>
        </div>
        <div>
          <h2>Unde veniți</h2>
          <ul className="contacts">
            {points.map((p) => (
              <li key={p.id}>
                <h3>{p.street}</h3>
                <p>{p.services[0]}</p>
                <p>
                  <Tel className="big" to={p.phones[0]} />
                </p>
              </li>
            ))}
          </ul>
          <p>
            <a className="button plain" href="/preturi">
              Prețuri la geometrie
            </a>
          </p>
        </div>
      </div>

      <section className="tint" id="cadere">
        <div className="wrap block angle-row">
          <div>
            <h2>Unghiul de cădere (camber)</h2>
            <p>
              Este unghiul ascuțit dintre planul median al roții și o perpendiculară pe planul căii de rulare. Este pozitiv
              atunci când partea superioară a roții este înclinată spre exterior.
            </p>
            <p>
              Unghiul de cădere afectează tracțiunea. În general, o cădere mai negativă, cu partea superioară a roții
              înclinată spre interior, crește aderența, prin creșterea tracțiunii laterale a roților în viraje.
            </p>
            <p>
              Valoarea optimă depinde de valoarea maximă a unghiului de fugă. De regulă, cu cât unghiul de fugă este mai
              mare, cu atât se cere un unghi de cădere mai mic, și invers.
            </p>
          </div>
          <div className="figs">
            <Fig title="Cădere pozitivă: partea de sus, spre exterior">
              <Camber tilt={-9} title="Roata din față, văzută din față, înclinată cu partea de sus spre exteriorul mașinii" />
            </Fig>
            <Fig title="Cădere negativă: partea de sus, spre interior">
              <Camber tilt={9} title="Roata din față, văzută din față, înclinată cu partea de sus spre mașină" />
            </Fig>
          </div>
        </div>
      </section>

      <section id="fuga">
        <div className="wrap block angle-row">
          <div>
            <h2>Unghiul de fugă (caster)</h2>
            <p>
              Este proiecția, pe planul median longitudinal al automobilului, a unghiului ascuțit pe care îl face cu
              verticala axa reală sau fictivă a pivotului fuzetei. Este pozitiv când partea de sus a axei pivotului este
              înclinată spre spate.
            </p>
            <p>
              Unghiul de fugă afectează viteza de răspuns a direcției. În general, un unghi mai mic, adică mai drept, este
              optim pe o suprafață de rulare alunecoasă și dificilă, iar unul mai mare, adică mai înclinat, este optim pe
              suprafețe plane, de înaltă tracțiune.
            </p>
          </div>
          <div className="figs">
            <Fig title="Fugă pozitivă: axa pivotului, înclinată spre spate">
              <Caster tilt={-14} title="Roată văzută din lateral, cu axa pivotului înclinată cu partea de sus spre spatele mașinii" />
            </Fig>
            <Fig title="Fugă negativă: axa pivotului, înclinată spre față">
              <Caster tilt={14} title="Roată văzută din lateral, cu axa pivotului înclinată cu partea de sus spre fața mașinii" />
            </Fig>
          </div>
        </div>
      </section>

      <section className="tint" id="convergenta">
        <div className="wrap block angle-row">
          <div>
            <h2>Convergența roților</h2>
            <p>
              Este unghiul format între planul median longitudinal al automobilului și dreapta de intersecție a planului
              median al roții cu planul căii de rulare. Este pozitivă (toe-in) când partea din față a roții este înclinată
              spre planul median al automobilului și negativă (toe-out) în cazul invers. Roțile paralele cu linia centrală au
              un unghi neutru, de 0 grade.
            </p>
            <p>
              Convergența este folosită pentru a stabiliza automobilul prin pierderea tracțiunii: induce frecare și o
              anumită patinare la nivelul anvelopelor.
            </p>
          </div>
          <div className="figs">
            <Fig title="Convergență pozitivă (toe-in)">
              <Toe title="Roțile din față văzute de sus, cu partea din față apropiată de linia centrală" turn={9} />
            </Fig>
            <Fig title="Convergență negativă (toe-out)">
              <Toe title="Roțile din față văzute de sus, cu partea din față îndepărtată de linia centrală" turn={-9} />
            </Fig>
          </div>
        </div>
      </section>
      <div className="wrap after">
        <p className="source">
        Explicațiile sunt cele de pe site-{'⁠'}ul firmei. În desene, unghiurile sunt mărite ca să se vadă.
      </p>
      </div>
    </>
  )
}
