import { notFound } from 'next/navigation'
import { docs } from '../content.mjs'

export type Lang = 'en' | 'hi'
export type LocaleProps = { lang: Lang }
export type SitePage = LocaleProps & { slug: string }
export type RouteProps = { params: Promise<{ path?: string[] }> }

export function resolvePage({path = []}: {path?: string[]}): SitePage {
  const lang = path[0] === 'hi' ? 'hi' : 'en'
  const slug = path.slice(lang === 'hi' ? 1 : 0).join('/')
  if (slug && !Object.hasOwn(docs, slug)) notFound()
  return {lang, slug}
}
