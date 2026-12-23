import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Despre noi',
  'AutoCSI este un service auto multimarcă din Cluj-Napoca, făcut de oameni cu experiență în mecanica auto.',
)

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p className="lead">
          AutoCSI este o companie formată din oameni cu experiență vastă în domeniul mecanicii auto, care și-⁠au dorit să
          ofere servicii de calitate, la prețuri corecte.
        </p>
      </PageHead>
      <div className="wrap block text">
        <h2>Din pasiune pentru mașini</h2>
        <p>
          Ceea ce ne recomandă cel mai mult pentru service auto, mentenanță și inspecții tehnice periodice este pasiunea pe
          care o avem pentru mașini. Suntem acei puțini oameni care au transformat pasiunea copilăriei într-⁠o slujbă, iar
          acum într-⁠o afacere, pentru că noi punem suflet în ceea ce facem.
        </p>
        <h2>Același respect pentru mașină și pentru proprietar</h2>
        <p>
          Știm ce înseamnă să ai probleme cu mașina, să ai nevoie de experți în domeniu și să fii dezamăgit de alegerea
          făcută. De aceea ne-⁠am propus să oferim servicii de calitate și să tratăm cu același respect atât mașina, cât și
          proprietarul.
        </p>
        <h2>Vă îndrumăm și când nu vă putem ajuta noi</h2>
        <p>
          Lucrăm la mașini de orice marcă sau model. În cazul în care nu avem expertiză pe modelul mașinii dumneavoastră, vă
          vom îndruma către altcineva, pentru că timpul contează la fel de mult pentru noi, cât și pentru clienții noștri.
        </p>
        <p className="buttons">
          <Tel className="button">Sunați: </Tel>
          <a className="button plain" href="/servicii">
            Vedeți serviciile
          </a>
        </p>
      </div>
    </>
  )
}
