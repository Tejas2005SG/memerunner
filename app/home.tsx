import {config,highlights,worlds} from '../content.mjs'
import type {LocaleProps} from './routes'
import {localize} from './i18n'
import {MediaViewer,Photo,Trailer,WorldPicker} from './media'

function Store({lang}:LocaleProps){
  if(config.store)return <a className="button" href={config.store}>PhonePe Appstore ↗</a>
  return <span className="button store">
    <svg width="26" height="25" viewBox="0 0 32 26" aria-hidden="true">
      <path d="M1 22a15 15 0 0 1 30 0Z"/><path d="M9 10 5 3M23 10l4-7" stroke="currentColor" strokeWidth="2"/>
      <g fill="#ffca26"><circle cx="9" cy="16" r="1.6"/><circle cx="23" cy="16" r="1.6"/></g>
    </svg>
    <span><small>{localize(lang).t('Coming soon on','जल्द आ रहा है')}</small>PhonePe Appstore</span>
  </span>
}

function Hero({lang}:LocaleProps){
  const {index,t}=localize(lang)
  return <>
    <section className="hero">
      <img className="art" fetchPriority="high" src="/hero.jpg" alt={t('Meme Runner in blue racing through a golden ring','सुनहरे घेरे से दौड़ता मीम रनर')}/>
      <div className="wrap"><div className="copy">
        <div className="tag">{t('An Indian endless runner','भारत की अंतहीन दौड़')}</div>
        <h1>{t('Bhaag bhai!','भाग भाई!')}<br/><em>{t('Havaldar','हवलदार')}<br/>{t('aa gaya!','आ गया!')}</em></h1>
        <p>{t('Dodge rickshaws, slide under gates and outrun the havaldar. One wrong swipe and the Hindi memes start flying.','रिक्शों से बचो, गेट के नीचे से निकलो और हवलदार से आगे रहो। एक गलत स्वाइप और शुरू हो जाएँगे हिंदी मीम!')}</p>
        <div className="actions"><Store lang={lang}/><Trailer lang={lang}/></div>
      </div></div>
    </section>
    <div className="strip">{highlights.map(row=><span key={row[0]}>{row[index]}</span>)}</div>
  </>
}

function Gameplay({lang}:LocaleProps){
  const {t,url}=localize(lang)
  const moves=[
    ['↔',t('Switch lanes','लेन बदलो'),t('Swipe sideways to dodge a rickshaw.','रिक्शे से बचने के लिए बाएँ या दाएँ स्वाइप करो।')],
    ['↑',t('Jump','कूदो'),t('Swipe up to clear low barricades.','छोटी बाधा पार करने के लिए ऊपर स्वाइप करो।')],
    ['↓',t('Slide','फिसलो'),t('Swipe down to slip under a gate.','गेट के नीचे से निकलने के लिए नीचे स्वाइप करो।')]
  ]
  return <section id="play" className="wrap split pad">
    <Trailer lang={lang} preview/>
    <div>
      <div className="tag">01 / {t('Gameplay','खेल')}</div>
      <h2>{t('Stay one swipe','एक स्वाइप')}<br/>{t('ahead.','आगे रहो।')}</h2>
      <p>{t('Chase a distance record in Endless, or take on a ticket with a finish line in India Journey.','Endless में दूरी का रिकॉर्ड तोड़ो या India Journey के टिकट का लक्ष्य पूरा करो।')}</p>
      {moves.map(([arrow,title,body])=><div className="move" key={arrow}>
        <strong>{arrow}</strong><div><b>{title}</b><br/>{body}</div>
      </div>)}
      <a className="more" href={url('how-to-play')}>{t('Power-ups, revives & scoring','पावर-अप, दूसरा मौका और स्कोर')} →</a>
    </div>
  </section>
}

