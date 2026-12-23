import React from 'react'
import { ModelSearch } from '@/components/ModelSearch'
import { joined } from '@/components/Md'

export const SearchBand: React.FC<{ title: string; hint: string }> = ({ title, hint }) => (
  <section className="search-band" id="cautare">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <ModelSearch hint={hint} />
    </div>
  </section>
)
