import { VEHICLES } from '@content/company'

export const Vehicles = () => (
  <ul className="fleet">
    {VEHICLES.map((v) => (
      <li key={v.name}>
        <h3>{v.name}</h3>
        <p className="seats"><strong>{v.seats}</strong> locuri</p>
        <p>{v.facts}</p>
        {v.note && <p className="small">{v.note}</p>}
      </li>
    ))}
  </ul>
)
