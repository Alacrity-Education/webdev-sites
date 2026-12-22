'use client'

import React from 'react'

import { CATALOG_SEARCH } from '@/utilities/siteMetadata'

/** Sends the words to the library's own catalogue: same address and field name as its
 *  search page. Opened as a plain link, because browsers put a warning page in front of
 *  forms that go from https to http. Without JavaScript the form still works. */
export function CatalogSearch({ id = 'cautare' }: { id?: string }) {
  return (
    <form
      action={CATALOG_SEARCH}
      className="search"
      method="get"
      onSubmit={(e) => {
        e.preventDefault()
        const q = String(new FormData(e.currentTarget).get('q') ?? '').trim()
        if (q) window.location.assign(`${CATALOG_SEARCH}?q=${encodeURIComponent(q)}`)
      }}
      role="search"
    >
      <label htmlFor={id}>Căutați în catalogul online</label>
      <div>
        <input autoComplete="off" id={id} name="q" placeholder="Titlu sau autor" required type="search" />
        <button className="btn" type="submit">
          Caută
        </button>
      </div>
    </form>
  )
}
