import React from 'react'
import { ProductSearch } from '@/components/ProductSearch'
import { SearchForm } from '@/components/SearchForm'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** The product search; `form` shows only the field, which leads to the search page. */
export async function Search({ form }: { form?: boolean }) {
  if (form)
    return (
      <div className="wrap search-block">
        <SearchForm />
      </div>
    )
  const c = await getGlobal<Contact>('contact')
  return <ProductSearch phone={c.phone} phoneHref={c.phoneHref} />
}
