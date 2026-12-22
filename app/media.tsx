'use client'

import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from 'react'
import {localize} from './i18n'
import type {LocaleProps} from './routes'

type Media = 'film' | {index: number; title: string}
const Viewer=createContext<(media: Media)=>void>(()=>{})

export function MediaViewer({lang,children}: LocaleProps & {children:ReactNode}){
  const {t}=localize(lang)
  const dialog=useRef<HTMLDialogElement>(null)
  const [media,setMedia]=useState<Media|null>(null)
  useEffect(()=>{
    if(media && !dialog.current?.open)dialog.current?.showModal()
  },[media])
  return <Viewer.Provider value={setMedia}>
    {children}
    <dialog ref={dialog} aria-label={t('Game media','खेल का मीडिया')}
      onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}
      onClose={()=>setMedia(null)}>
      <button className="close" aria-label={t('Close','बंद करें')} onClick={()=>dialog.current?.close()}>×</button>
      <div>{media==='film'
        ? <video controls playsInline autoPlay poster="/cover.jpg" src="/trailer.mp4"/>
        : media && <img src={`/${media.index}.jpg`} alt={media.title}/>}</div>
    </dialog>
  </Viewer.Provider>
}

export function Trailer({lang,preview=false}: LocaleProps & {preview?:boolean}){
  const open=useContext(Viewer)
  const video=useRef<HTMLVideoElement>(null)
  const label=localize(lang).t('Watch trailer','ट्रेलर देखें')
  useEffect(()=>{
    const element=video.current
    const network=navigator as Navigator & {connection?:{saveData?:boolean}}
    if(!element || network.connection?.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      element.muted=true
      element.src='/preview.mp4'
      element.play().catch(()=>{element.hidden=true})
    })
    observer.observe(element)
    return ()=>observer.disconnect()
  },[])
  return preview
    ? <button className="still" data-film="" aria-label={label} onClick={()=>open('film')}>
        <img loading="lazy" src="/cover.jpg" alt=""/>
        <video ref={video} muted playsInline preload="none" aria-hidden="true" onEnded={e=>{e.currentTarget.hidden=true}}/>
        <span>▶ &nbsp; 01:04</span>
      </button>
    : <button className="button watch" data-film="" onClick={()=>open('film')}><i/>{label}</button>
}

export function Photo({index,title}: {index:number;title:string}){
  const open=useContext(Viewer)
  return <button data-photo={index} aria-label={title} onClick={()=>open({index,title})}>
    <img loading="lazy" src={`/sm${index}.jpg`} alt={title}/>
  </button>
}

export function WorldPicker({titles,tickets}: {titles:string[];tickets:ReactNode[]}){
  const [selected,select]=useState(0)
  return <>
    <div className="stops">{titles.map((title,i)=>
      <button key={title} data-stop={i} aria-pressed={selected===i} onClick={()=>select(i)}>
        0{i+1} &nbsp; {title}
      </button>
    )}</div>
    {tickets.map((ticket,i)=><div key={titles[i]} className="ticket" hidden={selected!==i}>
      <Photo index={i} title={titles[i]}/>{ticket}
    </div>)}
  </>
}
