import React from 'react'

/** Works without JavaScript too: it opens the search page with the words in the address. */
export const SearchForm: React.FC = () => (
  <form action="/magazin/cautare" className="search" role="search">
    <label htmlFor="q">Căutați un produs după denumire sau cod</label>
    <div className="search-row">
      <input autoComplete="off" id="q" name="q" placeholder="de exemplu HB600 sau degresant" required type="search" />
      <button className="btn" type="submit">
        Căutați
      </button>
    </div>
  </form>
)
