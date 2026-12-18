// Local coordinates keep each miniature aligned with the face.
function extraFeature(k,i){
 const d=tone(12),w=tone(100),b=tone(69),p=path,o=oval
 const at=(s,x,y)=>group(s,'translate('+x+' '+y+')')
 const heart=p('M0 12C-31 -8 -8 -19 0 -7C8 -19 31 -8 0 12Z',b,3)
 const cross=p('M-9 -9L9 9M9 -9L-9 9')
 const shine=star(0,0,.8)
 const dot=o(0,2,6,9)
 if(k===1){
 const lid=p('M-16 0Q0 -13 16 0')
 const lashes=p('M-13 -3l-5 -6M-6 -6l-2 -7','none',3)
 const shapes=[heart,cross,shine,lid+lashes+dot,lid+o(0,3,9,8,'none',3),
 p('M-15 2h30'),p('M-16 -4Q0 11 16 -4m-28 4 -5 6m12 -2 -2 7'),o(0,0,12,12,'none',4)+o(0,0,3),
 p('M-15 -7h30Q13 16 0 16T-15 -7Z',w,4)+dot,p('M-16 -5Q-4 18 14 -4')+o(-8,14,3,6,b),
 o(0,0,14,17)+star(0,-2,.6),p('M-15 0Q0 -23 15 0Q0 23 -15 0Z',w,3)+dot,
 p('M-17 6L0 -8L17 6'),p('M-16 -4L12 3')+dot,p('M-14 3L14 -5')+dot,
 p('M0 0q-5 -7 -9 0t13 9q16 -5 6 -18t-24 2','none',3),
 o(0,0,9,15)+o(2,-6,4,4,w)+o(-2,5,2,2,w),lid+o(-6,1,5,8),lid+o(6,1,5,8),p('M-13 5Q-7 -6 0 3T14 1')]
 return pair(at(shapes[i],157,211))
 }
 if(k===2){
 const lines=['M-4 -14Q-13 5 3 6','M-5 -8L4 0L-4 7','M4 -12L-5 0L4 6','M-9 3L0 -7L9 3','M-7 -10v13h14v-13','M0 -11Q-14 6 0 5T0 -11Z','M-10 2Q-6 -5 0 1Q6 -5 10 2','M-5 -12q10 4 4 10t5 7','M-9 -3Q-13 7 -5 5M9 -3Q13 7 5 5','M-8 0h16','M-7 -12l12 16h-9','M-6 -6q-7 14 6 12q12 0 6 -12','M-10 0l6 5 4 -5 4 5 6 -5','M-4 -8q14 -2 8 10l-8 4']
 return at(i<14?p(lines[i],'none',3.6):[o(0,0,5,9),o(0,0,11,4),o(0,0,9,8,b,3)+o(-3,-2,2,2,w),o(0,0,11,7,b,3)+o(-4,0,2)+o(4,0,2),p('M0 -7L8 1L0 7L-8 1Z',d,2),p('M-9 5Q0 -14 9 5Z',d,2)][i-14],200,229)
 }
 if(k===3){
 const lines=['M-16 4L-6 -4L13 1','M-14 0h9m7 0h13','M-18 4q7 -12 14 -5t18 -3','M-17 -4l9 8 20 -5','M-16 4l32 -8 -9 9Z','M-16 -5l32 9 -22 1Z','M-10 -4h20v8h-20Z','M-15 1q12 -9 30 0m-20 4h9','M-11 -4l8 8m1 -8 8 8m1 -8 8 8','M-14 3Q3 -8 15 3','M-15 0q4 -9 10 0t10 0t10 0','M-13 -5l7 9 21 -1','M-15 -4l28 8m-7 -6 7 1','M-15 3q26 0 29 -8','M-14 3q6 -13 16 0q9 6 12 -4','M-13 -3q7 7 25 6','M-14 5q5 -9 16 -7m7 0 5 -3']
 return pair(at(i<17?p(lines[i],i>=4&&i<=6?d:'none',[9,13,15].includes(i)?8:3.6):[o(-7,0,4)+o(5,0,4),o(0,0,7,4)+o(-14,1,2),o(0,0,14,3)][i-17],156,180))
 }
 if(k===4){
 // Cheek options 17, 18 and 22 use the whole face instead of mirrored cheeks.
 const whiskers=p('M186 233C177 222 165 240 154 230Q151 226 155 224C142 222 147 245 166 243Q178 243 186 235C201 249 231 243 226 226Q224 222 219 224C231 238 208 233 202 230Q191 226 186 233Z',d,1)
 if(i===6)return at(whiskers,0,-3)
 if(i===7)return p('M157 275Q171 282 184 276Q199 281 218 273Q215 300 188 315L188 308L180 314Q158 302 157 275Z',d,2)+p('M172 286l5 9m23 -11 -5 11','none',3).replace('<path','<path stroke="'+b+'"')
 if(i===11)return p('M116 241Q126 259 158 269Q183 279 207 269Q246 254 269 230Q266 287 221 302Q180 322 143 296Q116 280 116 241Z',tone(38),4)+p('M130 262l5 9m8 0 4 10m12 -3 3 10m15 -4 1 10m17 -11 -2 10m19 -14 -4 10m19 -17 -5 10m20 -20 -6 10m17 -20 -4 7','none',3)
 const cloud=o(0,0,20,14,b)
 const dots=o(-10,-2,2.5)+o(0,3,3)+o(10,-2,2.5)
 const petal=Array.from({length:5},(_,n)=>group(o(0,-9,6,8,b,2),'rotate('+n*72+')')).join('')+o(0,0,5,5,w)
 return pair(at([cloud+dots,cloud+shine,cloud+p('M-9 5l4 -10m3 10 4 -10m3 10 4 -10','none',2),
 petal,o(-10,0,8,8,b)+o(10,0,8,8,b),o(0,0,18,13,'none',3),null,
 null,p('M-16 0q6 -11 12 0t12 0t10 0','none',3),cross,
 p('M0 -15Q-24 13 0 13Q24 13 0 -15Z',b,2),null,
 p('M0 -16L4 -5L17 -4L7 4L10 15L0 9L-10 15L-7 4L-17 -4L-4 -5Z',b,2),
 at(shine,-9,-5)+star(11,6,.45),dots+at(dots,2,9),p('M-17 3Q0 22 17 -9Q0 6 -17 3',b,2),
 o(0,0,10,19,b),o(0,0,19,9,b)+heart,p('M-14 6q14 -25 28 0m-19 1q5 -11 10 0','none',3),o(0,0,18,15,b)+o(0,0,10,8,w)][i],130,250))
 }
 const lines=['M-17 -4Q0 21 17 -4','M-19 -4Q0 4 19 -4Q0 28 -19 -4Z','M-13 -5h26v11h-26Z','M-15 0l7 -6 8 10 8 -10 7 6','M-17 5Q-10 -8 0 2T17 -5','M-16 2q19 4 29 -9','M-6 0h12','M-13 4l13 -9 13 9','M-13 -4l13 9 13 -9','M-15 0q15 -15 30 0q-15 15 -30 0Z','M-17 -3q16 18 34 0m-36 4 4 -8m30 0 4 8','M-14 0h28M0 0v-6','M-16 4q5 -14 16 -4q10 -10 16 4','M-17 -5h34q0 19 -17 19T-17 -5Z','M-16 1h5m7 0h6m7 0h5','M-13 -4q0 15 13 5q13 10 13 -5M0 1v-6']
 return at(i<16?p(lines[i],[1,9].includes(i)?d:[2,13].includes(i)?w:'none',4):[o(0,0,6,6,'none',4),heart,p('M-18 -3q17 13 36 0')+p('M0 4q9 20 15 -5Z',b,3),cross][i-16],200,257)
}

