import { searchIndex } from '@/site/searchIndex'

export const dynamic = 'force-static'

export const GET = async () => Response.json(await searchIndex('ro'))
