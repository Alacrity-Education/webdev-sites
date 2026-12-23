import { prices } from '@content/services'

export const Prices = () => (
  <dl className="prices">
    {prices.map((p) => (
      <div key={p.label}><dt>{p.label}</dt><dd>{p.price}{p.of && <small>{p.of}</small>}</dd></div>
    ))}
  </dl>
)