const moreJobs=[
 ['廚師','打開冰箱，用三種食材想一道菜。'],
 ['消防員','找找家裡的出口，畫一張逃生路線圖。'],
 ['建築師','畫一間小屋，替它留一扇看星星的窗。'],
 ['郵差','寫張明信片，寄給很久沒見的朋友。'],
 ['船長','打開海圖，替小船挑一座停靠的港口。'],
 ['棒球選手','用紙球練習，看看能投進幾次紙箱。'],
 ['舞者','挑一段旋律，編出八拍自己的舞步。'],
 ['理髮師','畫一張臉，替它設計三款瀏海。'],
 ['音樂家','放一首喜歡的曲子，跟著節拍揮動指揮棒。'],
 ['作家','從窗外挑一個人，替他寫一段故事。'],
 ['裁縫師','挑一塊喜歡的布，畫出它變成衣服的樣子。'],
 ['獸醫','觀察動物走路，記下牠的小習慣。'],
 ['牙醫','對鏡子笑一笑，數數自己有幾顆牙。'],
 ['氣象主播','看看今天的雲，錄一段天氣預報。'],
 ['鎖匠','找兩把鑰匙，比一比齒紋有什麼不同。'],
 ['珠寶設計師','用紙和色筆，設計一顆自己的寶石。'],
 ['蜂農','在遠處觀察，蜜蜂愛停在哪一種花上？'],
 ['考古學家','找一件老物品，問問它從哪裡來。'],
 ['歌手','挑一句喜歡的歌詞，唱出兩種心情。'],
 ['電影導演','用三個鏡頭，拍一段沒有對白的故事。'],
 ['電競選手','重看一場比賽，找出扭轉戰局的那一刻。'],
 ['自行車手','在地圖上找一條，適合騎車的小路。'],
 ['公主','好想回家當把拔馬麻的小公主'],
 ['陶藝家','用黏土捏一只，剛好裝下掌心的小碗。'],
 ['茶藝師','泡一杯茶，聞聞茶葉舒展前後的香氣。'],
 ['漁夫','翻開魚類圖鑑，認識一種家鄉的魚。'],
 ['燈光師','移動手電筒，讓影子變成一座山。'],
 ['漫畫家','把今天的趣事，畫成四格漫畫。'],
 ['鐘錶師','看著秒針走一圈，畫出最喜歡的錶面。'],
 ['列車長','挑一個陌生車站，查查沿途會經過哪裡。']
]
function extraGear(i,preview,skin){
 const p=path,o=oval,d=tone(18),a=tone(76),m=tone(48),w=tone(99)
 const brim=p('M66 121Q192 80 334 115L351 137Q181 112 51 144Z',a)
 const dome=p('M73 122C66 -9 325 -9 328 118Z',m)
 const badge=o(199,79,23,22,a,4)
 const peak=p('M82 111Q168 88 304 108Q239 152 53 147Z',d)
 const cap=p('M87 112Q11 51 114 42Q281 0 337 66Q352 97 305 114Z',m)+peak
 const top=[
 ()=>p('M126 121L119 80C54 72 83 2 148 34C161 -7 237 -3 249 35C308 3 349 77 278 86L271 120Z',w)+p('M164 105l-6 -40m72 35 8 -35M128 96Q200 80 273 94'),
 ()=>dome+brim+p('M172 43L200 28L230 43Q237 88 200 102Q164 88 172 43Z',a)+star(200,65),
 ()=>dome+p('M171 96L179 29Q200 16 221 29L231 96M111 99l13 -32M284 99l-12 -32',a)+brim,
 ()=>cap+p('M167 58h70v37h-70Z',w)+p('M167 58l35 23 35 -23'),
 ()=>cap.replace('fill="'+m+'"','fill="'+w+'"')+o(201,54,7,7,'none',4)+p('M201 62v30m-14 -22h28m-40 4q22 38 50 0'),
 ()=>dome+p('M82 107Q5 120 25 144Q41 158 202 123L326 120Q188 76 82 107Z',a)+o(200,32,12,7)+p('M200 34Q133 43 134 98M200 34Q263 43 266 99')+star(188,72),
 ()=>p('M198 69C111 -33 119 96 139 108L197 86Q294 164 272 35Q259 12 198 69Z',a)+p('M164 66l32 12 42 -9')+o(199,79,18,17,m,5)
 ]
 if(i<top.length)return top[i]()
 if(i===21)return dome+brim+p('M114 78l31 -29m17 22 31 -28m21 26 30 -19','none',12)+pair(p('M74 139L107 280','none',8))
 if(i===22)return p('M125 112L99 51L163 78L199 24L237 78L302 46L273 112Q197 87 125 112Z',a)+[99,199,302].map((x,n)=>o(x,[51,24,46][n],9,9,w,4)).join('')+star(199,72)
 if(i===29)return cap+badge+p('M177 82h44m-34 -13h25m-29 13 12 -23h11l10 23',w,4)

 const objects={
  7:()=>o(-18,22,13,13,w,5)+o(18,22,13,13,w,5)+p('M-9 12L25 -37Q34 -26 6 2L-27 -37Q-31 -21 9 12Z',a)+o(0,0,4),
  8:()=>p('M-3 6L0 -99L3 6Z',w,2.6)+p('M-5 3Q0 0 5 3L7 35Q0 43 -7 35Z',m,3)+p('M-5 9H5','none',2),
  9:()=>p('M-29 34Q-25 -29 31 -36Q35 -10 21 -5L9 -4L19 1Q2 25 -29 34Z',w)+p('M-36 41L15 -18'),
  10:()=>p('M-26 -30H26V30H-26Z',a)+p('M-33 -29h66M-33 29h66','none',9)+p('M-24 -15l48 8 -48 9 48 9 -48 5','none',3),
  11:()=>pair(p('M65 128Q49 80 66 24Q71 9 86 19L158 72Q110 81 65 128Z',m,7)+p('M78 94Q72 75 81 41L124 70Q100 74 78 94Z',w,4)),
  14:()=>o(-15,-12,20,20,a,5)+o(-16,-13,7)+p('M0 3l31 31m-19 -19 10 -10m0 20 9 -10','none',9),
  16:()=>o(-9,-17,15,18,w,4)+o(13,-17,14,18,w,4)+o(0,10,32,20,a,5)+p('M-7 -7V27M8 -7V27','none',8)+o(-21,7,3)+p('M32 10h9'),
  17:()=>p('M-10 -28C-37 -28 -29 -58 -12 -51C-8 -74 20 -65 13 -43L8 24C34 20 32 52 12 48C6 72 -24 61 -15 42C-40 42 -33 12 -13 21Z',w,4)+p('M-7 -18L-9 11','none',2),
  18:()=>p('M-14 0L-30 32L-20 39L9 7Z',d)+o(10,-13,23,23,a,5)+p('M-10 -22L22 4M-3 -30L29 -5','none',3),
  19:()=>p('M-35 -7H35V30H-35ZM-35 -9L29 -35L35 -22L-30 3Z',w)+p('M-20 -14l10 8m10 -16 10 8M17 -29l9 8M-23 13h46'),
  20:()=>p('M-35 24Q-49 -19 -24 -23H23Q45 -19 36 25Q29 39 14 15H-14Q-28 37 -35 24Z',w)+p('M-24 -5h15M-16 -13V3')+o(15,0,4)+o(24,-9,4),
  23:()=>p('M-17 -30H17C4 -6 43 -12 28 19L17 33H-17L-28 19C-43 -12 -4 -6 -17 -30Z',a)+p('M-28 7l12 9L0 7L16 16L29 7M-19 -29h38'),
  24:()=>o(25,2,15,12,'none',6)+p('M-33 -9H26Q22 41 -24 21ZM-34 30H31',w)+p('M-12 -18q-8 -7 1 -16M4 -18q-8 -7 1 -16','none',3),
  26:()=>p('M-11 -9V36Q0 42 11 36V-9Z',m,4)+p('M-12 -8L-22 -25V-43H22V-25L12 -8Z',a,4)+o(0,-43,22,7,w,4)+p('M-18 -26H18M-9 30H9','none',3)+o(0,3,5,6,w,2)+p('M-25 -57l-7 -9M0 -60v-13M25 -57l7 -9','none',3),
  27:()=>p('M-10 -44L0 -67L10 -44V41H-10Z',a,3.6)+p('M-10 -44L0 -67L10 -44L4 -40L-3 -44L-10 -40Z',w,3)+p('M-4 -56L0 -67L4 -56Z',d,2)+p('M-3 -40V24M-10 25H10M-10 31H10','none',3),
 }
 if(i===12)return dentist(preview)
 if(i===25)return fishing(preview,skin)
 if(i===28)return wristwatch(preview,skin)
 if(i===13)return rainShower(preview)
 if(i===15)return jewels(preview)
 const item=objects[i]()
 if(i===16){
   const hat=p('M82 111L104 48Q200 7 296 48L318 111Z',w,7)+p('M87 89Q200 54 313 89L318 106H82Z',m)+o(200,115,181,22,a,6)
   const veil=p('M43 128L53 308Q188 375 347 308L357 128',tone(89),5).replace('<path','<path fill-opacity=".12"')+
     Array.from({length:22},(_,n)=>p('M'+(54+n*14)+' 133v'+(176+32*Math.sin(n*Math.PI/21)),'none',1.6)).join('')+
     Array.from({length:12},(_,n)=>p('M52 '+(149+n*14)+'q148 '+(n*4)+' 296 0','none',1.4)).join('')
   const suit=p('M17 411Q48 340 124 332H276Q352 340 383 411',w,7)+p('M190 353V410H210V353',a)+p('M50 306Q200 372 350 306L329 342Q200 391 71 342Z',w,6)+group(item,'translate(282 371) scale(.62)')
   return (preview?'':suit)+'<g opacity=".38">'+veil+'</g>'+hat+(preview?group(item,'translate(200 218) scale(2)'):'')
 }
 if(preview||i===11)return item
 if([8,17,26,27].includes(i)){
   const tilt={8:-9,17:-9,26:-14,27:-8}[i]
   const tool=group(item,'translate(61 299) rotate('+tilt+') scale(1.46)')
   return p('M25 406L35 362Q13 311 57 305Q98 285 107 317L89 363L99 411',skin,6)+tool+
     p('M34 355C14 341 27 292 64 303Q87 310 71 325Q91 334 70 348Q56 363 34 355',skin,6)+
     p('M70 325L50 323M69 343L48 341','none',4)+p('M20 410L24 371Q62 389 97 368L113 410',w,6)
 }
 return carry(item,i,skin)
}

