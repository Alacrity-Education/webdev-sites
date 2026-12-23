import React from 'react'

/** Works without JavaScript: the search page reads ?q= from the address. */
export const SearchForm: React.FC = () => (
  <form action="/cautare" className="search" role="search">
    <label htmlFor="q">Căutați în catalog</label>
    <div>
      <input autoComplete="off" id="q" name="q" placeholder="HR2450 sau M12x60" type="search" />
      <button className="btn" type="submit">
        Caută
      </button>
    </div>
  </form>
)
