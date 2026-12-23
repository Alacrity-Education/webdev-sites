import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GroupPage } from '@/components/GroupPage'
import { MachinePage } from '@/components/MachinePage'
import { getGroups, getMachines } from '@/data/site'
import { metadataFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

const find = async ({ params }: Args) => {
  const { slug } = await params
  const [groups, machines] = await Promise.all([getGroups(), getMachines()])
  const machine = machines.find((m) => m.slug === slug)
  return { slug, machine, group: groups.find((g) => (machine ? g.slug === machine.group : g.slug === slug && !g.href)) }
}

export const generateStaticParams = async () => [
  ...(await getGroups()).filter((g) => !g.href).map(({ slug }) => ({ slug })),
  ...(await getMachines()).map(({ slug }) => ({ slug })),
]

export default async function Page(args: Args) {
  const { machine, group } = await find(args)
  if (!group) notFound()
  return machine ? <MachinePage group={group} machine={machine} /> : <GroupPage group={group} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { slug, machine, group } = await find(args)
  return machine
    ? metadataFor(`/espresoare/${slug}`, `Espresor ${machine.name} | Coffee Expert`, `${machine.short} Caracteristici și comandă: 0756 566 656.`)
    : metadataFor(`/espresoare/${slug}`, `${group!.title} | Coffee Expert`, group!.description)
}