function extraHair(i){
 const h=tone(66),hi=tone(94)
 const lock=d=>path(d,h,7)
 const gleam=d=>path(d,hi,0)
 const knot=(x,y,r)=>oval(x,y,r,r*.94,h,7)+group(path('M-18 8Q-10 -24 19 -18','none',4)+gleam('M-34 4Q-34 -26 -7 -34Q-27 -22 -34 4'),'translate('+x+' '+y+')')
 const wave=lock('M71 153Q35 195 56 232Q71 250 40 270Q2 295 43 332Q54 345 25 369Q91 403 120 340L132 193Z')
 const braid=Array.from({length:4},(_,n)=>group(lock('M0 0Q-46 14 -2 49Q42 17 0 0Z')+path('M-14 16L9 37','none',4),'translate('+(78-n*4)+' '+(221+n*32)+')')).join('')+lock('M67 354Q43 368 51 385L85 377Z')
 const puff=(x,y,r)=>group(Array.from({length:9},(_,n)=>group(oval(0,-32,24,24,h,5),'rotate('+40*n+')')).join('')+oval(0,0,46,46,h)+gleam('M-38 -6Q-38 -41 0 -36Q-28 -27 -38 -6'),'translate('+x+' '+y+') scale('+r+')')
 const tail=lock('M262 108C300 22 378 75 363 145Q343 210 387 233Q308 257 289 179Z')
 const bob=lock('M60 171Q47 271 77 307Q211 347 329 296Q355 246 327 164Z')
 const straight=lock('M61 175L39 376L94 371L103 338L108 371H329L348 361L327 172Z')
 const side=lock('M306 188C377 238 323 276 379 321C324 383 267 327 270 253Z')
 const backs=[
 bob,tail,pair(braid),pair(puff(79,116,1)),straight,side,
 knot(222,65,52)+pair(braid),pair(wave),puff(198,158,2.62),pair(knot(74,270,47)),
 pair(oval(69,224,45,77,h,7)),pair(tail),wave+bob,knot(295,95,58)+side,
 pair(puff(77,282,1.12)),straight+pair(knot(118,76,44)),pair(side),knot(317,189,67),
 pair(wave)+knot(210,62,49),bob+pair(braid)]
 const outline='M56 202C32 6 344 -6 331 206Q306 171 277 191'
 const crown=path(outline+'L96 181Q74 181 56 202Z',h,0)+path(outline+'M96 181Q74 181 56 202','none',7)
 const bangs=[
 'L270 149H119L112 121L105 149H93L90 182',
 'Q216 146 165 95Q155 167 90 182',
 'Q245 168 226 132Q201 171 177 129Q135 181 90 182',
 'Q294 125 247 143Q224 91 190 132Q143 100 133 143Q81 124 90 182',
 'L254 136L234 158L219 121L202 155L102 154L90 182',
 'Q280 129 219 124Q177 125 137 158L153 126Q111 165 90 182',
 'Q264 112 188 105Q109 110 90 182',
 'Q240 181 251 139Q166 186 123 133Q142 171 90 182',
 'Q309 138 257 151Q253 94 205 127Q167 82 139 136Q78 111 90 182',
 'Q237 158 215 103Q168 161 90 182',
 'Q242 160 235 120L217 143L201 107L173 148L157 111L130 143L115 123L90 182',
 'Q279 120 249 115Q238 162 184 157L196 130Q142 182 90 182',
 'Q241 114 129 103Q155 141 90 182',
 'Q231 181 194 126Q185 171 140 145Q107 164 90 182',
 'Q241 177 226 114Q194 158 162 115Q132 167 90 182',
 'L251 144H192L167 112L161 147H104L90 182',
 'Q241 125 211 127Q164 173 135 128Q112 171 90 182',
 'Q241 157 229 104Q196 131 170 106Q126 163 90 182',
 'Q221 180 194 95C183 162 106 194 117 142Q102 171 90 182',
 'Q275 147 236 119L245 148Q170 143 148 106Q129 153 90 182']
 const fringe=path('M90 182Q77 101 167 81Q261 66 290 187'+bangs[i],h,0)+path('M290 187'+bangs[i],'none',7)
 const detail=gleam('M79 153Q87 102 143 87Q101 109 79 153M268 95Q311 118 311 160Q302 128 268 95')
 const strands=i===6||i===17?path('M106 132Q133 85 189 76M260 131Q245 97 214 85','none',3):''
 return [backs[i]+crown,fringe+detail+strands]
}

