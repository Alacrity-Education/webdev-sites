import { Ext, PageHead, Todo } from '@/site/components/ui'
import { reports } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/rapoarte',
  'Rapoarte de activitate',
  'Rapoartele de activitate ale Fundației „Speranța” din Târgu Neamț, din 2014 până în 2025, și cifrele anului 2022.',
)

export default async function Page() {
  const items = await reports()
  return (
    <>
      <PageHead lead="Ce am făcut, cu ce bani și cu ce rezultate." title="Rapoarte de activitate" />
      <section className="wrap band split top">
        <div>
          <h2>Documente</h2>
          <ul className="files">
            {items.map((r) => (
              <li key={r.slug}>
                <Ext href={r.href}>{r.title}</Ext>
                <span>
                  {r.note && `${r.note}. `}PDF, {r.size}
                </span>
              </li>
            ))}
          </ul>
          <p className="more-gap">
            <Todo>rapoartele fundației pentru 2023, 2024 și 2025</Todo>
          </p>
        </div>
        <div className="prose">
          <h2>Anul 2022 în cifre</h2>
          <table>
            <caption className="vh">Venituri și cheltuieli în 2022, în lei</caption>
            <thead>
              <tr>
                <th scope="col">Lei</th>
                <th scope="col">Venituri</th>
                <th scope="col">Cheltuieli</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Fundația și centrul de zi</th>
                <td>195.974</td>
                <td>188.209</td>
              </tr>
              <tr>
                <th scope="row">Secția Impact Plus</th>
                <td>477.360</td>
                <td>434.445</td>
              </tr>
            </tbody>
          </table>
          <p>Donațiile și sponsorizările au însemnat 61.075 lei, adică 31% din veniturile fundației și ale centrului de zi. Impact Plus a contribuit cu încă 69.240 lei la serviciile sociale.</p>
          <p>Date din raportul de activitate 2019–2022.</p>
        </div>
      </section>
    </>
  )
}
