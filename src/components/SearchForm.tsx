import React from 'react'

/** Works without scripts too: it opens the product list with the words in the address. */
export const SearchForm: React.FC = () => (
  <form action="/produse" className="search" role="search">
    <label htmlFor="q">Căutați după model, cod sau denumire</label>
    <div>
      <input autoComplete="off" id="q" name="q" placeholder="ex. MSL22" type="search" />
      <button className="btn" type="submit">
        Căutați
      </button>
    </div>
  </form>
)