function hands(skin){
 const palm=path('M35 412L43 363Q55 343 69 349Q82 318 99 330Q111 337 101 358Q111 374 88 395L84 412',skin,6)
 return pair(palm+path('M69 349Q60 358 60 372','none',4))
}
function openBook(preview,skin){
 const p=path,w=tone(99),a=tone(77),d=tone(32)
 const cover=p('M76 310Q139 292 200 325Q257 292 324 310L315 394Q250 385 207 405H193Q140 385 85 394Z',d,6)
 const pages=pair(p('M200 326Q149 285 84 302L94 382Q154 373 200 397Z',a,4)+
 p('M200 326Q156 279 94 293L102 371Q154 362 200 397Z',w,4)+
 p('M114 313Q151 309 182 330M116 329Q151 325 183 346M118 346Q143 343 163 353','none',3))
 const ribbon=p('M255 296L259 340L270 331L283 337L278 291Z',d,3)
 return cover+pages+ribbon+(preview?'':hands(skin))
}
function camera(preview){
 const p=path,o=oval,w=tone(98),d=tone(22),m=tone(54),a=tone(80)
 const strap=pair(p('M154 324Q112 326 96 369L111 371','none',12)+p('M154 324Q112 326 96 369L111 371','none',4).replace('<path','<path stroke="'+a+'"'))
 const body=p('M111 325H134V315H156V325H177L186 307H234L246 325H283Q296 325 296 338V388Q296 399 284 399H113Q102 399 102 386V338Q102 325 111 325Z',a,6)+
 p('M104 348H294V390H104Z',m,4)+p('M111 349H145V390H111Z',d,3)+p('M194 316H224V325H194Z',w,3)+o(271,337,5)
 const lens=o(210,364,40,40,w,5)+o(210,364,32,32,m,4)+o(210,364,25,25,d)+o(201,354,8,7,w)+o(219,373,4,4,w)
 return (preview?'':strap)+body+lens
}
function nurseCap(){
 const p=path,w=tone(99),a=tone(79),m=tone(45)
 return group(p('M-85 15L-95 -23L-66 -34H66L95 -23L85 15L60 42H-60Z',a,6)+
 p('M-93 -23Q0 -58 93 -23L63 40Q0 22 -63 40Z',w,6)+
 p('M-74 17Q0 -1 74 17L66 32Q0 15 -66 32Z',m,3)+
 path('M-8 -33H8V-20H22V-5H8V9H-8V-5H-22V-20H-8Z',tone(20),2),'translate(221 76) rotate(8)')
}
function carry(item,i,skin){
 const p=path,w=tone(98)
 if(i===20){
   const pad=p('M86 385Q98 301 143 306L169 311H231L257 306Q302 301 314 385Q316 414 283 404L239 369H161L117 404Q84 414 86 385Z',w,6)+
     p('M120 335H152M136 319V351','none',9)+oval(246,335,7)+oval(265,321,7)+oval(282,336,7)+oval(265,351,7)+
     pair(oval(173,350,11,11,tone(56),4))+p('M193 327H207')
   return pad+hands(skin)
 }
 if(i===18)return group(item,'translate(77 310) rotate(-10) scale(1.65)')+p('M37 410L34 359C19 325 59 302 78 326Q105 319 97 345L73 375L79 409',skin,6)+p('M76 327l-17 22','none',4)
 const size=i===23?1.68:i===24?1.8:1.48
 const angle=i===7?8:[9,14].includes(i)?-15:0
 const forearm=p('M29 414Q44 387 38 363C27 345 30 328 44 327L99 338Q131 315 137 337Q144 362 101 381L108 414',skin,6)
 const thumb=p('M36 354C20 338 41 312 60 320Q78 329 66 353Q58 365 48 367',skin,6)
 return forearm+group(item,'translate(80 315) rotate('+angle+') scale('+size+')')+thumb+
 p('M24 408L25 380Q60 397 103 376L121 410',w,6)
}

