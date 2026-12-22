import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, Fact, PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta('/en/about-us', 'About us', 'The mission and programmes of “Prichindel” Puppet Theatre Alba Iulia, founded in 1952.', 'en')

export default async function About() {
  const [hall, outside] = await Promise.all([getPhoto(1), getPhoto(6)])
  return (
    <>
      <PageHead title="About us">
        <p>A professional puppet theatre in Alba Iulia, founded in 1952.</p>
      </PageHead>
      <Section>
        <div className="prose">
          <p>
            The mission of “Prichindel” Puppet Theatre Alba Iulia is to provide theatre productions and events that educate
            through theatre and raise the level of cultural development of the county community. It is a public institution
            under the Alba County Council.
          </p>
          <p>
            The theatre has performed in Romania, in Arad, Bucharest, Brașov, Cluj-Napoca, Galați, Sibiu, Timișoara, Turda and
            Pitești, and abroad, in the Republic of Moldova, Bulgaria, Turkey and France.
          </p>
        </div>
        <Pic photo={hall} sizes="(min-width: 1180px) 1180px, 90vw" className="wide" alt="The theatre hall full of children and parents, and the Prichindel puppet holding balloons" />
      </Section>
      <Section title="Programmes" tint>
        <dl className="facts">
          <Fact title="The House of Stories">
            Performances at the theatre. Children discover the stage and learn how to behave as spectators.
          </Fact>
          <Fact title="New stories for children">New titles for the repertoire, with directors from Romania and abroad.</Fact>
          <Fact title="The Puppet Caravan">
            Performances and theatre lessons for preschools and schools across Alba County, also outdoors.
          </Fact>
          <Fact title="The Little Actor">Theatre workshops for children and teenagers.</Fact>
          <Fact title="Prichindel’s celebration">Children’s Day, National Day and holidays, celebrated with the audience.</Fact>
          <Fact title="“Stories” International Theatre Festival">
            Started in 2006 with the motto “play and learn”. It received the Special Prize of the UNITER Senate in 2018.
          </Fact>
        </dl>
        <Pic photo={outside} sizes="(min-width: 1180px) 1180px, 90vw" className="wide low" alt="Children on their parents’ shoulders at an outdoor performance" />
        <p className="more">
          <Ext href={`${OFFICIAL}en/about-us/`} lang="en">
            Full text and awards on the theatre’s website
          </Ext>
        </p>
      </Section>
    </>
  )
}
