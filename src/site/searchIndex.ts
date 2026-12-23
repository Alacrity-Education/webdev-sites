import type { Entry } from './components/Search'
import { getGroups } from './content'
import { itemPath } from './routes'
import type { Lang, Node } from './types'

const words = (nodes: Node[]) =>
  nodes.map((n) => ('h' in n ? n.t : 'p' in n ? n.p : 'ul' in n ? n.ul.join(' ') : n.dl.map((d) => `${d.l} ${d.t}`).join(' '))).join(' ')

/** What the portfolio search reads. */
export const searchIndex = async (l: Lang): Promise<Entry[]> =>
  (await getGroups()).flatMap((g) =>
    g.items.map((i) => ({
      t: i.title[l],
      g: g.title[l],
      h: itemPath(g, i, l),
      b: [
        ...(i.nodes[l].length || i.lead[l] ? [{ t: i.title[l], id: 'continut', w: `${i.lead[l]} ${words(i.nodes[l])}` }] : []),
        ...i.blocks.map((b) => ({ t: b.title[l], id: b.nodes[l].length ? b.id[l] : 'oferta', w: words(b.nodes[l]) })),
      ],
    })),
  )
