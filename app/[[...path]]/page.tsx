import type { Metadata } from 'next'
import { config, docs, homeDescription } from '../../content.mjs'
import { localize } from '../i18n'
import { resolvePage, type RouteProps } from '../routes'
import Home from '../home'
import DocumentPage from '../document-page'

export const dynamicParams = false

export function generateStaticParams() {
  return ['', ...Object.keys(docs)].flatMap(slug => {
    const path = slug ? [slug] : []
    return [{path}, {path: ['hi', ...path]}]
  })
}

export async function generateMetadata({params}: RouteProps): Promise<Metadata> {
  const {lang, slug} = resolvePage(await params)
  const {index, t, url} = localize(lang)
  const doc = docs[slug]
  const title = `${doc ? doc[index] : t('The great Indian chase', 'भारत की मज़ेदार दौड़')} | Meme Runner`
  const description = doc ? doc[2][0][2 + index] : homeDescription[index]
  const origin = config.origin.replace(/\/$/, '')
  return {
    title, description, icons: {icon: '/icon.jpg'},
    alternates: origin ? {
      canonical: origin + url(slug),
      languages: {en: origin + localize('en').url(slug), hi: origin + localize('hi').url(slug)}
    } : undefined,
    openGraph: {
      title, description, siteName: 'Meme Runner', locale: t('en_IN', 'hi_IN'),
      ...(origin ? {url: origin + url(slug), images: [origin + '/hero.jpg']} : {})
    }
  }
}

export default async function Page({params}: RouteProps) {
  const {lang, slug} = resolvePage(await params)
  return slug ? <DocumentPage lang={lang} slug={slug} /> : <Home lang={lang} />
}
