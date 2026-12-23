import React from 'react'

/** Home page: a plain form that opens /modele with the text already searched. */
export const Search: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <section className="band tone-pale">
    <div className="wrap search">
      <div className="prose">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <form action="/modele" role="search">
        <label htmlFor="cauta-acasa">Cod, nume sau culoare</label>
        <span>
          <input autoComplete="off" id="cauta-acasa" name="q" placeholder="de exemplu G 154" type="search" />
          <button className="btn" type="submit">
            Caută
          </button>
        </span>
      </form>
    </div>
  </section>
)
