import type { Block } from '@content/services'

export const Blocks = ({ blocks }: { blocks: Block[] }) => (
  <>
    {blocks.map((b) => (
      <section key={b.h} id={b.id} className="block">
        <h2>{b.h}</h2>
        {b.p?.map((t) => <p key={t}>{t}</p>)}
        {b.ul && <ul>{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
        {b.dl && <dl className={b.dl.length > 6 ? 'facts classes' : 'facts'}>{b.dl.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {b.after && <p>{b.after}</p>}
      </section>
    ))}
  </>
)
