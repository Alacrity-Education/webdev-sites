type S = { nume: string; latin: string; text: string; stare: string; foto?: string; local?: string; w: number; h: number }

export function Specii({ lista }: { lista: S[] }) {
  return (
    <ul className="grila">
      {lista.map((s) => (
        <li key={s.latin} className="card">
          <img src={s.local ? `/images/${s.local}` : `https://pnportiledefier.ro/${s.foto}`} alt={`${s.nume} (${s.latin})`} width={s.w} height={s.h} loading="lazy" />
          <div className="card-text">
            <h3>{s.nume}</h3>
            <em lang="la">{s.latin}</em>
            <p>{s.text}</p>
            {s.stare && <p className="mic">{s.stare}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
