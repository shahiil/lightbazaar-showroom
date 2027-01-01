
const root=document.documentElement
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const chooser=document.createElement('dialog')
chooser.className='chooser'
chooser.setAttribute('aria-labelledby','choiceTitle')
document.body.append(chooser)
chooser.addEventListener('click',e=>{
 const r=chooser.getBoundingClientRect()
 if(e.target===chooser&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))chooser.close()
})
function themeControl(){
 const dark=root.dataset.theme==='dark'
 const symbol=dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>'
 return btn(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${symbol}</svg>`,'switchTheme()','theme','Use '+(dark?'light':'dark')+' theme')
}
function switchTheme(){
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 localStorage.setItem('lb-theme',root.dataset.theme)
 document.querySelector('meta[name="theme-color"]').content=root.dataset.theme==='dark'?'#171614':'#fffaf4'
 document.querySelector('.theme').outerHTML=themeControl()
 const b=document.querySelector('.theme')
 b.focus({preventScroll:true})
 if(!reduced.matches)b.animate([{transform:'rotate(-65deg) scale(.75)'},{transform:'none'}],{duration:340})
}
function styleChoices(){
 document.querySelectorAll('select:not([hidden])').forEach(s=>{
  const title=s.getAttribute('aria-label')||s.parentElement.firstChild.textContent.trim()
  s.hidden=true
  const trigger=document.createElement('button')
  trigger.type='button'
  trigger.className='choose'
  trigger.setAttribute('aria-haspopup','dialog')
  s.after(trigger)
  function sync(){
   let value=s.options[s.selectedIndex].text
   trigger.setAttribute('aria-label',title+', '+value)
   trigger.innerHTML=`<span>${esc(value)}</span>${icon('chevron-down')}`
   trigger.classList.toggle('picked',s.selectedIndex>0)
  }
  sync()
  trigger.onclick=e=>{
   e.preventDefault()
   chooser.innerHTML=`<div class="row between"><h3 id="choiceTitle">${esc(title)}</h3>${btn(icon('x'),'chooser.close()','circle','Close options')}</div>`+
   Array.from(s.options,(o,i)=>`<button type="button" class="choice" aria-pressed="${o.selected}" data-index="${i}">${esc(o.text)}${o.selected?icon('check'):''}</button>`).join('')
   chooser.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{
    chooser.close()
    s.selectedIndex=Number(b.dataset.index)
    sync()
    s.dispatchEvent(new Event('change',{bubbles:true}))
    lucide.createIcons()
    if(!trigger.isConnected)Array.from(document.querySelectorAll('.choose')).find(t=>t.ariaLabel?.startsWith(title+','))?.focus({preventScroll:true})
   })
   lucide.createIcons()
   chooser.showModal()
   chooser.querySelector('[aria-pressed=true]').focus()
  }
 })
}
function animateAddition(i,q,source){
 const start=source?.getBoundingClientRect()
 if(source)modal.close()
 bag()[i]=(bag()[i]||0)+q
 if(!bag()[i])delete bag()[i]
 save()
 if(!source){cart();header();paint();return}
 header();paint()
 const target=document.querySelector('.cart')
 const end=target.getBoundingClientRect()
 const x=end.top>=0?end.left+end.width/2:innerWidth-40
 const y=end.top>=0?end.top+end.height/2:34
 function openCart(){
  cart()
  const first=modal.querySelector('.item')
  if(first)first.insertAdjacentHTML('beforebegin',`<div class="added" role="status">${icon('circle-check')}Added ${q} × ${products[i][0]}</div>`)
  lucide.createIcons()
 }
 if(reduced.matches){openCart();return}
 const fly=source.cloneNode()
 fly.className='pic flying'
 document.body.append(fly)
 const a=start.left+start.width/2-31,b=start.top+start.height/2-31
 const flight=fly.animate([{transform:`translate(${a}px,${b}px) scale(1.25)`},{transform:`translate(${(a+x)/2}px,${Math.min(b,y)-35}px) scale(.92)`,offset:.57},{transform:`translate(${x-31}px,${y-31}px) scale(.23)`,opacity:.35}],{duration:420,easing:'ease-in-out'})
 const initialPage=page,initialRole=role
 flight.onfinish=()=>{
  fly.remove()
  if(target.isConnected&&initialPage===page&&initialRole===role&&!modal.open&&!chooser.open){
   target.animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:250})
   openCart()
  }
 }
}
function celebration(title,subtitle){
 main.insertAdjacentHTML('afterbegin',`<div class="success" role="status"><svg viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="26" cy="26" r="22"/><path d="m15 26 8 8 15-16"/></svg><div><h3>${esc(title)}</h3><small>${esc(subtitle)}</small></div></div>`)
}

chooser.onclose=()=>{if(!chooser.open)chooser.replaceChildren()}
