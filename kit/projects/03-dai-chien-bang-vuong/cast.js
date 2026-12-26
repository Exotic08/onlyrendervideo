// Project units are metres. Screen space uses the V3 1280 x 720 stage.
const script11 = require('../story.json'), roster11 = require('../roster.json')
const colorMix11=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),f)).toString(16).padStart(2,'0')).join('')
const class11 = Object.fromEntries([roster11.teacher,...roster11.students].map(row=>{
 const a=row.appearance,id=row.stt||0,col=a.coatColor||a.outfitColor
 return [id,{...a,id,col,scarf:a.scarfColor,mid:colorMix11(col,ink,.22),dark:colorMix11(col,ink,.55),
 lit:colorMix11(col,'#fff0d7',.36),name:row.shortName||row.name,team:row.team||0,
 hair:a.hairColor||['#402345','#402038','#281b46','#352449','#53293a'][id%5]}]
}))
function winterCoat(o,d){
 const a=o.costume
 path('M-48 11 Q-36 -18 19 -9 Q55 -3 49 29 Q49 63 59 105 Q5 122 -57 104 Q-42 33 -48 11Z',lg(-54,40,48,20,a.dark,a.col,a.col,a.lit),ink,3.5)
 path('M-46 10 Q10 -3 49 18 L46 42 Q0 52 -44 37Z',vg(0,51,'#26104a83','#26003500'),null)
 path('M-54 92 Q-31 73 -15 77 Q-40 82 -54 92 M51 85 Q35 77 14 85 Q32 72 51 85',a.mid,null)
 path('M-56 97 Q-8 108 57 97 L61 109 Q0 121 -58 110Z',a.dark,ink,3)
 const u=24*d
 line([u,23,u+2,101],a.dark,3);line([u+3,28,u+5,95],'#ffffff88',1.7)
 for(let i=0;i<3;i++)oval(u+1,47+19*i,4,4,'#ffeb99',ink,1.3)
 star(-26+u*.6,58,13,a.scarf,ink,1.8)
 if(!o.bare){
   save(-30,19,1,.16+.085*sin(5*t+a.id)+.17*(o.run||0))
   path('M-16 -1 L17 -4 Q8 28 14 53 L-13 57 Q-20 31 -16 -1Z',lg(-17,4,14,10,a.scarf,colorMix11(a.scarf,ink,.24)),ink,3.4)
   for(let y of [38,45])line([-12,y+3,11,y],wht,2.6)
   for(let x=-10;x<14;x+=6)line([x,57,x-1,63],ink,2)
   end()
   path('M-58 -5 Q-2 12 53 -6 Q65 4 54 26 Q9 42 -52 28 Q-67 15 -58 -5Z',vg(-5,35,a.scarf,a.scarf,colorMix11(a.scarf,ink,.36)),ink,3.8)
   path('M-44 15 Q-2 29 41 14',null,'#ffffff90',3)
 }
}
function winterHead(o,d,rotation,shadow){
 const a=o.costume,style=a.hairStyle,id=a.id,h=a.hair,back=/long|half|shoulder|bob/.test(style)
 save(0,0,1,rotation)
 if(back)path('M-79 0 Q-86 49 -94 66 Q-71 80 -46 78 L63 75 Q91 74 93 61 Q81 46 81 -3Z',lg(-90,0,95,15,h,ink,h),ink,4)
 if(style==='ponytail'||style==='half_up'){
  save(-64,-30,1,.16+.15*sin(6*t+id)+.14*(o.run||0))
  path('M0 4 Q-48 -25 -44 29 Q-40 63 -59 64 Q-11 94 -4 39Z',vg(-5,74,h,ink),ink,4)
  oval(-7,2,13,12,a.scarf,ink,3);end()
 }
 if(!id||style==='twin_buns')for(let s of !id?[-1]:[-1,1]){
   oval(s*55,-61,34,32,rg(s*58,-74,43,'#865752',h,ink),ink,4)
   path(s<0?'M-82 -54 Q-72 -29 -39 -37':'M82 -54 Q72 -29 39 -37',null,a.scarf,8)
 }
 if(shadow){oval(0,0,83,86,ink);end();return}
 face(d,o.expr,0,false,o.sweat||0,o.open||0)
 const sheen=vg(-91,-15,colorMix11(h,'#db9073',.31),h,h)
 if(/curly/.test(style)){
  for(let i=0;i<7;i++){let u=(i-3)*.405;oval(69*sin(u),-68*cos(u)-8,22,19,sheen,ink,3)}
 }else{
  let spiky=/spiky|messy|hero/.test(style),clean=/neat|clean|side|cool/.test(style)
  let top=spiky?'M-82 -5 L-88 -49 L-63 -44 L-69 -83 L-36 -70 L-28 -103 L-3 -83 L31 -99 L35 -79 L68 -79 L64 -57 L89 -50 L81 -4':'M-83 3 Q-85 -70 -32 -80 Q22 -100 64 -58 Q85 -37 82 4'
  path(top+(!id?' Q68 -28 42 -54 Q-10 -32 -63 -39 L-82 4Z':clean?' Q62 -11 49 -54 Q-5 -29 -59 -43 Q-69 -8 -83 3Z':back?' Q63 -13 59 -51 Q35 -34 14 -38 L16 -54 Q-25 -30 -60 -41 L-78 19Z':' L58 -41 L33 -32 L31 -49 L-5 -36 L-2 -51 L-45 -31 L-54 -46Z'),sheen,ink,3.5)
  path('M-56 -54 Q-32 -79 15 -73 Q-26 -68 -56 -54','#ffe1c140',null)
 }
 if(id===0||a.team===1&&id%2===0||style==='twin_buns'||a.team===4&&id%2){
  star(-63,-40,14,a.scarf,ink,2);oval(-65,-42,3,3,wht)
 }else{
  const edge=colorMix11(a.col,'#ffeed9',.29)
  path('M-78 -37 Q-22 -76 74 -42 L79 -29 Q-14 -58 -82 -24Z',edge,ink,3)
  line([-61,-40,-48,-44,-36,-47],a.scarf,3)
 }
 // Match the base V3 face transform, keeping all features inside the head.
 save(d*43,2,1-.34*d*d,0,1)
 if(a.glasses){
   for(const x of [-33,33]){
     box(x-25,-14,50,37,'#55adff20',ink,4,13)
     line([x-15,0,x-8,-8],'#88dcfc',3);line([x-11,4,x-2,-7],'white',2)
     if(abs(sin(t*2.4+id))<.11)spark(x+20,-11,10)
   }
   line([-8,-3,0,-5,8,-3],ink,4)
 }
 if(a.mask){
   line([-45,24,-77,3, -46,38],'#493469',3)
   path('M-46 20 Q-3 11 42 20 L40 40 Q4 66 -42 43Z',vg(15,45,'#a4eeff','#62a4df'),ink,3)
   line([-34,31,-1,33,32,29],wht,2)
 }
 end();end()
}
// Foot tracks are solved in world space, including the first and last planted step.
function walk11(id,start,end,n,from,to,time=t){
 let k=class11[id].heightScale,sgn=Math.sign(to-from),h=n*lin(start,end,time),i=min(n-1,Math.floor(h)),p=h-i
 let stride=abs(to-from)/n,station=h-.075*sin(T*h),x=from+sgn*stride*station
 let feet=[0,1].map(j=>{
  let move=(i+j)%2===1,pt=i+.5+(move?2*ease(p)-1:0),rise=move?sin(Math.PI*p):0
  return [(pt-station)*stride*210/k,3*(1-j)+33*rise**1.4,.32*rise*cos(Math.PI*p)]
 })
 let f=E(0,.38,h)*(1-E(n-.4,n,h))
 return [x,{feet,bob:f*(5*sin(T*h-1)-2),run:f*.82,arm:.94*f*cos(Math.PI*h),tilt:.135*f,mirror:sgn<0,lag:f*sin(Math.PI*h)}]
}
