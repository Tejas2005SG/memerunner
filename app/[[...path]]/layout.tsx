import type { ReactNode } from 'react'
import { resolvePage, type RouteProps } from '../routes'
import { Header, Footer } from '../navigation'

export default async function Layout({ children, params }: RouteProps & { children: ReactNode }) {
  const { lang, slug } = resolvePage(await params)
  return (
    <html lang={lang}>
      <head><link rel="stylesheet" href="/style.css" /></head>
      <body>
        <Header lang={lang} slug={slug} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
