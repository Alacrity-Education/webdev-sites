import type { Lang } from '@/lib/i18n'
import { en } from './en'
import { hu } from './hu'
import { ro, type Text } from './ro'

export const T: Record<Lang, Text> = { ro, hu, en }
