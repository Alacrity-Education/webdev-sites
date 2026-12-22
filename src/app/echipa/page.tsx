import { PageHead } from '@/components/Parts'
import { getTeam } from '@/site/data'
import { page } from '@/site/meta'

export const metadata = page('Echipa', 'Oamenii Teatrului Luceafărul Iași: conducerea, actorii și echipa tehnică.')

const MANAGER = {
  name: 'Oltița Cîntec',
  role: 'manager, teatrolog',
  photo: 'https://luceafarul-theatre.ro/wp-content/uploads/2025/06/teatrul_luceafarul_iasi_echipa_oltita_cintec_teatrolog_manager.jpg',
}

export default async function Page() {
  const team = await getTeam()
  const actors = team.filter((p) => /^act(or|riță)$/.test(p.role))
  const lead = [MANAGER, ...team.filter((p) => /artistic|scenograf/.test(p.role))]
  const groups: [string, typeof team][] = [
    ['Conducerea și creația', lead],
    ['Actorii', actors],
    ['Echipa tehnică', team.filter((p) => !actors.includes(p) && !lead.includes(p))],
  ]
  return (
    <>
      <PageHead title="Echipa" />
      {groups.map(([title, people]) => (
        <section key={title} className="wrap section people-section">
          <h2>{title}</h2>
          <ul className="people">
            {people.map((p) => (
              <li key={p.name}>
                <img src={p.photo} width={690} height={433} alt="" loading="lazy" decoding="async" />
                <strong>{p.name}</strong>
                <span>{p.role}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
