'use client'

import React, { useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/types'
import { counted } from '@/utilities/offerList'

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

export const SearchBox: React.FC<{ products: (Product & { where: string })[]; children: React.ReactNode }> = ({ products, children }) => {
  const [text, setText] = useState('')
  const words = plain(text).split(/\s+/).filter(Boolean)
  const active = words.join('').length > 1
  const found = active
    ? products.filter((p) => {
        const all = plain(`${p.name} ${p.options ?? ''} ${p.where}`)
        return words.every((w) => all.includes(w))
      })
    : []
  return (
    <>
      <div className="search" role="search">
        <label htmlFor="cauta">Căutați un produs</label>
        <input autoComplete="off" id="cauta" onChange={(e) => setText(e.target.value)} placeholder="de exemplu: ciment, PEHD, Ceresit" type="search" value={text} />
      </div>
      <p aria-live="polite" className={active ? 'found' : 'sr'}>
        {active && (found.length ? `Am găsit ${counted(found.length)}.` : `Nu am găsit „${text.trim()}” în listă. Sunați-ne sau scrieți produsul în cererea de ofertă.`)}
      </p>
      {active ? (
        <ul className="products">
          {found.map((p) => (
            <ProductCard key={`${p.name}${p.options}`} product={{ name: p.name, options: p.options, image: p.image }} />
          ))}
        </ul>
      ) : (
        children
      )}
    </>
  )
}
