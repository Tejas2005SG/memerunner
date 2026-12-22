import type { Lang } from './routes'

export function localize(lang: Lang) {
  const index = lang === 'hi' ? 1 : 0
  const t = (english: string, hindi: string) => index ? hindi : english
  const url = (slug = '') => t('/', '/hi/') + (slug ? `${slug}/` : '')
  return { index, t, url }
}
