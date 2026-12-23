import React from 'react'
import { Address, Ext, Mail, MapLink, PageHead, Row, Tel } from '@/components/Bits'
import { WeekHours } from '@/components/WeekHours'
import { company, mail } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact și programări | Roll Serv',
  'Roll Serv, Strada Principală nr. 2A, sat Gura Câlnăului, comuna Vadu Pașii, județul Buzău. Telefon 0238 710 848.',
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact">
        <p>
          <Tel className="big" />
        </p>
      </PageHead>
      <div className="wrap rows">
        <Row id="programare" title="Programare și ofertă de reparație">
          <p>
            Sunați la <Tel /> sau scrieți la <Mail href={mail('Programare service')} />. Spuneți marca și modelul mașinii, ce
            lucrare vă trebuie și când puteți veni.
          </p>
          <div className="buttons">
            <Tel className="button">Sunați: </Tel>
            <a className="button plain" href={mail('Programare service')}>
              Scrieți un e-mail
            </a>
          </div>
        </Row>
        <Row title="Adresa">
          <p>{company.legal}</p>
          <Address />
          <p>
            <MapLink />
          </p>
        </Row>
        <Row title="Program">
          <WeekHours />
          <p>Pentru orele stației ITP și pentru tractări, întrebați la telefon.</p>
        </Row>
        <Row title="Facebook">
          <p>
            <Ext href={company.facebook}>Pagina Roll Serv</Ext>
          </p>
        </Row>
      </div>
    </>
  )
}
