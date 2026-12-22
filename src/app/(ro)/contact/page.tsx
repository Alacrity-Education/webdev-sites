import React from 'react'
import { Ext, Facts, PageHead, Pic, Todo } from '@/site/components/ui'
import { photo } from '@/site/content'
import { ADDRESS, CENTRE, CIF, EMAIL, FACEBOOK, HELP, MAP, NAME, OFFICIAL, PHONE, YOUTUBE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/contact', 'Contact', 'Adresa, telefonul și e-mailul ACDB din Focșani, județul Vrancea.')

export default async function Page() {
  return (
    <>
      <PageHead title="Contact">
        <p className="lead">
          Ai găsit un animal rănit? Sună la <a href="tel:112">112</a> sau vezi{' '}
          <a href={HELP}>ce ai de făcut până vine ajutorul</a>.
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Sediul ACDB</h2>
            <Facts
              rows={[
                ['Denumire', NAME],
                [
                  'Adresa',
                  <React.Fragment key="a">
                    {ADDRESS}
                    <br />
                    <Ext href={MAP}>Vezi pe hartă</Ext>
                  </React.Fragment>,
                ],
                ['Telefon și fax', <a href={PHONE.href} key="t">{PHONE.label}</a>],
                ['E-mail', <a href={`mailto:${EMAIL}`} key="e">{EMAIL}</a>],
                ['Cod fiscal', CIF],
                ['Program', <Todo key="p">programul de lucru al biroului</Todo>],
                [
                  'Rețele sociale',
                  <React.Fragment key="s">
                    <Ext href={FACEBOOK}>Facebook</Ext>, <Ext href={YOUTUBE}>YouTube</Ext>
                  </React.Fragment>,
                ],
              ]}
            />
          </div>
          <div>
            <h2>Centrul de Reabilitare</h2>
            <p>
              Centrul este la Petrești, la câțiva kilometri de Focșani. <a href={`${CENTRE}#contact`}>Cum ajungi la Centru</a>
            </p>
            <Pic className="shot gap" photo={await photo(55)} />
            <p className="small">
              Persoanele de contact și numerele lor sunt pe{' '}
              <Ext href={`${OFFICIAL}/contact`}>pagina oficială de contact</Ext>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
