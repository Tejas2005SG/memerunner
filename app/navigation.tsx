import { config, docs } from '../content.mjs'
import { localize } from './i18n'
import type { LocaleProps, SitePage } from './routes'
import { MobileMenu } from './widgets'

export function Contact() {
  return <a href={`mailto:${config.email}`}>{config.email}</a>
}

function Logo({lang}: LocaleProps) {
  return <a className="logo" href={localize(lang).url()} aria-label="Meme Runner">MEME<span>RUNNER</span></a>
}

function Links({lang}: LocaleProps) {
  const {index, t, url} = localize(lang)
  return <>
    <a href={`${url()}#play`}>{t('Gameplay','खेल')}</a>
    <a href={`${url()}#journey`}>{t('India Journey','भारत यात्रा')}</a>
    <a href={`${url()}#media`}>{t('Media','मीडिया')}</a>
    <a href={url('how-to-play')}>{docs['how-to-play'][index]}</a>
    <a href={url('support')}>{t('Support','मदद')}</a>
  </>
}

export function Header({lang, slug}: SitePage) {
  const {t} = localize(lang)
  const alternate = lang === 'hi' ? 'en' : 'hi'
  return <>
    <a className="skip" href="#main">{t('Skip navigation','आगे जाएँ')}</a>
    <header><div className="wrap bar">
      <Logo lang={lang}/>
      <MobileMenu label={t('Menu','मेन्यू')} language={
        <a className="lang" href={localize(alternate).url(slug)} lang={alternate}>{t('हिन्दी','English')}</a>
      }><Links lang={lang}/></MobileMenu>
    </div></header>
  </>
}

export function Footer({lang}: LocaleProps) {
  const {index, url} = localize(lang)
  return <footer><div className="wrap">
    <div className="foot">
      <Logo lang={lang}/>
      <div><Links lang={lang}/></div>
      <div>{Object.keys(docs).filter(key=>!['support','how-to-play'].includes(key)).map(key=>
        <a key={key} href={url(key)}>{docs[key][index]}</a>
      )}</div>
    </div>
    <div className="fine">© 2026 Meme Runner · Android <span><Contact/></span></div>
  </div></footer>
}
