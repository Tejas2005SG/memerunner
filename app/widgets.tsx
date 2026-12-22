'use client'

import {useEffect, useState, type ReactNode} from 'react'

export function MobileMenu({children, language, label}: {children: ReactNode; language: ReactNode; label: string}) {
  const [open, setOpen] = useState(false)
  useEffect(()=>{
    if (!open) return
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        document.querySelector<HTMLButtonElement>('.menu')?.focus()
      }
    }
    document.addEventListener('keydown', close)
    return ()=>document.removeEventListener('keydown', close)
  }, [open])
  return <>
    <nav id="nav" className={open?'open':''} onClick={()=>setOpen(false)}>{children}</nav>
    {language}
    <button className="menu" aria-controls="nav" aria-expanded={open}
      aria-label={label} onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button>
  </>
}

export function FAQ({items, label, empty}: {items: string[][]; label: string; empty: string}) {
  const [query,setQuery] = useState('')
  const matches = items.filter(row => row.join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <input type="search" aria-label={label} placeholder={label} value={query} onChange={e=>setQuery(e.target.value)}/>
    {!matches.length && <p role="status">{empty}</p>}
    {matches.map(([question,answer])=>
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    )}
  </>
}
