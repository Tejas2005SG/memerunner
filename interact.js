(()=>{
 const one=s=>document.querySelector(s)
 const menu=one('.menu'),nav=one('#nav')
 function toggle(open){
   nav.classList.toggle('open',open)
   menu.setAttribute('aria-expanded',String(open))
   menu.textContent=open?'×':'☰'
 }
 menu.onclick=()=>toggle(!nav.classList.contains('open'))
 nav.onclick=()=>toggle(false)
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
 })
 const form=one('#concern')
 if(form){
   const topic=one('#topic'), work=one('#work'), message=one('#message')
   const draft=one('#draft'),letter=one('#letter'),compose=one('#compose')
   const copy=one('#copy-draft'),status=one('#draft [role=status]')
   const clip=location.hash.match(/^#clip-([a-z0-9_]{1,60})$/)
   if(clip){
     one('#where').value=clip[1]
     one('.lang').href+=location.hash
   }
   const update=()=>{
     const rights=topic.selectedIndex===3
     one('#rights').hidden=!rights
     one('#accurate').required=work.required=rights
     work.disabled=one('#accurate').disabled=!rights
     for(const field of [work,message]){
       field.setCustomValidity(field.value&&!field.value.trim()?field.labels[0].textContent:'')
     }
     draft.hidden=true
     status.textContent=letter.value=''
   }
   form.oninput=update
   topic.onchange=update
   update()
   form.onsubmit=e=>{
     e.preventDefault()
     const subject=`Meme Runner — ${topic.value}`
     const lines=[subject]
     for(const field of [one('#where'),work,message,one('#sender')]){
       if(!field.disabled&&field.value.trim()) lines.push(field.labels[0].textContent+': '+field.value.trim())
     }
     if(!work.disabled)lines.push(one('.confirm').textContent.trim())
     letter.value=lines.join('\n\n')
     const mail=`mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(letter.value)}`
     compose.hidden=mail.length>1900
     compose.onclick=()=>{location.href=mail}
     draft.hidden=false
     letter.focus()
   }
   copy.onclick=async()=>{
     try{
       await navigator.clipboard.writeText(letter.value)
       status.textContent=copy.dataset.success
     }catch{
       letter.focus()
       letter.select()
       status.textContent=copy.dataset.manual
     }
   }
   form.hidden=false
 }
 const search=one('article > input[type=search]')
 if(search) search.oninput=()=>{
   const query=search.value.trim().toLowerCase()
   document.querySelectorAll('details').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(query))
   search.nextElementSibling.hidden=!!one('details:not([hidden])')
 }
 const stops=document.querySelectorAll('[data-stop]')
 stops.forEach((b,i)=>b.onclick=()=>{
   stops.forEach(s=>s.setAttribute('aria-pressed',String(s===b)))
   document.querySelectorAll('.ticket').forEach((ticket,j)=>ticket.hidden=i!==j)
 })
 const dialog=one('dialog')
 if(!dialog)return
 const slot=dialog.querySelector('div'), preview=one('.still video')
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog) dialog.close()}
 dialog.onclose=()=>slot.replaceChildren()
 document.querySelectorAll('[data-photo],[data-film]').forEach(button=>button.onclick=()=>{
   const film=button.hasAttribute('data-film')
   const media=document.createElement(film?'video':'img')
   if(film){
     media.controls=true
     media.playsInline=true
     media.poster='/cover.jpg'
     media.src='/trailer.mp4'
   }else{
     media.src=`/${button.dataset.photo}.jpg`
     media.alt=button.getAttribute('aria-label')||button.querySelector('img').alt
   }
   slot.replaceChildren(media)
   dialog.showModal()
   if(film)media.play().catch(()=>{})
 })
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData){
   const observer=new IntersectionObserver(entries=>{
     if(!entries[0].isIntersecting)return
     observer.disconnect()
     preview.muted=true
     preview.src='/preview.mp4'
     preview.loop=false
     preview.onended=()=>preview.hidden=true
     preview.play().catch(()=>preview.hidden=true)
   })
   observer.observe(preview)
 }
})()
