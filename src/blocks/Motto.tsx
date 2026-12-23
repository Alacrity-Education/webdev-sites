import React from 'react'

/** The company's motto: seven words whose initials spell its name. */
export const Motto: React.FC<{ title: string; words: string[] }> = ({ title, words }) => (
  <section className="motto">
    <div className="wrap">
      <h2>{title}</h2>
      <ul>
        {words.map((w) => (
          <li key={w}>
            <span aria-hidden="true">{w[0]}</span>
            {w}
          </li>
        ))}
      </ul>
    </div>
  </section>
)
