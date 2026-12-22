import React from 'react'
import { getProgram, getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { near } from '@/site/near'
import { ShowPage } from '@/site/ShowPage'
import { ageRo, minutesRo } from '@/site/text'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getShows()).map(({ slug }) => ({ slug }))

const find = async (props: Props) => {
  const { slug } = await props.params
  const shows = await getShows()
  return { shows, show: shows.find((s) => s.slug === slug)! }
}

export const generateMetadata = async (props: Props) => {
  const { show } = await find(props)
  return pageMeta(
    `/spectacole/${show.slug}`,
    show.title,
    `„${show.title}” la Teatrul de Păpuși „Prichindel” Alba Iulia: ${ageRo(show)}, ${minutesRo(show.minutes)}. Poveste, distribuție, date și bilete.`,
  )
}

export default async function Page(props: Props) {
  const { show, shows } = await find(props)
  const program = await getProgram()
  return <ShowPage show={show} near={near(show, shows)} events={program.events} checked={program.checked} />
}
