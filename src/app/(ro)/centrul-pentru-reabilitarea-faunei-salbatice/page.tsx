import React from 'react'
import { Ext, Facts, NewsCard, PageHead, Pic, Todo } from '@/site/components/ui'
import { news, photo } from '@/site/content'
import { CENTRE, CENTRE_OFFICIAL, EMAIL, HELP, PAGO, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  CENTRE,
  'Centrul pentru Reabilitarea Faunei Sălbatice',
  'Centrul ACDB de la Petrești, Vrancea, tratează și eliberează animale sălbatice rănite, bolnave sau orfane, din 2007.',
  'ro',
  '/images/34-caprioara-960.webp',
)

export default async function Page() {
  const latest = (await news()).filter((n) => n.cat === 'centru' && n.photo && n.photo.id !== 54).slice(0, 3)
  return (
    <>
      <PageHead
        lead="Aici ajung animalele sălbatice rănite, bolnave sau rămase orfane. Le tratăm și le pregătim să se întoarcă în natură."
        title="Centrul pentru Reabilitarea Faunei Sălbatice"
      >
        <p className="actions">
          <a className="btn" href={HELP}>
            Am găsit un animal rănit
          </a>
          <a className="btn btn-line" href="#contact">
            Contact și acces
          </a>
        </p>
      </PageHead>

      <section className="band">
        <div className="wrap split">
          <div className="prose">
            <h2>Despre Centru</h2>
            <p>
              ACDB a înființat Centrul în 2007, cu sprijinul Consiliului Județean Vrancea, pe locul fostei grădini
              zoologice de la Crângul Petrești, la câțiva kilometri de Focșani. Este primul centru autorizat din România
              și, potrivit ACDB, cel mai mare ca suprafață. Anul este cel din pagina oficială a Centrului;{' '}
              <Ext href="https://www.acdb.ro/about-us">pagina în engleză despre ACDB</Ext> indică 2004.
            </p>
            <p>
              Medici veterinari, biologi și voluntari lucrează aici zi de zi. Centrul poate primi orice specie din fauna
              României, de la păsări mici la urși, lupi și râși.
            </p>
            <p>
              Mulți pacienți ajung la Centru din cauza accidentelor rutiere, a coliziunilor cu clădiri sau linii
              electrice ori a unor acte de cruzime.
            </p>
          </div>
          <Pic className="shot" photo={await photo(57)} />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <div>
            <h2>Unde intervenim</h2>
            <p>
              Centrul este autorizat la nivel național, dar timpul contează. De aceea intervenim cu prioritate în regiune,
              iar cazurile din apropierea altor centre sunt îndrumate către acestea.
            </p>
          </div>
          <div>
            <h2>Ce urmărim</h2>
            <p>
              Să reabilităm animalele rănite sau bolnave și să le eliberăm în mediul lor. În același timp, vrem ca tot mai
              mulți oameni să știe ce au de făcut când găsesc un animal sălbatic în dificultate.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="contact">
        <div className="wrap split">
          <div>
            <h2>Contact și acces</h2>
            <Facts
              rows={[
                ['Urgențe', <a href="tel:112" key="1">112</a>],
                ['Telefon ACDB', <a href={PHONE.href} key="2">{PHONE.label}</a>],
                [
                  'Telefonul Centrului',
                  <React.Fragment key="3">
                    <Todo>un număr de urgență al Centrului. În 2017, ACDB anunța linia gratuită 0800 800 778; de confirmat dacă mai funcționează</Todo>
                    <br />
                    Persoana de contact este pe <Ext href={CENTRE_OFFICIAL}>pagina oficială a Centrului</Ext>.
                  </React.Fragment>,
                ],
                ['E-mail', <a href={`mailto:${EMAIL}`} key="4">{EMAIL}</a>],
                [
                  'Cum ajungi',
                  'Pe E85 până la sensul giratoriu de la intersecția cu drumul județean DJ204E, apoi încă 1 km pe drumul comunal DC144.',
                ],
                ['Program', <Todo key="5">programul Centrului și dacă poate fi vizitat</Todo>],
              ]}
            />
          </div>
          <div>
            <h2>Vezi Centrul</h2>
            <p>ACDB are două filme despre Centru pe YouTube.</p>
            <p className="actions">
              <Ext className="btn btn-line" href="https://www.youtube.com/watch?v=aTicvTju_b8">
                Filmul 1
              </Ext>
              <Ext className="btn btn-line" href="https://www.youtube.com/watch?v=8tUU3DpTxYU">
                Filmul 2
              </Ext>
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <div id="vino-voluntar">
            <h2>Vino voluntar!</h2>
            <p>
              Iubești natura și vrei să contribui la salvarea și reabilitarea animalelor sălbatice? Vino voluntar la
              Petrești. Pentru înscriere, scrie-⁠ne la <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
            <p className="more">
              <a href="/sustine#voluntariat">Pașii pentru voluntariat</a>
            </p>
          </div>
          <div id="doneaza-hrana">
            <h2>Donează hrană!</h2>
            <p>
              Avem nevoie de cereale, granule concentrate, fructe, lucernă sau fân. Scrie-⁠ne la{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> și echipa asigură transportul. Cerealele pot fi puse și în cutiile
              speciale din satele Biliești și Vânători.
            </p>
            <p className="more">
              <Ext href={PAGO}>Donează cu PAGO</Ext>
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Noutăți de la Centru</h2>
          <ul className="cards three">
            {latest.map((n) => (
              <NewsCard key={n.path} n={n} />
            ))}
          </ul>
          <p className="more">
            <a href="/stiri/centru-reabilitare">Toate noutățile de la Centru</a>
            <a href={`${CENTRE}/povesti-de-succes`}>Povești de succes</a>
          </p>
        </div>
      </section>
    </>
  )
}