// Tools are drawn between the palm and curled fingers.
function grip(tool,skin){
 return path('M-29 102L-24 44C-50 13 -35 -14 -12 -17Q22 -39 33 -12Q42 9 23 46L32 102',skin,6)+tool+
 path('M-27 31C-49 1 -26 -27 2 -19Q18 -14 10 -2Q25 8 13 19Q22 32 1 39L-15 40',skin,6)+
 path('M10 -2L-10 -5M13 19L-7 15','none',4)+
 path('M-46 104L-39 53Q-3 65 37 51L47 104',tone(98),6)
}
function dentist(preview){
 const p=path,o=oval,w=tone(99),a=tone(75),m=tone(48)
 const mirror=p('M-4 -79V-115H4V-79Z',m,4)+p('M-9 38V-69L-5 -86H5L9 -69V38Z',a)+
 p('M-8 -60H8M-8 -50H8M-8 -40H8','none',3)+o(0,-138,29,32,w,5)+o(0,-138,22,25,a,3)+
 p('M-15 -135L2 -152M-8 -126L11 -145','none',4).replace('<path','<path stroke="'+w+'"')
 const scaler=p('M-1 -108L1 -134Q2 -146 -14 -149Q-29 -151 -29 -166','none',5)+
 p('M-7 -77L-4 -124H5L8 -77Z',m,4)+p('M-11 38L-13 -65L-8 -88H9L14 -65L11 38Z',w)+
 p('M-13 -66H14V-45H-13Z',a,4)+o(0,-31,4)
 if(preview)return group(mirror,'translate(-33 0) rotate(-10)')+group(scaler,'translate(33 0) rotate(13)')
 return group(grip(group(mirror,'rotate(-8)'),w),'translate(63 326)')+
 group(grip(group(scaler,'rotate(-4)'),w),'translate(343 326) scale(-1 1)')
}
function fishing(preview,skin){
 const p=path,o=oval,w=tone(99),a=tone(74),m=tone(43)
 const rod=p('M-4 -35Q-87 -401 304 -271Q-72 -391 6 -35Z',m,4)+
 p('M-16 -76L0 -78L15 34L-2 36Z',a)+p('M-15 -61L2 -63M-11 -43L5 -45','none',4)+
 o(15,-56,16,16,w,5)+o(15,-56,7)+p('M16 -56L35 -40h7')+
 p('M304 -271V-101q0 16 -10 11','none',3)+o(304,-269,5,5,w,3)
 const fish=p('M0 -47Q-49 -9 -4 37L-25 60Q-6 63 0 51Q12 64 27 57L5 36Q28 24 26 -11Q22 -34 0 -47Z',a)+
 p('M-19 -6Q1 6 25 -12M-1 4L8 17L11 5M-10 15l6 7','none',4)+o(-3,-23,9,9,w,3)+o(-5,-24,4)
 if(preview)return group(rod,'translate(0 85) scale(.56)')+group(fish,'translate(170 80) rotate(-10) scale(1.25)')
 return group(grip(rod,skin),'translate(62 333)')+group(fish,'translate(359 290) rotate(-7)')
}
function wristwatch(preview,skin){
 const p=path,o=oval,w=tone(99),a=tone(73),m=tone(39)
 const ticks=Array.from({length:12},(_,i)=>group(p('M0 -23V-19','none',3),'rotate('+30*i+')')).join('')
 const face=o(0,0,34,34,a,5)+o(0,0,27,27,w,3)+ticks+p('M-10 -8L0 0L13 -12','none',4)+o(0,0,3)
 if(preview)return p('M-19 -53H19L22 -22V22L19 54H-19L-22 22V-22Z',m)+
 p('M-18 -42H18M-18 43H18M34 -5H39V5H34','none',4)+face
 const arm=p('M-38 107Q-30 38 -29 -31C-32 -46 -45 -54 -43 -84Q-42 -99 -28 -98Q-22 -112 -8 -106Q4 -117 15 -105Q31 -107 34 -91L37 -71Q49 -74 47 -60Q44 -43 28 -30Q28 33 38 107',skin,6)+
 p('M-28 -98l-1 12M-8 -106v14M15 -105l1 13M37 -71l-4 10','none',4)
 const band=p('M-31 -14Q-3 -10 30 -14L32 13Q3 19 -32 13Z',m,5)
 const dial=group(face,'scale(.61)')
 const cuff=p('M-49 110L-42 42Q0 53 42 42L53 110',w,6)+p('M-41 59Q0 70 43 59','none',3)
 return group(arm+band+dial+cuff,'translate(70 311) rotate(-8)')
}

