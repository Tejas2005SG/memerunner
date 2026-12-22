'use client'

import {useEffect, useRef, useState, type FormEvent} from 'react'
import {localize} from './i18n'
import type {LocaleProps} from './routes'

export default function ConcernForm({lang,email}: LocaleProps & {email: string}) {
  const {t}=localize(lang)
  const [ready,setReady]=useState(false)
  const [topic,setTopic]=useState('content')
  const [draft,setDraft]=useState('')
  const [status,setStatus]=useState('')
  const letter=useRef<HTMLTextAreaElement>(null)
  const where=useRef<HTMLInputElement>(null)
  const rights=topic==='rights'
  const topics: Record<string,string>={
    content:t('Content or portrayal','सामग्री या चित्रण'),
    privacy:t('Voice, likeness or privacy','आवाज़, पहचान या निजता'),
    credit:t('Missing or incorrect credit','श्रेय छूटा है या गलत है'),
    rights:t('Copyright or trademark','कॉपीराइट या ट्रेडमार्क'),
    other:t('Other concern','अन्य चिंता')
  }
  const fields={
    where:t('Sound, scene or page (optional)','आवाज़, दृश्य या पेज (वैकल्पिक)'),
    work:t('Original work and your role','मूल रचना और आपकी भूमिका'),
    message:t('What happened and what would help?','क्या हुआ और आप क्या बदलाव चाहते हैं?'),
    sender:t('Name or organisation (optional)','नाम या संस्था (वैकल्पिक)')
  }
  const confirmation=t('I’m making this request in good faith and the details are accurate to the best of my knowledge.','मैं यह अनुरोध सद्भावना से कर रहा/रही हूँ और मेरी जानकारी के अनुसार विवरण सही हैं।')
  const subject=`Meme Runner — ${topics[topic]}`
  const mail=`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`

  useEffect(()=>{
    const clip=window.location.hash.match(/^#clip-([a-z0-9_]{1,60})$/)
    if(clip && where.current) where.current.value=clip[1]
    setReady(true)
  },[])
  useEffect(()=>{if(draft)letter.current?.focus()},[draft])

  function resetDraft(){
    setDraft('')
    setStatus('')
  }
  function prepare(e: FormEvent<HTMLFormElement>){
    e.preventDefault()
    const form=e.currentTarget
    const lines=[subject]
    for(const [key,label] of Object.entries(fields)){
      const field=form.elements.namedItem(key)
      if(!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement))continue
      const value=field.value.trim()
      if(field.required && !value){
        field.setCustomValidity(label)
        field.reportValidity()
        return
      }
      if(value) lines.push(`${label}: ${value}`)
    }
    if(rights)lines.push(confirmation)
    setDraft(lines.join('\n\n'))
  }
  async function copy(){
    try{
      await navigator.clipboard.writeText(draft)
      setStatus(t('Copied','कॉपी हो गया'))
    }catch{
      letter.current?.select()
      setStatus(t('Select the draft and copy it manually','मसौदा चुनकर खुद कॉपी करें'))
    }
  }
  return <form id="concern" hidden={!ready} autoComplete="off" onSubmit={prepare} onInput={e=>{
    if(e.target instanceof HTMLTextAreaElement)e.target.setCustomValidity('')
    resetDraft()
  }}>
    <h2>{t('Prepare an email','ईमेल तैयार करें')}</h2>
    <p>{t('This page prepares a draft on your device. We receive it only when you send it from your email app.','यह पेज आपके डिवाइस पर मसौदा बनाता है। हमें संदेश तभी मिलेगा जब आप अपने ईमेल ऐप से भेजेंगे।')}</p>
    <label htmlFor="topic">{t('What is your concern?','आपकी चिंता किस बारे में है?')}</label>
    <select id="topic" value={topic} onChange={e=>{setTopic(e.target.value);resetDraft()}}>
      {Object.entries(topics).map(([key,label])=><option key={key} value={key}>{label}</option>)}
    </select>
    <label htmlFor="where">{fields.where}</label>
    <input ref={where} id="where" maxLength={140}/>
    {rights && <div id="rights">
      <label htmlFor="work">{fields.work}</label>
      <small>{t('Include a public source link if available.','उपलब्ध हो तो सार्वजनिक लिंक जोड़ें।')}</small>
      <textarea id="work" required rows={3} maxLength={350}/>
      <label className="confirm"><input id="accurate" type="checkbox" required/>{confirmation}</label>
    </div>}
    <label htmlFor="message">{fields.message}</label>
    <textarea id="message" required rows={4} maxLength={1000} placeholder={t('For example, a correction, removal or review','जैसे सुधार, हटाना या समीक्षा')}/>
    <label htmlFor="sender">{fields.sender}</label>
    <input id="sender" maxLength={90}/>
    <button className="button" type="submit">{t('Review draft','मसौदा देखें')}</button>
    <div id="draft" hidden={!draft}>
      <label htmlFor="letter">{t('Your draft · not sent','आपका मसौदा · अभी नहीं भेजा गया')}</label>
      <textarea id="letter" ref={letter} value={draft} readOnly rows={7}/>
      <button id="compose" type="button" hidden={mail.length>1900} className="button" onClick={()=>{window.location.href=mail}}>{t('Open email app','ईमेल ऐप खोलें')}</button>
      <button id="copy-draft" type="button" onClick={copy}>{t('Copy draft','मसौदा कॉपी करें')}</button>
      <span role="status">{status}</span>
      <p>{t('If your mail app doesn’t open or the message is incomplete, copy the draft and send it to','अगर ऐप न खुले या संदेश अधूरा हो, तो मसौदा कॉपी करके इस पते पर भेजें:')} <a href={`mailto:${email}`}>{email}</a>.</p>
    </div>
  </form>
}
