import {Fragment} from 'react'
import {audioSites, config, docs} from '../content.mjs'
import type {LocaleProps, SitePage} from './routes'
import {localize} from './i18n'
import {Contact} from './navigation'
import {FAQ} from './widgets'
import ConcernForm from './concern-form'

function Credits({lang}: LocaleProps) {
  const {t,url} = localize(lang)
  return <>
    <h2>{t('Fonts & icons','फ़ॉन्ट और आइकन')}</h2>
    <p><a href="/OFL-Poppins.txt">Poppins · OFL</a> / <a href="/OFL-Rajdhani.txt">Rajdhani · OFL</a> · Inter · Liberation Sans · Phosphor Icons</p>
    <h2>{t('3D model source','3D मॉडल का स्रोत')}</h2>
    <a href="https://sketchfab.com/">Sketchfab</a>
    <section id="meme-audio">
      <h2>{t('Selected audio sources','चुनिंदा ऑडियो स्रोत')}</h2>
      <ul className="source-sites">{audioSites.map(([name,domain])=>
        <li key={domain}><a href={`https://${domain}/`}>{name}</a></li>
      )}</ul>
    </section>
    <a href={url('copyright')}>{t('Request a correction or removal','सुधार या हटाने का अनुरोध करें')} →</a>
  </>
}

function Concerns({lang}: LocaleProps) {
  const {t,url} = localize(lang)
  return <section className="concerns">
    <p>{t('Email','ईमेल करें:')} <Contact/>. {t('Tell us where you noticed the content and what you’d like changed. For a rights claim, identify the original work and your connection to it.','बताएँ कि आपने सामग्री कहाँ देखी या सुनी और आप क्या बदलाव चाहते हैं। अधिकार के दावे के लिए मूल रचना और उससे अपना संबंध बताएँ।')}</p>
    <p>{t('Please leave out ID documents, personal details about children and full recordings.','कृपया पहचान पत्र, बच्चों की निजी जानकारी या पूरी रिकॉर्डिंग न भेजें।')}{' '}
      <a href={url('privacy-policy')}>{t('How we handle email','हम ईमेल का उपयोग कैसे करते हैं')}</a></p>
    <ConcernForm lang={lang} email={config.email}/>
    <a href={`${url('credits')}#meme-audio`}>{t('View audio sources','ऑडियो के स्रोत देखें')}</a>
  </section>
}

export default function DocumentPage({lang,slug}: SitePage) {
  const {t,index,url} = localize(lang)
  const doc = docs[slug]
  const legal = !['support','how-to-play','credits'].includes(slug)
  const updated = new Intl.DateTimeFormat(t('en-IN','hi-IN'),{dateStyle:'long',timeZone:'UTC'}).format(new Date(config.updated))
  const related = ['data-deletion','privacy-policy','website-privacy','parents','support'].filter(key=>key!==slug)
  const rows = doc[2].map(row=>[row[index],row[index+2]])
  return <article className="wrap">
    <a href={url()}>← Meme Runner</a>
    <h1>{doc[index]}</h1>
    {legal && <p className="by">{t('Last updated','अंतिम अपडेट')}: <time dateTime={config.updated}>{updated}</time></p>}
    {slug==='support' ? <>
      <a href={url('copyright')}>{t('Report content or request removal','सामग्री की शिकायत करें या हटाने का अनुरोध करें')} →</a>
      <FAQ items={rows} label={t('Search questions, e.g. coins','सवाल खोजें, जैसे सिक्के')} empty={t('No matches. Try another word.','कोई नतीजा नहीं। दूसरा शब्द आज़माएँ।')}/>
    </> : rows.map(([title,body],i)=><Fragment key={title}>
      <h2>{title}</h2><p>{body}</p>
      {slug==='copyright' && i===0 && <Concerns lang={lang}/>}
    </Fragment>)}
    {slug==='credits' && <Credits lang={lang}/>}
    <aside><b>{t('Contact','संपर्क')}</b> · <Contact/><br/>
      {related.map((key,i)=><Fragment key={key}>{i>0 && ' · '}<a href={url(key)}>{docs[key][index]}</a></Fragment>)}
    </aside>
  </article>
}
