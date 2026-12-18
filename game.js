const main=document.querySelector('main')
let player='',category=0,serial=''
const svg=(s,box='0 0 400 400')=>`<svg viewBox="${box}" aria-hidden="true">${s}</svg>`
const albumKey='future.album.v1'
let album=[],viewing=null
try{
 const saved=JSON.parse(localStorage.getItem(albumKey)||'[]')
 album=saved.filter(r=>r && typeof r.player==='string' && typeof r.date==='string' &&
   typeof r.serial==='string' && Number.isInteger(r.job) && jobs[r.job] &&
   [r.hue,r.sat,r.light].every(Number.isFinite) && Array.isArray(r.choices) &&
   r.choices.length===7 && r.choices.every((v,i)=>Number.isInteger(v)&&v>=0&&v<counts[i]))
}catch{}
function collect(record){
 album=[record,...album.filter(r=>r.serial!==record.serial)]
 try{localStorage.setItem(albumKey,JSON.stringify(album));return true}
 catch{return false}
}
function albumScene(record){
 const current={choices,job,hue,sat,light,stage}
 try{
   ;({choices,job,hue,sat,light}=record)
   stage=4
   return scene()
 }finally{
   ;({choices,job,hue,sat,light,stage}=current)
 }
}
function showAlbum(limit=12){
 detail.close()
 viewing=null
 document.body.classList.remove('landing')
 back.hidden=false
 main.innerHTML=`<section class="album"><h1>未來圖鑑</h1>
 <p>${album.length?'大家一起試過 '+new Set(album.map(r=>r.job)).size+' 種職業，留下 '+album.length+' 張證照。':'還沒有證照，來留下第一張吧！'}</p>
 <div class="cards">${album.slice(0,limit).map((r,i)=>btn(svg(albumScene(r))+'<b>'+escapeText(r.player)+'</b><span>'+jobs[r.job]+'</span>','card'+i)).join('')}</div>
 ${limit<album.length?btn('看更多','more'+(limit+12)):''}
 ${btn('換我試試','again','class="primary forward"')}</section>`
}
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const random=n=>Math.floor(Math.random()*n)
const btn=(label,action,attr='')=>`<button data-act="${action}" ${attr}>${label}</button>`
const row=label=>`<div class="row">${btn('← 返回','back')}${btn(label,'next','class="primary forward"')}</div>`
function thumb(k,i){
 const box=['37 62 320 320','98 154 125 100','127 181 68 68','97 136 130 86','70 149 222 187','113 202 96 92']
 if(k===6)return svg(portrait([...choices.slice(0,6),i],-1))
 if(k===4&&i===9)return '無'
 if(k===4&&[16,17,21].includes(i))return svg(group(feature(k,i)),i===16?'108 181 108 108':i===17?'118 251 88 88':'76 182 178 178')
 return svg(group(feature(k,i)),box[k])
}
function accessory(i){
 const icon=gear(i,true)
 const shape=document.createElementNS('http://www.w3.org/2000/svg','svg')
 shape.innerHTML=group(icon)
 shape.style.cssText='position:absolute;visibility:hidden'
 document.body.append(shape)
 const {x,y,width,height}=shape.getBBox()
 shape.remove()
 const size=Math.max(width,height)*1.22+12
 return svg(group(icon),[x+(width-size)/2,y+(height-size)/2,size,size].join(' '))
}
const detail=document.querySelector('#detail')
const back=document.querySelector('#back')
document.querySelector('#help').onclick=()=>document.querySelector('#guide').showModal()
function restart(){
 viewing=null;stage=category=job=0;choices.fill(0);player=serial='';hue=215;sat=68;light=0
 draw()
}
back.onclick=restart
detail.oncancel=()=>{if(viewing){viewing=null;return}stage=3;draw()}
function cover(){
 const bust=(x,y,size,h,j)=>`<svg overflow="hidden" x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 400 400">${portrait([0,0,0,0,0,0,h],j)}</svg>`
 return svg(group(star(65,83)+star(515,62,1.3)+star(469,24,.6)+star(162,34,.7)+
 '<g filter="url(#sticker)">'+bust(34,80,177,2,3)+bust(352,80,177,1,2)+bust(148,6,251,0,0)+'</g>'+
 path('M9 257h10m14 0Q280 254 526 257m14 0h11','none',4)),'0 0 560 270')
}
let page=0
function options(total,render){
 const pages=Math.ceil(total/10)
 const start=page*10
 const grid=Array.from({length:Math.min(10,total-start)},(_,i)=>render(start+i)).join('')
 const pager=pages<2?'':`<div class="pager">${btn('← 上頁','prevPage')}<span aria-live="polite">${page+1} / ${pages}</span>${btn('下頁 →','nextPage')}</div>`
 return '<div class="grid">'+grid+'</div>'+pager
}
function livePortrait(){
 return '<g filter="url(#portraitInk)">'+scene()+'</g>'
}
function draw(keepPage=false){
 if(!keepPage)page=Math.floor((stage===2?job:choices[category])/10)

 document.body.classList.toggle('landing',!stage)
 back.hidden=!stage
 if(stage!==4)detail.close()
 if(stage===4)return certificate({player,serial,choices:[...choices],job,hue,sat,light,date:new Date().toLocaleDateString('sv-SE')})
 main.innerHTML=`<figure><div class="portrait-frame">${svg(livePortrait())}</div><figcaption>${stage?escapeText(player):''}</figcaption></figure><section></section>`
 const panel=main.querySelector('section')
 if(!stage){
 main.querySelector('figure').remove();panel.className='intro'
 panel.innerHTML=`<h1>跟未來<span>（的焦慮）</span>說再見</h1><p>什麼都想試的時候，不用急著選一輩子。<br>今天，先試著當一天的⋯⋯</p>${cover()}<form><label>你的名字<input maxlength="16" required placeholder="輸入名字或暱稱" autocomplete="off"></label><button class="primary forward">試試看</button></form>${btn('<svg width="28" viewBox="0 0 32 26"><path d="M16 6Q9 1 2 4L3 22Q9 20 16 24Q24 20 30 22L29 4Q23 2 16 6V23M6 9L11 10M6 13L11 14M21 9L25 8"/></svg><span>未來圖鑑</span>','album','class="plain book"')}`
 const input=panel.querySelector('input')
 input.value=player
 input.oninput=()=>input.setCustomValidity('')
 panel.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 if(!input.value.trim()){input.setCustomValidity('請輸入名字');input.reportValidity();return}
 if(player!==input.value.trim())serial='';player=input.value.trim();stage=1;draw()
 }
 return
 }
 panel.innerHTML=`<small>STEP 0${stage} / 03</small><div class="row"><h2>${['','捏出你的模樣','挑選配件','調出你的顏色'][stage]}</h2>${btn('隨機','random')}</div>`
 if(stage===1){
 panel.innerHTML+='<nav>'+labels.map((l,i)=>btn(l,'tab'+i,'aria-pressed="'+(category===i)+'"')).join('')+'</nav>'+options(counts[category],i=>btn(thumb(category,i),'pick'+i,`aria-label="${labels[category]}${i+1}" aria-pressed="${choices[category]===i}"`))+row('挑選配件')
 }else if(stage===2){
 panel.innerHTML+=options(jobs.length,i=>btn(accessory(i),'pick'+i,'aria-label="配件'+(i+1)+'" aria-pressed="'+(job===i)+'"'))+row('開始上色')
 }else{
 panel.innerHTML+=['色相','飽和度','明暗'].map((l,i)=>`<label>${l}　<output></output><input type="range" min="${i===2?-10:0}" max="${[360,100,10][i]}" value="${[hue,sat,light][i]}"></label>`).join('')+btn('↺ 重設配色','reset')+row('領取證照')
 const sliders=[...panel.querySelectorAll('input')]
 function color(){
 ;[hue,sat,light]=sliders.map(s=>+s.value)
 panel.querySelectorAll('output').forEach((el,i)=>el.value=sliders[i].value+(i?'%':'°'))
 sliders[0].style.background='linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)'
 sliders[1].style.background=`linear-gradient(90deg,#888,hsl(${hue},100%,50%))`
 sliders[2].style.background=`linear-gradient(90deg,${tone(20)},${tone(86)})`
 main.querySelector('figure svg').innerHTML=livePortrait()
 }
 sliders.forEach(s=>s.oninput=color);color()
 }
}
main.onclick=detail.onclick=e=>{
 const action=e.target.closest('button')?.dataset.act
 if(!action)return
 const n=Number(action.match(/[0-9]+$/)?.[0])
 if(action==='prevPage'||action==='nextPage'){
   const pages=Math.ceil((stage===2?jobs.length:counts[category])/10)
   page=(page+(action==='nextPage'?1:-1)+pages)%pages
   return draw(true)
 }
 if(action==='album')return showAlbum()
 if(action.startsWith('more'))return showAlbum(n)
 if(action.startsWith('card')){viewing=album[n];return certificate(viewing,true)}
 if(action==='close'){detail.close();viewing=null;return}
 if(action==='explore'){serial='';stage=2;job=(job+1)%jobs.length}
 if(action.startsWith('tab'))category=n
 if(action.startsWith('pick')){if(stage===1)choices[category]=n;else job=n}
 if(action==='back')stage--
 if(action==='next'){stage++;if(stage===4&&!serial){do{serial=String(random(1000000)).padStart(6,'0')}while(album.some(r=>r.serial===serial))}}
 if(action==='random'){
 if(stage===1)choices=choices.map((_,k)=>random(counts[k]))
 if(stage===2)job=random(jobs.length)
 if(stage===3){hue=random(360);sat=40+random(61);light=random(15)-7}
 }
 if(action==='reset'){hue=215;sat=68;light=0}
 if(action==='again')return restart()
 if(action==='save'){
 const link=document.createElement('a');link.href=detail.querySelector('img').src;link.download=(viewing?.player??player)+'-'+jobs[viewing?.job??job]+'職業證照.png';link.click();return
 }
 draw()
}
const notes=[
 '用三種顏色，畫下今天的天空。','找一件每天重複的小事，寫幾行程式讓它自動完成。','揉一團麵，看看它慢慢長大的樣子。','翻開海底照片，找出三種藏在珊瑚裡的魚。',
 '挑兩首歌，試著讓節拍接在一起。','用最愛的兩種水果，想一款新口味。','選三枝花，替今天的心情插一束花。','翻開人體圖鑑，找找心跳從哪裡開始。',
 '問問身邊的人，生病時最希望得到什麼照顧。','走一條沒走過的小路，畫下沿途的地標。','挑一本喜歡的書，寫張推薦小卡。','把糖放進冷水和溫水，比比哪杯溶得快。',
 '今晚抬頭，找一顆最亮的星。','站在同一個街角，拍下三種不同的光。','練習一個硬幣戲法，變給朋友看。','選一座想去的城市，在地圖上畫出航線。',
 '聞聞剛磨好的咖啡，寫下第一個想到的味道。','用水果和鮮奶油，替蛋糕畫一張笑臉。','種下一顆種子，記下發芽的日子。','想像在太空站醒來，寫一篇無重力日記。'
]
notes.push(...moreJobs.map(entry=>entry[1]))
async function certificate(record,archived=false){
 const {player,job,date,serial}=record
 const art=`<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1170" viewBox="0 0 900 585">
 ${document.querySelector('defs').outerHTML}
 <g filter="url(#ink)" stroke="#232323" fill="#fff5e3" stroke-width="3.5">
 <rect x="4" y="4" width="892" height="577" rx="24"/>
 <path d="M4 72H896 M477 318H865" stroke-width="1.8"/>
 <rect x="38" y="127" width="400" height="400" rx="8" stroke-width="2.5"/>
 </g>
 <svg overflow="hidden" x="41" y="130" width="394" height="394" viewBox="0 0 400 400"><g filter="url(#rough)">${albumScene(record)}</g></svg></svg>`
 const img=new Image()
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art)
 await Promise.all([img.decode(),document.fonts.load('20px StarPanda').catch(()=>{})])
 if(archived?viewing!==record:stage!==4)return
 const canvas=document.createElement('canvas')
 canvas.width=1800;canvas.height=1170
 const ctx=canvas.getContext('2d')
 ctx.drawImage(img,0,0)
 ctx.scale(2,2)
 function print(text,x,y,size,bold=false,width=390){
   ctx.font=(bold?'bold ':'')+size+'px StarPanda, "Kaiti TC", serif'
   ctx.fillStyle='#232323'
   ctx.fillText(text,x,y,width)
 }
 print('職業證照',39,49,28,true)
 print('CAREER ID',171,48,22)
 print('跟未來（的焦慮）說再見',587,49,23,true,275)
 print('姓名',478,194,21)
 print(player,548,194,29,true,312)
 print('證號',478,241,21)
 print('TRY-'+serial,548,241,22)
 print('發證日期　'+date,478,288,21)
 print(jobs[job],478,373,36,true)
 const lines=notes[job].replace('，','，\n').split('\n')
 lines.forEach((text,i)=>print(text,478,431+i*44,30))
 const stored=archived||collect(record)
 const actions=archived?btn('回到圖鑑','close'):btn('返回修改','back') +btn('再試一種','explore')+btn('換下一位','again')+btn('未來圖鑑','album','class="primary"')
 detail.innerHTML=`<img alt="${escapeText(player).replaceAll('"','&quot;')}的${jobs[job]}職業證照" src="${canvas.toDataURL()}">
 ${stored?'':'<p role="alert">瀏覽器無法儲存圖鑑，請先下載證照。</p>'}
 <div class="row">${actions}${btn('下載證照','save','class="primary"')}</div>`
 detail.showModal()
}
draw()
