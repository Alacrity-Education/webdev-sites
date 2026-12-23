import React from 'react'
import { OrderList } from '@/components/OrderList'
import { getCategories, getCompany, getProducts } from '@/data/site'
import { type Head, Section } from './Section'

export async function Order(head: Head) {
  const [products, categories, { email }] = await Promise.all([getProducts(), getCategories(), getCompany()])
  return (
    <Section {...head}>
      <OrderList
        email={email}
        groups={categories.map((c) => ({
          name: c.name,
          items: products.filter((p) => p.category === c.id).map(({ id, name, price }) => ({ id, name, price })),
        }))}
      />
    </Section>
  )
}
