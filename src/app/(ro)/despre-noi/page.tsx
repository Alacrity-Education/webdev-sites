import React from 'react'
import { Bullets, Facts, PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { CENTRE, CIF, NAME } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/despre-noi', 'Despre ACDB', 'Cine este ACDB, ce viziune, ce misiune și ce valori are.')

export default async function Page() {
  return (
    <>
      <PageHead
        lead="ACDB acționează pentru conservarea speciilor de faună sălbatică și a habitatului lor."
        title="Despre ACDB"
      />
      <section className="band">
        <div className="wrap split">
          <div className="prose">
            <h2>Pentru ce lucrăm</h2>
            <ul className="bullets">
              <li>
                Populații sănătoase de <a href="/specii-cheie/ursul-brun-ursus-arctos">urs</a>,{' '}
                <a href="/specii-cheie/lupul-canis-lupus">lup</a>, <a href="/specii-cheie/rasul-lynx-lynx">râs</a>,{' '}
                <a href="/specii-cheie/vidra-lutra-lutra">vidră</a> și{' '}
                <a href="/specii-cheie/pisica-salbatica-felis-silvestris">pisică sălbatică</a> în mediul sălbatic
              </li>
              <li>Educarea publicului despre beneficiile prezenței carnivorelor mari</li>
              <li>
                <a href="/arii-protejate">Arii protejate</a> păstrate, atât pentru specii, cât și pentru comunitățile
                locale
              </li>
              <li>Un turism sustenabil, bazat pe valorile naturale, care contribuie la conservarea naturii</li>
              <li>
                <a href={CENTRE}>Salvarea și tratarea animalelor sălbatice</a> rănite sau bolnave și reintroducerea lor
                în natură
              </li>
            </ul>
          </div>
          <Pic className="shot" photo={await photo(44)} />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <div>
            <h2>Viziune</h2>
            <p>
              Viziunea noastră este aceea a unei lumi în care valorile diversității biologice sunt recunoscute și
              păstrate și în care grija față de natură este o parte importantă a vieții de zi cu zi a oamenilor.
            </p>
          </div>
          <div>
            <h2>Misiune</h2>
            <p>
              ACDB luptă pentru conservarea speciilor și habitatelor amenințate și lucrează cu comunitățile locale
              pentru o dezvoltare durabilă bazată pe respectul față de natură.
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Valori</h2>
            <Bullets
              items={[
                'Pasiune pentru studierea și conservarea faunei sălbatice și a ecosistemelor de care depinde',
                'Respect pentru peisaj și valorile sale',
                'Abordare științifică în orice inițiativă de conservare',
                'Dialog cu toți cei implicați, pentru soluții bune atât pentru natură, cât și pentru oameni',
                'Înțelegerea nevoilor culturale, sociale și economice ale comunităților locale',
              ]}
            />
          </div>
          <div>
            <h2>Pe scurt</h2>
            <Facts
              rows={[
                ['Denumire', NAME],
                ['Înființare', '2 iulie 2003. Membrii fondatori lucrează în proiecte de conservare din 1999.'],
                ['Cod fiscal', CIF],
                ['Echipa', <a href="/echipa-noastra" key="e">Vezi echipa ACDB</a>],
              ]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
