import React from 'react'
import { pageMeta } from '@/site/meta'
import { ESCAPE, OFFICIAL, READ } from '@/site/nav'
import { Ext, Facts, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/escape-room',
  'Escape Room: Sweet Escape',
  'Sweet Escape, camera de evadare din Teatrul „Tudor Vianu” Giurgiu: preț, vârstă, rezervări și reguli.',
)

export default function Page() {
  return (
    <>
      <PageHead title="Escape Room: Sweet Escape">
        <p>Căsuța de turtă dulce a vrăjitoarei, o cameră cu ghicitori din care ieși dacă găsești cheia.</p>
        <p className="buttons">
          <a className="btn" href={ESCAPE.href}>
            Rezervări: {ESCAPE.label}
          </a>
        </p>
        <p>
          Prin WhatsApp sau SMS. La {READ}, pe site-{'\u2060'}ul oficial nu era niciun interval deschis pentru rezervare online.
        </p>
      </PageHead>
      <Section>
        <div className="two">
          <div>
            <h2>Povestea</h2>
            <p>
              La marginea unei păduri pe care nu o găsești pe nicio hartă se află o căsuță acoperită cu turtă dulce, acadele
              uriașe și vitralii din zahăr topit. Nu e un vis, e o capcană dulce.
            </p>
            <p>
              Vrăjitoarea a plecat pentru o oră la târgul de elixire. Până se întoarce, descoperiți secretele casei, rezolvați
              ghicitorile ascunse în borcane colorate și găsiți cheia din „Camara Vrăjitoarei”.
            </p>
            <p>Concept și realizare cameră: Ana-Maria Udeanu.</p>
          </div>
          <div>
            <h2>Pe scurt</h2>
            <Facts
              items={[
                ['Preț', '50 lei de persoană'],
                ['Durata', '60 de minute în cameră'],
                ['Dificultate', '3 din 5'],
                ['Echipa', '2–5 persoane pe pagina jocului; 2–4 în termeni'],
                ['Vârsta minimă', '6 ani sau 7 ani: pagina jocului scrie ambele variante'],
              ]}
            />
            <Todo>vârsta minimă și numărul maxim de jucători, confirmate de teatru.</Todo>
          </div>
        </div>
      </Section>
      <Section title="Reguli de participare" id="reguli" tint>
        <ul className="list">
          <li>Copiii până la 10 ani intră în cameră doar cu un adult.</li>
          <li>Între 10 și 14 ani este nevoie de acordul scris al părintelui sau de un adult însoțitor.</li>
          <li>Vino cu cel puțin 15 minute înainte, pentru instructaj.</li>
          <li>Rezervarea se anulează sau se schimbă cu cel puțin 4 ore înainte.</li>
          <li>Ușa este încuiată în timpul jocului. Organizatorii o deschid de urgență dacă apare o problemă.</li>
          <li>Jocul este urmărit prin camere video și audio. Imaginile se păstrează cel mult 3 luni.</li>
          <li>Obiectele personale se lasă la garderobă. Fotografierea și filmarea în cameră sunt interzise.</li>
          <li>Obiectele stricate se plătesc pe loc.</li>
        </ul>
        <p className="more">
          <Ext href={`${OFFICIAL}/termeni-si-conditii-escape-room`}>Termenii și condițiile complete</Ext>
          <Ext href={`${OFFICIAL}/escape-room`}>Rezervare online, pe site-{'\u2060'}ul oficial</Ext>
        </p>
      </Section>
    </>
  )
}