function rainShower(preview){
 const p=path,w=tone(99),water=tone(81)
 const cloud=p('M-83 21C-117 18 -107 -21 -77 -15Q-64 -44 -37 -26C-24 -64 33 -61 41 -25Q70 -39 78 -11C111 -13 110 22 83 22Z',tone(53),6)+
 p('M-86 7Q-92 -6 -77 -7M-26 -27Q-15 -43 6 -40','none',4).replace('<path','<path stroke="'+w+'"')
 const drop=(x,y,s=1)=>group(p('M0 -16C-3 -6 -10 1 -10 7A10 10 0 0 0 10 7Q10 1 0 -16Z',water,3.8)+oval(-3,7,2.5,4,w),'translate('+x+' '+y+') rotate(12) scale('+s+')')
 if(preview)return cloud+drop(-61,54)+drop(0,54)+drop(61,54)+p('M-25 41l-9 27M37 41l-9 27')
 const rain=[[42,62],[86,64],[128,79],[180,74],[221,88],[298,75],[349,51],[380,126],[54,142],[312,156],[18,204],[367,229],[45,289],[329,302],[143,107],[253,95]]
 const streaks=rain.map(([x,y],i)=>{
   const line='M'+x+' '+y+'l-7 '+(i%2?21:27)
   return p(line,'none',6)+p(line,'none',2.5).replace('<path','<path stroke="'+w+'"')
 }).join('')
 return group(cloud,'translate(78 45) scale(.66)')+streaks+
 drop(78,110,.8)+drop(161,132,.85)+drop(265,140)+drop(326,197,.85)+drop(109,253,.66)+drop(247,234,.72)+drop(38,251)+drop(361,98)+drop(350,265)+drop(197,308,.63)+
 p('M125 94l-13 -7m9 15 -16 2M253 87l12 -11m-4 20 16 -3','none',4)
}

