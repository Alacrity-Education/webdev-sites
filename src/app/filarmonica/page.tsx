import { EventList } from '@/site/components/Events'
import { Ext, Figure, PageHead } from '@/site/components/ui'
import { cards, photo } from '@/site/content'
import { CHECKED, FACEBOOK, FID, TICKETS, YOUTUBE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/filarmonica',
  'Filarmonica „Ion Dumitrescu”',
  'Orchestra simfonică și Corul Euphonia din Râmnicu Vâlcea: concerte lunea la 19:00 în Sala Lahovari, bilete și abonamente.',
)

export default async function Filarmonica() {
  const [strings, choir, summer, solo] = [
    await photo(3),
    await photo(4),
    await photo(5),
    await photo(7),
  ]
  const all = (await cards()).filter((e) => e.by.some((b) => b.startsWith('Filarmonica')))
  return (
    <>
      <PageHead
        lead="Concerte lunea, de la 19:00, în Sala Lahovari. Stagiunea 2026–2027 este a 32-⁠a."
        logo={{ src: '/filarmonica.svg', width: 362, height: 312 }}
        title="Filarmonica „Ion Dumitrescu”"
      >
        <p className="actions">
          <Ext className="btn" href={TICKETS.filarmonica}>
            Bilete online
          </Ext>
          <a className="btn btn-line" href="/bilete#abonamente">
            Abonamente
          </a>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap">
          <h2>Concertele care urmează</h2>
          <EventList
            checked={CHECKED}
            empty="Niciun concert viitor în lista citită de pe site-⁠ul Filarmonicii pe 22 decembrie 2026."
            events={all}
            limit={3}
            show="next"
          />
        </div>
      </section>
      <section className="band tint" id="orchestra">
        <div className="wrap split">
          <Figure photo={strings} sizes="(min-width: 900px) 560px, 92vw" />
          <div className="prose">
            <h2>Orchestra simfonică</h2>
            <p>
              A pornit de la orchestra de coarde „Concertino” a profesorului Aurel Popescu. Teodor
              Costin a fost dirijor permanent între 1995 și 2000, iar Florin Totan, din 2000 până în
              2020. Astăzi dirijor este Tiberiu Dragoș Oprea.
            </p>
            <p>
              Repertoriul merge de la integrala simfoniilor de Beethoven la operă, operetă, jazz
              simfonic și muzică de film. Vara, orchestra cântă și în aer liber.
            </p>
            <p>
              <Ext href={`${FID}/membrii-orchestrei-simfonice/`}>Membrii orchestrei</Ext>
              <br />
              <Ext href={`${FID}/dirijorii-filarmonicii-ion-dumitrescu/`}>Dirijorii</Ext>
            </p>
          </div>
        </div>
      </section>
      <section className="band" id="euphonia">
        <div className="wrap split">
          <div className="prose">
            <h2>Corul Euphonia</h2>
            <p>
              Mihail Ștefănescu l-⁠a fondat în 1981, sub numele „Arutela”, și l-⁠a condus peste 35
              de ani. Se numește „Euphonia” din anul următor și a stat, în 1995, la baza
              Filarmonicii.
            </p>
            <p>
              Are peste 2.000 de piese în repertoriu și a cântat în Franța, Italia, Belgia, Olanda,
              Germania și Austria. Din noiembrie 2024 este pregătit de dirijorul Marian Stroe.
            </p>
            <p>
              <Ext href={`${FID}/corul-euphonia/`}>Istoria și membrii corului</Ext>
            </p>
          </div>
          <Figure photo={choir} sizes="(min-width: 900px) 560px, 92vw" />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <Figure photo={summer} sizes="(min-width: 900px) 560px, 92vw" />
          <div className="prose">
            <h2>Concerte de vară, jazz și tinere talente</h2>
            <p>
              Din februarie 2022, Filarmonica are și o formație de jazz, New Phil Jazz Band, cu
              muzicieni din orchestră și invitați.
            </p>
            <p>
              Festivalul „Tinere Talente”®, marcă înregistrată a Filarmonicii, a ajuns la ediția a
              46-⁠a pe 17 și 18 mai 2026.{' '}
              <Ext href={`${FID}/festivalul-tinere-talente/`}>Pagina festivalului</Ext>
            </p>
            <p>
              <Ext href={FACEBOOK}>Facebook</Ext>
              <br />
              <Ext href={YOUTUBE}>YouTube</Ext>
            </p>
          </div>
        </div>
      </section>
      <section className="band" id="istoric">
        <div className="wrap split top">
          <div className="prose">
            <h2>Istoric</h2>
            <dl className="steps">
              <div>
                <dt>1995</dt>
                <dd>
                  Filarmonica se înființează sub egida Consiliului Județean Vâlcea și primește Sala
                  Lahovari.
                </dd>
              </div>
              <div>
                <dt>1999</dt>
                <dd>Trece la Primăria Municipiului Râmnicu Vâlcea.</dd>
              </div>
              <div>
                <dt>2012</dt>
                <dd>Sala este reabilitată: scenă refăcută, lambriuri și scaune noi.</dd>
              </div>
              <div>
                <dt>2026</dt>
                <dd>
                  Devine o structură a <a href="/centrul-cultural">Centrului Cultural Municipal</a>.
                </dd>
              </div>
            </dl>
            <p>
              Poartă numele lui Ion Dumitrescu (Oteșani, județul Vâlcea, 1913 – București, 1996),
              compozitor, profesor și dirijor, autorul suitei „Muntele Retezat”.
            </p>
            <p>
              Sala Lahovari a fost construită în anii 1930 ca sală de festivități a liceului
              „Alexandru Lahovari”, iar după război a găzduit Cinematograful Unirea.{' '}
              <Ext href={`${FID}/despre-noi/`}>Istoria Filarmonicii și a clădirii</Ext>
            </p>
          </div>
          <Figure photo={solo} sizes="(min-width: 900px) 560px, 92vw" />
        </div>
      </section>
    </>
  )
}
