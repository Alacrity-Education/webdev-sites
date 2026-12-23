import React from 'react'
import { Ext, Mail, PageHead, Row, Tel } from '@/components/Bits'
import { company, mail } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { parts } from '@/site/parts'

export const metadata = pageMeta(
  'Magazin piese auto | Roll Serv',
  'Piese auto noi și montaj în service la Roll Serv, Gura Câlnăului, județul Buzău. Preț și stoc la telefon 0238 710 848.',
)

export default function Parts() {
  return (
    <>
      <PageHead title="Magazin piese">
        <p>
          Vindem piese auto noi și le montăm în service. Pentru preț și stoc, sunați la <Tel />.
        </p>
      </PageHead>
      <div className="wrap rows">
        <Row id="comanda" title="Cum comandați">
          <p>
            Sunați la <Tel /> sau scrieți la <Mail href={mail('Comandă piese')} />. Spuneți marca, modelul, anul mașinii și
            piesa căutată.
          </p>
          <p>
            În anunțurile din septembrie 2015, piesele se ridicau din magazin sau se livrau prin curier rapid, aveau garanție de
            18 luni și discount la montarea în service. Întrebați ce condiții se aplică acum.
          </p>
        </Row>
        <Row id="dezmembrari" title="Piese din dezmembrări">
          <p>
            Pentru piese din dezmembrări, vedeți site-ul partener <Ext href={company.usedParts}>www.autorolla.ro</Ext>
          </p>
        </Row>
        <Row id="noi" title="Piese noi, anunțuri din septembrie 2015">
          <p>
            Lista arată ce fel de piese am avut în magazinul online. Sunați pentru stoc și preț.
          </p>
          <div className="parts">
            {parts.map((p) => (
              <div key={p.group}>
                <h3>{p.group}</h3>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p>
            <Ext className="more" href={company.shop}>
              Magazinul online Roll Serv
            </Ext>
          </p>
        </Row>
      </div>
    </>
  )
}