function Journey({lang}:LocaleProps){
  const {index,t}=localize(lang)
  const tickets=worlds.map((world,i)=><div key={world[0]}>
    <small>INDIA JOURNEY &nbsp; / &nbsp; {String(i*10+1).padStart(2,'0')} — {i*10+10}</small>
    <h3>{world[index]}</h3><p>{world[index+2]}</p><hr/>
    <b>{t('World Passport','वर्ल्ड पासपोर्ट')} · {t('Find all five to unlock','पाँचों से पाओ')} {world[6]}</b>
    <div className="items">{world[index+4].split('|').map((name,j)=><figure key={name}>
      <img loading="lazy" alt="" src={`/Icon${String(i*5+j).padStart(2,'0')}.png`}/>
      <figcaption>{name}</figcaption>
    </figure>)}</div>
  </div>)
  return <section id="journey" className="ink pad"><div className="wrap">
    <div className="tag">02 / India Journey</div>
    <h2>{t('Five worlds. One chase.','पाँच दुनियाएँ। एक दौड़।')}</h2>
    <p>{t('Earn stars across 50 levels. Move from Bronze to Silver, Gold and Legend, or try a fresh weekly expedition.','50 स्तरों में सितारे कमाओ। Bronze से Silver, Gold और Legend तक जाओ या साप्ताहिक अभियान आज़माओ।')}</p>
    <WorldPicker titles={worlds.map(w=>w[index])} tickets={tickets}/>
  </div></section>
}

function Wardrobe({lang}:LocaleProps){
  const {t}=localize(lang)
  const runners=[
    ['Arjun','top-kurta',t('Kurta','कुर्ता')],['Meera','eyewear-aviator',t('Aviators','चश्मा')],
    ['Kabir','headwear-cap',t('Cap','टोपी')],['Tara','shoes-high',t('High tops','जूते')]
  ]
  return <section className="wrap pad">
    <div className="tag">03 / {t('Wardrobe','पोशाक')}</div>
    <h2>{t('Pick your runner.','अपना रनर चुनो।')}</h2>
    <p>{t('Use coins from your runs to unlock characters and mix tops, shoes, hats and shades.','दौड़ के सिक्कों से किरदार, कपड़े, जूते, टोपी और चश्मे खोलो।')}</p>
    <div className="runners">{runners.map(([name,item,alt])=><figure key={name}>
      <img src={`/runner-${name.toLowerCase()}.jpg`} loading="lazy" alt=""/>
      <figcaption>{name}</figcaption>
      <img className="wear" src={`/${item}.jpg`} loading="lazy" alt={alt}/>
    </figure>)}</div>
  </section>
}

export default function Home({lang}:LocaleProps){
  const {index,t}=localize(lang)
  return <MediaViewer lang={lang}>
    <Hero lang={lang}/>
    <Gameplay lang={lang}/>
    <Journey lang={lang}/>
    <Wardrobe lang={lang}/>
    <section className="punch"><div className="wrap">
      <div>
        <div className="tag">04 / {t('Hindi memes','हिंदी मीम')}</div>
        <h2>{t('Every run has a punchline.','हर दौड़ का अपना मज़ाक।')}</h2>
        <p>{t('Slip under a gate or crash into it? Listen for Hindi meme reactions in Endless mode. Adjust the voices separately from music in Settings.','गेट के नीचे से निकले या उससे टकराए? Endless मोड में हिंदी मीम सुनो। Settings में मीम की आवाज़ संगीत से अलग बदलो।')}</p>
      </div>
      <blockquote lang="hi">“{t('Aayein?! Plan kya tha?','आएँ?! प्लान क्या था?')}”</blockquote>
    </div></section>
    <section id="media" className="ink pad"><div className="wrap">
      <div className="tag">05 / {t('Media','मीडिया')}</div>
      <h2>{t('From the game.','खेल की झलक।')}</h2>
      <div className="gallery">{worlds.map((world,i)=><Photo key={world[0]} index={i} title={world[index]}/>)}</div>
      <div className="actions"><Trailer lang={lang}/><a href="/hero.jpg" download>{t('Game icon','गेम आइकन')} ↓</a></div>
    </div></section>
  </MediaViewer>
}
