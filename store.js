
const extra=[
['Arc Brass Floor Lamp',5490,0,'Satin brass · Linen shade'],
['Tripod Oak Floor Lamp',4799,0,'Natural oak · Linen shade'],
['Orbit Black Floor Lamp',6299,0,'Matte black · Arched stem'],
['Bali Rattan Pendant',3190,0,'Handwoven cane · 38 cm'],
['Jade Glass Pendant',2390,0,'Tinted glass · 22 cm'],
['Cloud Paper Pendant',1890,0,'Pleated paper · 40 cm'],
['Clay Table Lamp',1999,0,'Terracotta · Linen shade'],
['Moss Mushroom Lamp',1690,0,'Sage green · Metal'],
['Honey Glass Lamp',2690,0,'Amber glass · 24 cm'],
['Spot LED Downlight',399,1,'Recessed · 9 W'],
['Line LED Batten',649,1,'120 cm · 20 W'],
['Focus LED Spotlight',899,1,'Adjustable · 12 W'],
['Aura Smart Bulb',799,2,'Wi-Fi · 9 W'],
['Dawn Sunrise Alarm',3490,2,'Wake-up light · Timer'],
['Hive Smart Panels',4990,2,'App control · Modular'],
['Path Garden Bollard',2399,3,'Aluminium · 60 cm'],
['Solar Flood Light',3390,3,'Solar panel · Motion sensor'],
['Heritage Lantern',2799,3,'Bronze finish · Hanging'],
['Studio Track Lights',3690,4,'3 adjustable spots'],
['Square LED Panel',1990,4,'60 × 60 cm · 36 W'],
['Forge High Bay',5299,4,'Industrial · 100 W'],
['Dew Fairy Lights',449,5,'Copper wire · 10 m'],
['Flicker LED Candles',749,5,'Battery operated · Set of 3'],
['Utsav Diwali Lantern',999,5,'Paper · Hanging'],
['Mist Glass Chandelier',14990,0,'Smoked glass · Brass'],
['Cascade Pendant Cluster',8990,0,'5 shades · Adjustable drop'],
['Halo Ring Chandelier',16990,0,'Gold finish · Suspended']
].map(([n,p,c,s])=>[n,p,c,s,['Warm white','Neutral white','Adjustable colour','Outdoor range','Cool white','Warm glow'][c]])
const rooms={'Living room':[0,6,7,8,12,13,14,15,20,26,36,38],'Bedroom':[10,8,17,18,19,20,25,2,24],'Dining':[0,7,15,16,17,37,38],'Kitchen':[1,9,21,22,23,30],'Office':[4,9,22,23,30,31,32],'Balcony':[3,5,11,27,28,29,33,35]}
let room='',budget=0
function filters(){
return `<div class="filters"><select aria-label="Department" onchange="filter=+this.value;render()">${['All categories',...cats].map((n,i)=>`<option value="${i-1}" ${i-1===filter?'selected':''}>${n}</option>`).join('')}</select><select aria-label="Room" onchange="room=this.value;render()"><option value="">All rooms</option>${Object.keys(rooms).map(n=>`<option ${n===room?'selected':''}>${n}</option>`).join('')}</select><select aria-label="Budget" onchange="budget=+this.value;render()"><option value="0">Any price</option>${[1000,2500,5000,10000].map(n=>`<option value="${n}" ${budget===n?'selected':''}>Up to ${money(n)}</option>`).join('')}</select>${btn('Clear all',`go('list')`,'link')}</div>`
}
function roomList(n){go('list');room=n;render()}
function shelf(){
 return heading('Shop by room')+`<div class="roomlinks">${Object.keys(rooms).map(n=>btn(n+icon('arrow-up-right'),`roomList('${n}')`,'secondary')).join('')}</div>`+heading('New arrivals',all)+cards([19,15,37,25])+
 `<div class="business"><small>LIGHTBAZAAR FOR BUSINESS</small><h2>One quote for your entire project.</h2>${btn('Build a project '+icon('arrow-right'),'change(1)','primary')}</div>`
}
function tracking(i){
 const order=state[page][i],steps=[page==='projects'?'Accepted':'Confirmed','Shipped','Delivered'],stage=steps.indexOf(order.status)
 pop('Track delivery · LB'+order.id,`<div class="stack"><div class="trade"><small>DEMO SHIPMENT</small><h2>${['Preparing your order','On the way','Delivered'][stage]}</h2><p>${esc(order.name)}</p></div><div class="timeline">${steps.map((s,j)=>`<div style="--index:${j}" class="${stage>=j?'done':''} ${stage===j?'current':''}">${icon(['package','truck','circle-check'][j])}<div><b>${s}</b><small>${stage>=j?['Order received by LightBazaar','Dispatched from Mumbai','Handed to recipient'][j]:'Pending'}</small></div></div>`).join('')}</div>${lines(order.items)}<small>Sample tracking updates when Operations advances this order.</small></div>`)
}
function again(i){for(const [k,v] of Object.entries(state[page][i].items))bag()[k]=(bag()[k]||0)+v;render();cart()}
function orderTools(x,i){
 if(!['Accepted','Confirmed','Shipped','Delivered'].includes(x.status))return ''
 return `<div class="row wrap">${btn(icon('truck')+'Track delivery',`tracking(${i})`,'secondary')}${role<2?btn('Order again',`again(${i})`,'link'):''}</div>`
}
function dock(){
 document.querySelector('footer').innerHTML=`<div class="foot row between wrap"><div><b>LightBazaar</b> · Interactive demo<small>Sample products and orders · No real purchases</small></div>${btn('Switch view '+icon('chevron-down'),'account()','link')}</div><div class="dock">${(role<2?[[role?'Projects':'Home','house',`change(${role})`,role?'projects':'home'],['Shop','layout-grid',`go('list')`,'list'],['Advisor','sparkles','advisor()'],[role?'List':'Orders',role?'clipboard-list':'truck',role?'cart()':`go('orders')`,'orders']]:role===3?[['Orders','package',`go('orders')`,'orders'],['Quotes','clipboard-list',`go('projects')`,'projects'],['Sessions','calendar-days',`go('sessions')`,'sessions']]:[['Consultations','calendar-days',`go('sessions')`,'sessions']]).concat([['Switch view','user-round','account()']]).map(([n,id,action,p])=>btn(icon(id)+n,action,page===p?'hot':'')).join('')}</div>`
}
let finger
document.addEventListener('touchstart',e=>{finger=e.target.closest('.hero')?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{if(!finger)return;let dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){slide=(slide+(dx<0?1:2))%3;render()}finger=null},{passive:true})