function jewels(preview){
 const p=path,o=oval,w=tone(99),m=tone(53),a=tone(80)
 const gem=p('M0 -26L21 -6L0 28L-21 -6Z',m,3.8)+p('M0 -25L8 -5L0 26L-8 -5Z',a,2.3)+p('M-19 -6H19M-15 -9L-3 -20L-7 -9Z',w,2)
 const stone=(x,y,s,angle=0)=>group(gem,'translate('+x+' '+y+') rotate('+angle+') scale('+s+')')
 const pearls=Array.from({length:15},(_,i)=>{
   const t=(i-7)/7
   return o(205+66*t,353-23*t*t,5,5,w,2.6)
 }).join('')
 const chain=p('M127 334Q205 400 283 334M137 329Q205 377 273 329','none',4)+pearls+
 [139,160,181,229,250,271].map(x=>stone(x,372-(x-205)**2*.006,Math.abs(x-205)>40?.48:.6,(205-x)*.45)).join('')+
 stone(205,372,.91)+star(223,377,.55)
 if(preview)return chain
 const comb=p('M-41 4Q0 21 41 4Q0 45 -41 4Z',a,4)+stone(-24,0,.62,-42)+stone(24,0,.62,42)+stone(0,-9,1.03)+
 [-24,-12,0,12,24].map(x=>o(x,21-x*x*.012,5,5,w,2.6)).join('')+star(36,-22,.78)+star(-37,-17,.53)
 return chain+group(comb,'translate(269 112) rotate(22)')+o(296,252,6,6,w,3)+stone(296,275,.59)
}
