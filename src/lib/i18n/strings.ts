import type { Locale } from './locales.ts'
import { en, type Strings } from './strings/en.ts'
import { ja } from './strings/ja.ts'
import { zhHans } from './strings/zh-hans.ts'
import { zhHant } from './strings/zh-hant.ts'

const table = new Map<Locale, Strings>([
  ['en', en],
  ['ja', ja],
  ['zh-hans', zhHans],
  ['zh-hant', zhHant],
])

export function strings(locale: Locale): Strings {
  return table.get(locale) ?? en
}
