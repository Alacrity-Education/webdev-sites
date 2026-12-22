import { BarTable, Card, Ext, Missing, PageHead } from '@/components/Parts'
import { getTopics } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('colectii')

export default async function Page() {
  const topics = await getTopics('colectii')
  return (
    <>
      <PageHead title="Colecțiile muzeului" lead="Minerale, fosile, minereuri și roci, aproape toate din zona vulcanică Baia Mare și din împrejurimi." />
      <section className="section wrap split">
        <div className="prose">
          <p>Totul a pornit de la 1.502 piese nedeterminate și neinventariate, aflate de mulți ani într-o magazie a Muzeului Județean Maramureș. În jurul lor s-au adunat, prin colectări din subteran, achiziții și donații, 20.394 de piese, câte erau la 1 ianuarie 2016. În 2021 erau 20.914, împreună cu colecția didactică, după casarea a 575 de piese degradate.</p>
          <p>Multe dintre eșantioane sunt unicate sau rarități mondiale. 88 de piese fac parte din tezaurul patrimoniului cultural național, iar alte 195 au fost clasate în categoria „fond” prin ordinul ministrului Culturii din 20 august 2021.</p>
          <p>Între 2022 și 2024, colecțiile au crescut cu 1.194 de piese: 28 cumpărate și 1.166 donate de colecționari.</p>
          <p className="muted source">Surse: <Ext href="https://www.muzeuminbm.ro/colectiegeneralitati/">Colecțiile muzeului</Ext>, <Ext href="https://www.muzeuminbm.ro/wp-content/uploads/2018/11/Raport-MusMin-2018_2021.pdf">Raportul de activitate 2018–2021 (PDF)</Ext> și <Ext href="https://www.muzeuminbm.ro/wp-content/uploads/2018/11/Raport-de-activitate-MusMin-2022-2025.pdf">Raportul de activitate 2022–2025 (PDF)</Ext></p>
        </div>
        <div>
          <BarTable
            bars={{ caption: 'Piese pe colecții, la 1 ianuarie 2016', unit: '', rows: [['Minerale', 16985], ['Fosile', 2405], ['Minereuri', 569], ['Roci', 435]] }}
            hrefs={{ Minerale: '/colectii/minerale', Fosile: '/colectii/fosile', Minereuri: '/colectii/minereuri', Roci: '/colectii/roci' }}
          />
          <Missing>Numărul total de piese de astăzi. Cel mai nou total găsit pe site-ul oficial este cel din 2021.</Missing>
        </div>
      </section>
      <section className="section wrap">
        <h2>Cele patru colecții</h2>
        <div className="cards cards-4">{topics.map((t) => <Card key={t.slug} href={`/colectii/${t.slug}`} img={t.image} title={t.title} note={t.lead} />)}</div>
      </section>
    </>
  )
}
