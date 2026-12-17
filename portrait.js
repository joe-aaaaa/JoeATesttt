const jobs='畫家 工程師 麵包師 潛水員 DJ 冰淇淋師 花藝師 醫生 護理師 探險家 書店店員 化學家 天文學家 攝影師 魔術師 飛行員 咖啡師 甜點師 園藝師 太空人'.split(' ')
jobs.push(...moreJobs.map(entry=>entry[0]))
const counts=[5,30,30,30,30,30,30]
const labels='膚色 眼睛 鼻子 眉毛 腮紅 嘴巴 髮型'.split(' ')
let choices=[0,0,0,0,0,0,0],job=0,hue=215,sat=68,light=0,stage=0
const tone=l=>`hsl(${hue},${stage>=3?sat:0}%,${Math.min(100,Math.max(3,l+light))}%)`
const path=(d,f='none',w=5)=>`<path d="${d}" fill="${f}" stroke-width="${w}"/>`
const oval=(x,y,r,t=r,f=tone(12),w=0)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${t}" fill="${f}" stroke-width="${w}"/>`
const group=(s,tr='')=>`<g transform="${tr}" stroke="${tone(12)}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`
const pair=s=>s+group(s,'translate(400 0) scale(-1 1)')
const star=(x,y,r=1)=>group(path('M0 -17Q2 -2 13 0Q2 2 0 17Q-2 2 -13 0Q-2 -2 0 -17Z',tone(100),3),`translate(${x} ${y}) scale(${r})`)
function part(k,i){
 if(i>=10)return extraFeature(k,i-10)
 const ink=tone(12),white=tone(100),skin=tone([96,82,69,55,40][i]),pink=tone(72)
 const eye=oval(157,211,16,20,white,3)+oval(154,212,13,18)+path('M155 193l3 9 -4 6 10 -6Z',white,0)
 switch(k){
 case 0:return oval(94,221,31,32,skin,7)+path('M80 213q12 6 14 21','none',5)+
 path('M94 164C103 77 279 81 281 186C333 173 339 260 282 266Q255 269 255 335Q218 359 159 335L158 304C98 295 83 264 90 227Q94 194 94 164Z',skin,7)+
 path('M160 304Q186 309 213 295Q174 314 163 331Z',tone([83,70,57,44,29][i]),0)+
 path('M120 292Q173 317 218 293Q192 317 147 306Z',ink,1)+
 path('M301 207C276 216 269 249 287 249C299 249 301 232 292 225Q295 243 285 240Q279 230 301 207Z',ink,2)
 case 1:if(i===0){
 const glance=oval(157,211,12.5,16,white,3.8)+oval(155,211.5,10.5,13)+path('M160 198L156 207L165 202Z',white,0)
 return glance+group(glance,'translate(86 0)')
 }
 return i===4?eye+path('M227 213q14 -14 30 0'):pair([eye,oval(157,210,6),path('M141 215q17 -24 32 0'),path('M141 208q15 18 31 0'),'',oval(157,211,8,14),path('M140 205h33')+oval(157,210,6,8),path('M139 195l28 16 -28 12'),oval(157,211,15,15,white,4)+oval(162,211,8),path('M134 198q4 8 14 6q14 -5 24 4')+oval(155,211,7,10)][i])
 case 2:return [oval(200,231,8,6,ink)+oval(202,229,3,2,white),path('M202 215l-7 19h10'),path('M199 216q10 18 -2 20'),oval(200,230,4),path('M191 230q9 11 18 0'),pair(oval(194,231,3)),path('M194 235q5 -14 12 0'),oval(200,230,10,7,'none',4),path('M199 218v14l5 3'),path('M191 227h18l-9 9Z',ink,3)][i]
 case 3:return pair([path('M139 182q9 -7 19 -5m9 0l2 1'),path('M143 180h24'),oval(155,179,13,6),path('M139 174l29 10'),path('M142 184l26 -10'),oval(158,181,5),path('M139 184q14 -19 32 0'),path('M145 177q12 10 23 0'),path('M139 182l6 -7 5 6 7 -6 6 7'),path('M138 181q20 -16 33 0Z',ink)][i])
 case 4:if(!i)return path('M92 233Q130 249 132 296Q94 279 92 233M197 300Q215 241 268 233Q253 272 197 300',pink,0)+
 path('M92 231Q137 246 135 298Q126 256 92 231M193 301Q203 242 269 232Q216 250 193 301',ink,3)+
 path('M112 224l-4 3m11 2 -2 3m86 -9 5 3m-14 2 3 3','none',4)
 return pair([path('M98 245Q146 248 152 304Q109 289 98 245',pink,0)+path('M99 245Q143 248 152 303')+path('M127 231l-4 3m13 2 -2 3','none',4),oval(131,252,22,13,pink),oval(130,253,17,17,pink),path('M115 255l6 -10m5 10 6 -10m5 10 6 -10','none',3),oval(120,249,3)+oval(132,245,3)+oval(141,254,3),star(130,251,.85),path('M130 265Q99 244 120 241Q126 240 130 247Q141 232 146 248Q147 255 130 265',pink,2),oval(132,252,24,7,pink),oval(127,253,20,12,pink)+oval(120,250,3,2,white)+oval(130,250,3,2,white),''][i])
 case 5:return [path('M182 254q18 16 36 -2m-21 19h5'),path('M183 261q16 -17 33 0'),oval(200,258,8,10),path('M182 253q10 17 18 0q9 17 18 0'),path('M183 254h34q-17 34 -34 0Z',white),path('M184 258h32'),path('M187 257q9 -12 14 0t14 0'),path('M193 249q19 4 3 10q15 5 -3 9'),path('M180 252q17 18 32 0l7 7'),oval(200,257,14,6)][i]
 }
}
function hair(i){
 if(i>=10)return extraHair(i-10)
 const h=tone(67),hi=tone(94),ink=tone(12)
 if(i===0){
 const back=path('M20 356C52 344 31 318 48 299C65 282 32 270 51 249C68 230 39 224 53 193C60 172 47 126 93 88C151 37 284 40 330 123C365 182 330 213 364 248C385 272 351 294 382 338Q349 395 298 401H93Q40 392 20 356Z',h,8)+
 path('M248 185Q367 215 300 300Q275 325 298 360L135 358L110 195Z',tone(52),0)+
 path('M64 249Q43 271 70 278Q57 269 64 249M340 289Q378 269 350 237Q360 268 340 289',hi,0)
 const front=path('M137 79C59 97 67 199 136 163Q155 184 171 159C197 189 243 134 252 161Q263 210 300 189Q272 118 224 92Z',h,0)+
 path('M138 77C61 94 63 201 137 166Q155 185 171 162C199 190 242 137 249 162Q264 212 301 187C268 200 269 157 253 151C229 139 201 184 171 154Q157 176 143 159Q133 149 147 131Q126 139 131 160C81 180 67 110 138 77Z',ink,2)+
 path('M170 72Q153 32 202 23Q169 40 170 72Z',ink,3)+
 path('M98 112Q79 153 121 151Q92 147 98 112M146 151Q150 166 164 155Q151 158 146 151M182 153Q195 167 207 153Q195 159 182 153M289 101Q327 129 320 167Q317 131 289 101',hi,0)
 return [back,front]
 }
 const cap=oval(200,179,135,116,h,6)
 const long=path('M66 173Q58 261 35 306Q21 349 58 377H346Q383 355 361 306Q337 263 334 173',h,6)
 const bun=pair(oval(95,117,54,54,h,6)+path('M61 118q1 -22 22 -30',hi,0))
 const bob=path('M66 175L47 310Q203 359 353 310L334 175',h,6)
 const wave=pair(path('M66 172C32 211 79 239 42 268S48 313 23 349Q32 392 126 373L136 182',h,6))
 const fringe=['Q82 185 147 157Q172 170 193 146Q223 181 276 142Q284 193 321 191','L99 151H178L186 130L190 151H295L321 191','Q175 184 196 104Q235 171 321 191','Q124 218 145 141Q187 191 207 135Q256 188 274 144Q291 195 321 191','Q249 164 251 101Q264 160 321 191','Q117 173 132 113L145 158L187 126L210 155L252 119L291 162L321 191','Q98 170 112 124Q170 148 198 98Q225 148 286 122L321 191','Q149 149 186 115Q206 151 259 147L263 122L321 191','Q95 109 131 148T181 136Q219 186 249 141Q299 176 321 191','Q150 180 227 96Q218 132 197 149Q276 143 321 191'][i]
 const back=([0,4,8].includes(i)?path("M95 190H305V348H95Z",h,0):"")+[wave,bob,bun,'',long,'',oval(200,75,57,50,h,6),pair(oval(80,297,43,85,h,6)),bun+wave,bob][i]+cap
 const front=path('M79 191'+fringe+'C328 34 68 34 79 191',h,6)+path('M185 76Q174 36 216 29Q190 45 185 76',tone(12),1)+path('M102 139Q99 108 144 93Q115 110 102 139M295 116Q314 137 308 159Z',hi,0)
 return [back,group(front,'translate(-1 7) scale(.94 .93)')]
}
function gear(i,preview=false,skin=tone(96)){
 if(i>=20)return extraGear(i-20,preview,skin)
 const d=tone(19),m=tone(50),w=tone(99),a=tone(78),p=path,o=oval
 const flower=group(p('M0 -14C-28 -53 -48 -4 -21 2C-48 25 -8 43 0 21C23 50 46 12 22 4C51 -22 11 -45 0 -14Z',w)+o(1,3,9,9,m,4),'translate(273 112) rotate(15)')
 const rim=p('M64 115Q200 77 336 115L361 145Q200 124 39 145Z',a)
 const hat=p('M65 116L103 39Q200 16 297 39L335 116Z',a)+rim
 const lens=pair(o(155,210,39,38,'none',6)+p('M115 203L89 199'))+p('M194 208q6 -6 12 0')
 const mask=p('M200 170C137 170 101 157 106 211S170 262 186 233Q200 207 214 233C233 265 290 258 294 211S268 169 200 170Z','none',8)+pair(p('M121 200l14 -15',w,4))
 return [
 group(p('M-87 17C-108 -51 75 -70 94 0Q107 52 59 42Q0 32 -66 44Q-85 45 -87 17Z',m,6)+p('M-1 -34l4 -24h17l-9 25Z',m)+p('M-68 4q9 -28 57 -28q-38 6 -57 28',w,0)+p('M-75 28q65 -12 153 -2','none',4),'translate(265 80) rotate(18) scale(.86)'),
 lens,
 group(p('M-80 39C-138 9 -88 -64 -45 -38Q-10 -60 29 -39C99 -61 134 35 66 43Z',a,6)+[-46,0,46].map(x=>group(p('M0 -35q-22 30 -4 38l17 -38',w,4),'translate('+x+' 0)')).join(''),'translate(248 75) rotate(16)'),
 mask+p('M51 91V229Q51 262 84 262H191','none',26)+p('M51 91V229Q51 262 84 262H191', 'none',15).replace('<path','<path stroke="'+a+'"')+o(51,88,11,6,w,4),
 p('M55 221C25 -7 376 -7 345 221','none',24)+p('M55 221C25 -7 376 -7 345 221','none',12).replace('<path','<path stroke="'+a+'"')+pair(o(75,226,35,58,a,7)+o(64,226,15,35,m,4)),
 p('M232 68L330 9L311 102Z',a)+p('M264 51l49 12m-16 -30 21 6m-39 5 15 41')+p('M186 89C185 30 310 40 326 104Q344 142 315 131Q302 122 300 152Q288 178 274 144Q274 103 243 117Q224 128 220 109Q220 96 203 102Q183 109 186 89Z',w),
 flower+p('M303 133q29 -9 32 16q-23 6 -32 -16',a),
 p('M145 316C93 356 116 381 155 380Q205 374 169 322M155 380v23M249 316q50 23 32 54','none',9)+o(278,371,21,21,w,6)+o(278,371,10),
 nurseCap(),
 hat+p('M85 78Q200 53 315 78L332 111Q200 80 68 111Z',m)+star(200,83),
 openBook(preview,skin),
 pair(p('M90 196h17M111 175h73q9 0 7 15l-5 40q-5 16 -35 16t-39 -15l-8 -41q-2 -15 7 -15Z','none',7)+p('M121 203l13 -16',w))+p('M192 195h16'),
 group(p('M0 0h48v-13h54v-12h61v65h-61V28H48V16H0Z',a)+p('M53 -9v33m54 -44v55M77 31L42 96m35 -65 19 83'),'translate(214 368) rotate(-27)')+star(333,265),
 camera(preview),
 p('M121 16H279L260 117H140Z',d)+p('M139 79h122v26H139Z',a)+o(200,112,130,14,d,5)+star(223,61),
 p('M64 103Q41 63 88 50Q200 1 312 50Q359 63 336 103Z',a)+p('M64 103Q200 79 336 103Q300 168 200 131Q98 168 64 103',d)+star(200,65,1.35),
 group(o(0,0,24,34,m,5)+p('M7 -30C-24 -2 18 5 -8 30'),'translate(285 110) rotate(40)')+(preview?'':(
   p('M143 328Q125 329 116 337Q100 375 94 412H306Q304 372 290 334Q277 326 262 325Q275 354 271 365Q202 377 129 362Q131 345 143 328Z',m,6)+
   p('M126 338Q116 357 111 384M274 334Q284 355 286 381', 'none',2)+
   o(115,367,5,5,a,3)+o(283,369,5,5,a,3)+
   p('M158 384Q192 390 226 385L224 416H159Z',a,4)+
   p('M238 387q7 6 6 16M139 379l-5 13','none',3)
 )),
 p('M110 101L118 57H282L291 101Z',a)+p('M114 77Q81 50 135 44Q170 18 207 42Q254 19 281 46Q312 79 278 79Q245 104 221 73Q197 105 166 76Q136 100 114 77Z',w)+o(208,32,17,17,m,4)+p('M209 17q4 -11 16 -12'),
 hat+o(200,120,185,23,a,5)+flower,
 o(200,195,180,179,'none',21)+o(200,195,180,179,'none',10).replace('<ellipse','<ellipse stroke="'+w+'"')+pair(o(27,212,19,47,w,5))+p('M54 150q10 -45 52 -70',w,0)+p('M98 328Q200 368 302 328L312 367Q200 406 88 367Z',w)
 ][i]
}
function feature(k,i){
 const shape=part(k,i)
 if(k===0 || (k===4 && !i))return shape
 const offsets=['','translate(1 -7) scale(.8 1)','translate(-39 -10)','translate(1 -1) scale(.8 1)','translate(-6 2) scale(.9 1)','translate(-39 -10)']
 return group(shape,offsets[k])
}
function portrait(c=choices,j=job){
 const [back,front]=hair(c[6])
 const shirt=path('M15 420Q52 345 156 325Q142 352 221 348Q268 345 257 323Q358 340 394 420',tone(96),7)+
 Array.from({length:7},(_,r)=>Array.from({length:29},(_,c)=>{
 const x=34+12*c+(r%2)*6,y=332+11*r
 return y>328+.0027*(x-205)**2 && (x<148||x>264||y>355)?oval(x,y,3.6,3.6,tone(65)):''
 }).join('')).join('')+path('M96 408q2 -17 9 -27m201 27q0 -20 -6 -29','none',6)
 const face=part(0,c[0])+front
 const features=[4,3,1,2,5].map(k=>feature(k,c[k])).join('')
 const fit={1:'translate(-5 -5) scale(.83 1)',3:'translate(-6 -7) scale(.84 1)',11:'translate(-6 -7) scale(.84 1)',4:'translate(-7 -5) scale(.98 1)'}
 return group(back+face+shirt+features+(j<0?'':group(gear(j,false,tone([96,82,69,55,40][c[0]])),fit[j])))
}
function scene(){
 return path('M0 0H400V400H0Z',tone(84),0)+Array.from({length:50},(_,i)=>`<path d="M${i*8} 0v400" stroke="${tone(91)}" stroke-width="2"/>`).join('')+group(star(49,97,1.35)+star(83,53,.75)+star(356,179,.9)+star(334,49,.6))+portrait(choices,stage===1?-1:job)
}
