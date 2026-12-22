import React from 'react'
import { pageMeta } from '@/site/meta'
import { Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta(
  '/parteneri',
  'Parteneri',
  'Partenerii, sponsorii și partenerii media ai Teatrului „Tudor Vianu” din Giurgiu.',
)

const List = ({ items }: { items: [string, string?][] }) => (
  <ul className="docs">
    {items.map(([name, href]) => (
      <li key={name} style={{ padding: href ? undefined : '0.6rem 0' }}>
        {href ? <Ext href={href}>{name}</Ext> : name}
      </li>
    ))}
  </ul>
)

export default function Page() {
  return (
    <>
      <PageHead title="Parteneri">
        <p>Mulțumim partenerilor noștri care ne susțin activitatea.</p>
      </PageHead>
      <Section>
        <div className="two">
          <div>
            <h2>Parteneri și sponsori</h2>
            <List
              items={[
                ['Consiliul Județean Giurgiu', 'https://cjgiurgiu.ro/'],
                ['Casa cu Flori, Giurgiu', 'https://www.facebook.com/casacuflorigiurgiu/?locale=ro_RO'],
                ['UNARTE, București'],
              ]}
            />
          </div>
          <div>
            <h2>Parteneri media</h2>
            <List
              items={[
                ['Giurgiu Neoficial'],
                ['Animest', 'https://www.plus.animest.ro/animest-giurgiu-mic-festival-de-filme-de-animatie--pentru-intreaga-familie'],
                ['Giurgiu Tribune'],
                ['Giurgiuveanul', 'https://www.giurgiuveanul.ro/stiri/'],
                ['Cronica Giurgiuveană', 'https://cronicagiurgiuveana.ro/'],
                ['AlyTV'],
                ['Jurnal Giurgiuvean', 'https://jurnalgiurgiuvean.ro/'],
                ['TV Giurgiu', 'https://tvgiurgiu.ro/'],
                ['Giurgiu Express', 'https://giurgiu-express.ro/'],
                ['Kiss FM', 'https://www.kissfm.ro/'],
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  )
}
