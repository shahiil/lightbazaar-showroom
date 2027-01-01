
const cats=['Home Décor','Functional LED','Smart Lighting','Outdoor','Commercial','Festive Lights']
const products=[
['Aurelia Globe Chandelier',12990,0,'Brushed brass · 9 opal shades','2700 K · 3600 lm'],
['Everyday LED Bulbs',349,1,'9 W · Pack of 2','4000 K · 900 lm each'],
['Prism Wi-Fi Strip',1590,2,'5 metres · App control','RGB · Dimmable'],
['Haven Wall Lantern',2190,3,'Black aluminium · E27','3000 K · 600 lm'],
['Axis Linear Duo',6790,4,'120 cm · 2 suspended bars','4000 K · 3200 lm each'],
['Tara Star String',599,5,'10 metres · 40 stars','Warm white · 8 modes'],
['Noor Crystal Chandelier',18499,0,'Tiered crystal · Gold finish','3000 K · 4200 lm'],
['Forma Dome Pendant',2490,0,'Matte black · 35 cm','2700 K · 800 lm'],
['Luna Wall Sconces',3790,0,'Fluted glass · Pair','3000 K · 500 lm each'],
['Halo Ceiling Panel',1299,1,'24 W · Surface mount','4000 K · 2400 lm'],
['Dune Bedside Lamp',1890,0,'Ceramic · Pleated linen','2700 K · 450 lm'],
['Porch Glass Lantern',1799,3,'Clear glass · Black frame','2700 K · 550 lm']]
products.push(...extra)
const roles=['Customer','Trade buyer','Design expert','Operations']
const icons=['user-round','building-2','pencil-ruler','layout-dashboard']
const money=n=>'₹'+n.toLocaleString('en-IN')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon=n=>`<i data-lucide="${n}"></i>`
const btn=(label,fn,cl='',title='')=>`<button type="button" class="${cl}" onclick="${fn}" ${title?`aria-label="${title}" title="${title}"`:''}>${label}</button>`
const pic=(i,c='')=>{let n=i-12;return '<div class="pic '+c+'" style="background-image:url(assets/'+(i<6?'range':i<12?'catalog':'abc'[Math.floor(n/9)])+'.webp);background-position:'+ (i%3*50)+'% '+(i<12?(i%6>2?100:0):Math.floor(n%9/3)*50)+'%;background-size:305% '+(i<12?204:305)+'%"></div>'}
const brand=i=>[0,3,5,7,9,10].includes(i)?'LB Collection':'Luma Studio'
const main=document.querySelector('main'), modal=document.querySelector('dialog')
const state=JSON.parse(localStorage.getItem('LB-demo2'))||{bags:[{},{}],saved:[[],[]],pin:'400001',orders:[
{id:1002,name:'Meera Rao · Bandra, Mumbai',items:{7:2,10:1},status:'Confirmed'},
{id:1001,name:'Aarav Shah · Fort, Mumbai',items:{1:4,9:2},status:'Delivered'}],
projects:[
{id:1002,name:'Harbour Suites · Hotel · Mumbai',items:{3:18,10:36},status:'Requested'},
{id:1001,name:'Studio One · Office · Pune',items:{4:12,9:24},price:99000,status:'Quoted'}],
sessions:[
{role:0,room:'Dining room',plan:'Single room · ₹499',slot:'Next Tuesday, 3 pm',brief:'Choose a pendant for a six-seat dining table.',status:'Booked'},
{role:1,room:'Lobby',plan:'Single room · ₹499',slot:'Next Friday, 5 pm',brief:'Layer warm light around the reception desk.',status:'Confirmed'}]}
let role=0,page='home',filter=-1,query='',sort=0,slide=0,timer
const save=()=>localStorage.setItem('LB-demo2',JSON.stringify(state))
const bag=()=>state.bags[role],saved=()=>state.saved[role]
const total=b=>Object.entries(b).reduce((s,[i,q])=>s+products[i][1]*q,0)
function notice(msg){clearTimeout(timer);toast.textContent=msg;timer=setTimeout(()=>toast.textContent='',3000)}
function paint(){styleChoices();lucide.createIcons();save()}
function pop(title,body){
 modal.innerHTML=`<div class="row between"><h3>${title}</h3>${btn(icon('x'),'modal.close()','circle','Close')}</div>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;paint();if(!reduced.matches)modal.querySelector('.stack')?.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:190})
}
modal.onclick=e=>{if(e.target===modal && (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right))modal.close()}
function go(p='home',f=-1,q=''){modal.close();room="";budget=0;page=p;filter=f;query=q;sort=0;render();scrollTo(0,0)}
function change(r){slide=0;role=r;go(['home','projects','sessions','orders'][r])}
function account(){
 pop('Switch demo view',roles.map((r,i)=>btn(`${icon(icons[i])}<span class="grow">${r}<small>${['Shop, save favourites and track orders','Create project lists and request bulk pricing','Review rooms and share design advice','Manage orders and quote projects'][i]}</small></span>${icon(role===i?'check':'chevron-right')}`,`change(${i})`,'option '+(role===i?'active':''))).join('')+
 (role<2?btn(icon('package')+(role?'My projects':'My orders'),role?`go('projects')`:`go('orders')`,'option')+btn(icon('calendar-days')+'My consultations',`go('sessions')`,'option')+btn(icon('map-pin')+'Delivery PIN · '+state.pin,'locationForm()','option'):'')+'<p style="margin-top:18px">Demo data stays in this browser.</p>')
}
function locationForm(){pop('Delivery location',`<form class="stack" onsubmit="event.preventDefault();state.pin=this.pin.value;modal.close();render()"><label>Indian PIN code<input name="pin" pattern="[1-9][0-9]{5}" maxlength="6" value="${state.pin}" required></label><button class="primary">Update PIN</button></form>`)}
function header(){
 let shop=role<2
 document.querySelector('header').innerHTML=`<div class="bar">
 ${btn(`<svg viewBox="0 0 40 40">${Array.from({length:16},(_,i)=>`<path d="M20 2V${i%2?8:12}" transform="rotate(${i*22.5} 20 20)" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`).join('')}</svg><span>Light<b>Bazaar</b></span>`,`change(${role})`,'logo')}
 ${shop?`${btn(icon('map-pin')+`<span><small>Deliver to</small>${state.pin==='400001'?'Mumbai ':''}${state.pin}</span>`,'locationForm()','pin')}
 <form onsubmit="event.preventDefault();go('list',-1,this.q.value.trim())">${icon('search')}<input name="q" aria-label="Search lights" placeholder="Search for lights, brands and more" value="${esc(query)}"></form>
 <div class="actions">${themeControl()}${btn(icon('heart'),`go('saved')`,'','Wishlist')}${btn(icon(role?'clipboard-list':'shopping-cart')+`<small>${Object.values(bag()).reduce((a,b)=>a+b,0)}</small>`,'cart()','cart',role?'Project list':'Cart')}</div>`:'<div class="grow"></div>'+themeControl()}
 ${btn(`<div class="avatar">${icon(icons[role])}</div><span><small>Switch view</small>${roles[role]}</span>${icon('chevron-down')}`,'account()','role','Switch view · '+roles[role])}</div>
 <div class="nav"><nav>${shop?btn(icon('layout-grid')+'All categories',`go('list')`)+
 [['Home Décor',0],['LED Lights',1],['Smart Lighting',2],['Outdoor',3],['Commercial',4],['Festive',5]].map(([n,i])=>btn(n,`go('list',${i})`,filter===i?'active':'')).join('')+
 btn(role?'My projects':'For Business',role?`go('projects')`:'change(1)')+btn(icon('sparkles')+'AI Advisor','advisor()'):
 (role===2?[['sessions','Consultations']]:[['orders','Retail orders'],['projects','Project quotes'],['sessions','Consultations']]).map(([p,n])=>btn(n,`go('${p}')`,p===page?'active':'')).join('')}</nav></div>`
}
function heading(title,right=''){return `<div class="row between heading wrap"><h2>${title}</h2>${right}</div>`}
const all=btn('View all '+icon('arrow-right'),`go('list')`,'link')
function home(){
 const [tag,title,label,action]=[
 ['The décor collection','Lighting that<br>feels like home.','Shop collection',`go('list',0)`],
 ['Lighting design','Your room,<br>expertly lit.','Try AI Advisor','advisor()'],
 ['LightBazaar for business','Big plans.<br>Better pricing.','Explore trade','change(1)']][slide]
 return `<section class="hero s${slide}"><div class="eyebrow">${tag.toUpperCase()}</div><h1>${title}</h1>${btn(label+icon('arrow-right'),action,'primary')}<div class="dots">${[0,1,2].map(i=>btn('',`slide=${i};render()`,i===slide?'on':'','Slide '+(i+1))).join('')}</div><div class="controls">${[-1,1].map(i=>btn(icon(i<0?'chevron-left':'chevron-right'),`slide=(slide+3+${i})%3;render()`,'',i<0?'Previous':'Next')).join('')}</div></section>`+
 heading('Shop by category',all)+`<div class="cats">${cats.map((c,i)=>btn(pic(i)+c,`go('list',${i})`)).join('')}</div>`+
 heading('Bestsellers',all)+cards([7,10,6,8])+`<div class="trade row between wrap" style="margin-top:42px"><div><h2>Planning a room makeover?</h2><p>Get a lighting plan from a design expert, from ₹499.</p></div>${btn('Book consultation','book()','primary')}</div>`+heading('LB Collection',btn('Explore LB '+icon('arrow-right'),`go('list',-1,'LB Collection')`,'link'))+cards([0,3,5,9])+shelf()
}
function cards(ids){
 return ids.length?`<div class="grid">${ids.map(i=>`<article class="product">${btn(pic(i)+`<small>${brand(i)} · ${cats[products[i][2]]}</small>${products[i][0]}<span class="price">${money(products[i][1])}</span>`,`detail(${i})`,'tile')}${btn(icon('heart'),`heart(${i})`,'circle '+(saved().includes(i)?'active':''),'Save '+products[i][0])}${btn(icon('plus'),`add(${i},${role?10:1},this.parentElement.querySelector(\u0027.pic\u0027))`,'quick','Quick add '+products[i][0])}</article>`).join('')}</div>`:`<div class="empty">No lights here yet.${btn('Browse all lighting',`go('list')`,'secondary')}</div>`
}
function heart(i){let s=saved();if(s.includes(i))s.splice(s.indexOf(i),1);else s.push(i);render()}
function list(){
 let ids=products.map((_,i)=>i).filter(i=>(!room||rooms[room].includes(i))&&(!budget||products[i][1]<=budget)&&(filter<0||products[i][2]===filter)&&query.toLowerCase().split(/\s+/).every(w=>(products[i].join(' ')+' '+brand(i)+' '+cats[products[i][2]]+' lights lighting').toLowerCase().includes(w.replace(/s$/,''))))
 if(sort)ids.sort((a,b)=>sort*(products[a][1]-products[b][1]))
 return btn('← '+(role?'Projects':'Home'),`change(${role})`,'link')+heading(query?'Results for “'+esc(query)+'”':cats[filter]||'All lighting',`<select aria-label="Sort" onchange="sort=+this.value;render()"><option>Featured</option><option value="1" ${sort===1?'selected':''}>Price low to high</option><option value="-1" ${sort===-1?'selected':''}>Price high to low</option></select>`)+filters()+`<p style="margin-bottom:20px">${ids.length} products</p>`+cards(ids)
}
function detail(i){
 let [name,price,c,spec,temp]=products[i]
 pop(cats[c],`<div class="stack">${pic(i,'large')}<small>${brand(i)}</small><h2>${name}</h2><h3>${money(price)}</h3><p>${spec}<br>${temp}<br>Free standard delivery · Sample product</p><form class="row wrap" onsubmit="event.preventDefault();add(${i},+this.qty.value,modal.querySelector(\u0027.large\u0027))"><input aria-label="Quantity" style="width:85px" name="qty" type="number" min="1" max="9999" required value="${role?10:1}"><button class="primary grow">${role?'Add to project':'Add to cart'} ${icon('plus')}</button></form>${btn('Ask a lighting expert','book()','link')}</div>`)
}
function add(i,q,source){animateAddition(i,q,source)}
function lines(b,edit=false){return Object.entries(b).map(([i,q])=>`<div class="item">${pic(+i)}<div class="grow"><b>${products[i][0]}</b><p>${q} × ${money(products[i][1])}</p></div>${edit?`<div class="step">${btn(icon(q===1?'trash-2':'minus'),`add(${i},-1)`,'','Decrease')}<b>${q}</b>${btn(icon('plus'),`add(${i},1)`,'','Increase')}</div>`:`<b>${money(q*products[i][1])}</b>`}</div>`).join('')}
function cart(){
 pop(role?'Project list':'Your cart',total(bag())?`<div class="stack">${lines(bag(),true)}<h3 class="row between">${role?'List price':'Subtotal'} <span>${money(total(bag()))}</span></h3>${btn(role?'Request bulk pricing':'Checkout','checkout()','primary')}${btn('Continue shopping',`go('list')`,'link')}</div>`:`<div class="empty">Your ${role?'project list':'cart'} is empty.${btn('Browse lights',`go('list')`,'primary')}</div>`)
}


const input=(name,title,value='',attrs='')=>`<label>${title}<input required name="${name}" maxlength="120" value="${esc(value)}" ${attrs}></label>`
const select=(name,title,items)=>`<label>${title}<select name="${name}" style="display:block;width:100%;margin-top:6px">${items.map(x=>`<option>${x}</option>`).join('')}</select></label>`
function checkout(){
 pop(role?'Project details':'Review order',`<form class="stack" onsubmit="event.preventDefault();submitBag(this)">${role?select('business','Business type',['Interior designer','Builder','Hotel','Office'])+input('project','Project name','Sea View Residences')+input('city','Project city','Mumbai'):input('buyer','Recipient','Aarav Shah')+input('address','Delivery address','12 Park Road, '+state.pin)+`<p>Standard shipping · Free<br>Payment · Cash on delivery (demo)</p>`}<h3>${role?'List value':'Total'} · ${money(total(bag()))}</h3><button class="primary">${role?'Send quote request':'Place demo order'}</button><small>Simulated only. Use sample details.</small></form>`)
}
function submitBag(f){
 let key=role?'projects':'orders'
 state[key].unshift({items:bag(),name:role?f.project.value+' · '+f.business.value+' · '+f.city.value:f.buyer.value+' · '+f.address.value,status:role?'Requested':'Confirmed',id:state[key].length+1001})
 state.bags[role]={};go(key);celebration(role?'Quote requested':'Order confirmed', (role?'Project':'Demo order')+' #'+state[key][0].id+(role?' · Awaiting pricing':' · Track your delivery below'))
}
function advisor(){
 pop('AI Lighting Advisor',`<form class="stack" onsubmit="event.preventDefault();recommend(this)"><p>Find a starting point for your space. This preview uses preset recommendations.</p>${select('room','Which space?',['Living room','Bedroom','Kitchen','Office','Balcony'])}${input('area','Floor area (sq ft)',180,'type="number" min="10" max="5000"')}${select('mood','Preferred atmosphere',['Warm and cosy','Bright and focused','Colourful and dynamic'])}<button class="primary">See my lighting plan ${icon('sparkles')}</button></form>`)
}
function recommend(f){
 let r=f.room.selectedIndex,m=f.mood.selectedIndex
 let i=r===4?3:m===2?2:m===1?[9,1,9,4][r]:[0,10,7,4][r]
 let count=Math.ceil(+f.area.value/[180,45,200,100,300,90,200,60,80,150,45][i])
 pop('Your '+f.room.value.toLowerCase()+' plan',`<div class="stack"><p>${f.area.value} sq ft · ${f.mood.value}</p>${pic(i,'large')}<h3>${count} × ${products[i][0]}</h3><p>${r===4?'Use a sheltered wall position.':m===2?'Use the strip as accent lighting behind furniture, alongside a main light.':m===1?'Spread neutral light evenly across work surfaces.':'Layer warm light with a second source near seating or work areas.'} Quantities are illustrative.</p>${btn('View product · '+money(products[i][1]),`detail(${i})`,'primary')}${btn('Get an expert plan from ₹499',`book('${f.room.value}')`,'secondary')}${btn('Start again','advisor()','link')}</div>`)
}
function book(room='Living room'){
 pop('Book a design consultation',`<form class="stack" onsubmit="event.preventDefault();reserve(this)">${input('room','Room or project',room)}${select('plan','Design package',['Single room · ₹499','Three rooms · ₹1,499','Full home · ₹2,499'])}${select('slot','Preferred time (IST)',['Next Monday, 11 am','Next Tuesday, 3 pm','Next Friday, 5 pm'])}${input('brief','What would you like help with?','Warm lighting for evening use')}<button class="primary">Book demo session</button><small>No payment or real appointment will be made.</small></form>`)
}
function reserve(f){
 state.sessions.unshift({role,room:f.room.value,plan:f.plan.value,slot:f.slot.value,brief:f.brief.value,status:'Booked'})
 go('sessions');notice('Demo consultation booked')
}
function reply(i){
 pop('Share a lighting plan',`<form class="stack" onsubmit="event.preventDefault();finish(${i},this.notes.value)"><p>${esc(state.sessions[i].brief)}</p>${input('notes','Expert recommendation','Pair a warm globe chandelier with dimmable wall sconces.')}<button class="primary">Share with client</button></form>`)
}
function finish(i,notes){Object.assign(state.sessions[i],{notes,status:'Plan shared'});modal.close();render()}
function quote(i){
 let p=state.projects[i]
 pop('Prepare project quote',`<form class="stack" onsubmit="event.preventDefault();sendQuote(${i},+this.price.value)"><p>${esc(p.name)}<br>List price · ${money(total(p.items))}</p>${input('price','Total offer (₹)',Math.round(total(p.items)*.9),'type="number" min="1" max="999999999"')}<button class="primary">Send demo quote</button></form>`)
}
function sendQuote(i,price){Object.assign(state.projects[i],{price,status:'Quoted'});modal.close();render()}
function update(i,status){state[page][i].status=status;render();notice('Updated · '+status)}
function dashboard(){
 let trade=page==='projects',design=page==='sessions',staff=role>=2
 let title=trade?(staff?'Project quotes':'My projects'):design?'Design consultations':staff?'Retail orders':'My orders'
 let rows=state[page]
 let intro=role===1&&trade?`<section class="trade row between wrap"><div><small>LIGHTBAZAAR FOR BUSINESS</small><h2>Plan your next project</h2><p>Build a fixture list, request bulk pricing and review your quote here.</p></div>${btn('Browse catalogue '+icon('arrow-right'),`go('list')`,'primary')}${btn('Project list','cart()','secondary')}</section>`:''
 if(staff)intro=`<small>LIGHTBAZAAR / ${roles[role].toUpperCase()}</small><div class="metrics">${(role===2?['Booked','Confirmed','Plan shared'].map(s=>[s,rows.filter(x=>x.status===s).length]):[['Retail orders',state.orders.length],['Quote requests',state.projects.filter(p=>p.status==='Requested').length],['Consultations',state.sessions.length]]).map(([k,v])=>`<div class="metric"><small>${k}</small><b>${v}</b></div>`).join('')}</div>`
 if(!staff&&!trade&&!design)intro='<div class="metrics">'+[['My orders',rows.length],['In transit',rows.filter(x=>x.status==='Shipped').length],['Saved lights',saved().length]].map(([label,count])=>'<div class="metric"><small>'+label+'</small><b>'+count+'</b></div>').join('')+'</div>'
 let content=rows.map((x,i)=>{
 if(design&& !staff&&x.role!==role)return ''
 let action='',next={'Confirmed':'Shipped','Shipped':'Delivered','Accepted':'Shipped'}[x.status]
 if(design){
 if(role===2)action=x.status==='Booked'?btn('Confirm time',`update(${i},'Confirmed')`,'primary'):x.status==='Confirmed'?btn('Write plan',`reply(${i})`,'primary'):''
 return `<article class="panel stack"><div class="row between wrap"><h3>${esc(x.room)} · ${x.plan}</h3><span class="tag">${x.status}</span></div><p>${roles[x.role]} · ${x.slot}<br>${esc(x.brief)}</p>${x.notes?'<b>Expert plan</b>'+esc(x.notes):''}${action}</article>`
 }
 if(role===3&&next)action=btn('Mark '+next.toLowerCase(),`update(${i},'${next}')`,'primary')
 if(role===3&&x.status==='Requested')action=btn('Prepare quote',`quote(${i})`,'primary')
 if(role===1&&x.status==='Quoted')action=btn('Accept demo quote',`update(${i},'Accepted')`,'primary')
 return `<article class="panel stack"><div class="row between wrap"><h3>${trade?'Project':'Order'} #${x.id}</h3><span class="tag">${x.status}</span></div><p>${esc(x.name)}</p>${lines(x.items)}${orderTools(x,i)}<div class="row between wrap"><h3>${x.price?'Quoted price':trade?'List price':'Total'} · ${money(x.price||total(x.items))}</h3>${action}</div></article>`
 }).join('')
 return intro+heading(title,!staff&&design?btn('Book a session','book()','primary'):'')+`<div class="stack">${content||`<div class="panel empty">No ${title.toLowerCase().replace('my ','')} yet.${staff?'':btn(design?'Book consultation':'Browse lights',design?'book()':`go('list')`,'secondary')}</div>`}</div>`
}
function render(){
 dock()
 header()
 main.innerHTML=page==='home'?home():page==='list'?list():page==='saved'?heading('Your wishlist',all)+cards(saved()):dashboard()
 paint()
}
render()

