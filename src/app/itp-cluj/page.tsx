import React from 'react'
import { Page } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Inspecția tehnică periodică',
  'ITP în Cluj-Napoca pentru vehicule cu masa maximă autorizată de 3,5 tone, pe benzină, diesel sau GPL, inclusiv 4x4 permanent.',
)

export default function Itp() {
  return (
    <Page
      lead="Inspecția tehnică periodică este o verificare complexă a autovehiculului. O facem la două stații din Cluj-Napoca, în cartierele Gheorgheni și Iris."
      title="Inspecția tehnică periodică"
    >
      <h2>Ce vehicule verificăm</h2>
      <ul className="lines">
        <li>
          Masa maximă autorizată de <span className="nb">3,5 tone</span>
        </li>
        <li>Combustibil: diesel, benzină și GPL</li>
        <li>Inclusiv vehicule cu tracțiune integrală permanentă 4x4</li>
      </ul>

      <h2>Înainte să veniți</h2>
      <p>
        Programați-{'⁠'}vă la telefon, în timpul programului. Aduceți{' '}
        <a href="/documente-necesare">documentele necesare</a> și asigurați-{'⁠'}vă că vehiculul este în stare bună.
        Inspecția durează aproximativ <span className="nb">o oră și jumătate</span>.
      </p>
      <p>
        <a href="/tarife-itp-cluj">Tariful</a> pornește de la <span className="nb">180 lei</span>, cu TVA inclus. Confirmați-
        {'⁠'}l la telefon.
      </p>

      <h2 id="respinsa">Dacă mașina este respinsă</h2>
      <p>
        Aveți dreptul ca în <span className="nb">30 de zile</span>, după efectuarea reparațiilor necesare, să vă prezentați la o
        re-{'⁠'}verificare a sistemelor reparate, la aceeași stație ITP. Revenirile sunt gratuite; confirmați la telefon
        când vă programați din nou.
      </p>
    </Page>
  )
}
