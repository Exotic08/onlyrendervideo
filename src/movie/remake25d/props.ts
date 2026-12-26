import {teacher,kingData} from './cast';
import {actor} from './rig';
import {C,P,PI,TAU,clip,cos,ellipse,glow,grad,line,local,mod,opacity,poly,rect,rng,shape,shard,sin,smooth,spark,star,surface,tint} from './paint';

const ice=kingData.palette.ice, red=kingData.palette.phase2Glow;
const cache=new Map<string,HTMLCanvasElement>();
function kingPlate(phase:1|2){
  const key='king'+phase,old=cache.get(key);if(old)return old;
  const radius=phase===1?385:645, top=246, g=surface(radius*2,1000);
  g.translate(radius,top);g.lineCap='round';g.lineJoin='round';
  const c=g,r=rng(224+phase),lit=phase===1?'#8cfaef':'#a99cff',rim='#a8f3ff',
    steel=grad(c,-180,-170,290,535,'#91bfea','#393b78','#141638','#1f183f','#121735','#4676a4'),
    silver=grad(c,-225,-189,272,197,'#defcff','#6a81cc','#bbebff','#6e44a4','#c0f6ff'),
    cape=grad(c,0,41,17,652,phase===1?'#23427c':'#48226b','#100e30','#1f1d48','#080b24');
  for(const dir of [-1,1]){
    local(c,0,0,0,dir,1);
    shape(c,phase===1?'M17 24Q140-6 171 122L315 433 272 415 312 486 186 449 97 533 28 468 0 557Z':
      'M-1 23Q148-13 272 94Q455 252 609 172L566 243 619 249Q487 352 369 363L500 375 381 441 415 476Q267 509 152 483L19 571Z',cape,lit+'52',2.7);
    if(phase===2){
      for(let j=0;j<8;j++){
        const x=137+j*61+r(-26,26),y=-176+j*45+r(-52,38),h=35+j*27;
        poly(c,[[x*.52,h+72],[x*.65,h-79],[x,y],[x*.95,h-24],[x*.76,h+119],[x*.41,h+128]],
          grad(c,x,y,x*.56,h+110,j%2?'#a0c6f1':'#835cbc','#3d2a78','#121638'),j%3?lit:'#ff5ca6',2.2);
        poly(c,[[x,y],[x*.88,h-25],[x*.66,h+98],[x*.52,h+72]],j%2?'#594698':'#181734');
        poly(c,[[x,y],[x*.65,h-79],[x*.66,h+98],[x*.82,h-13]],silver);
        line(c,[[x,y],[x*.77,h-8],[x*.52,h+72]],'#e4fbffd0',1.15);
      }
    }else{
      shape(c,'M28 34Q132-4 169 129L222 283 169 225 150 322 99 197 59 262 12 178Z',
        grad(c,19,29,195,207,'#223766','#356b94','#4b578f','#0a162f'),rim,2.2);
      for(let i=0;i<7;i++)line(c,[[28+i*15,40+i*10],[85+i*15,110+i*9],[111+i*14,232+i*7]],'#8fe7fa5f',1.35);
    }
    for(let i=0;i<5;i++){
      local(c,0,74+i*62,0,1-i*.06,1);
      shape(c,'M-2-11L155-49 184 5 126 44 -2 87Z',steel,lit,2);
      shape(c,'M-2 49L184 5 125 43 0 84Z','#101236');
      shape(c,'M2 49L146 11 130 29 22 69Z',phase===1?'#4c98b2':'#714880');
      c.restore();
    }
    shape(c,phase===2?'M48 73L104-31 192 13 321-80 289 12 401-13 321 101 260 172 186 198 108 153Z':
      'M39 64L97-30 127-8 218-53 201 4 253 26 209 97 160 130 104 133Z',steel,rim,3.2);
    shape(c,phase===2?'M104-31L125 45 193 21 321-80 266 33 228 58 108 153 79 88Z':
      'M97-30L112 39 164 14 218-53 185 38 153 70 104 120 75 86Z',silver);
    shape(c,phase===2?'M401-13L306 67 264 79 181 151 106 151 186 198 260 172 321 101Z':
      'M253 26L198 67 157 77 104 124 160 130 209 97Z','#232244',ice,2);
    shape(c,phase===2?'M399-13L304 73 234 102 164 160 277 116 321 85Z':'M252 26L198 70 157 78 117 116 212 87Z',silver);
    for(let i=0;i<7;i++){
      const t=i/7;line(c,[[76+i*24,83+t*45],[102+i*25,72+t*45],[113+i*25,46+t*42]],lit+'77',1);
    }
    c.restore();
  }
  // The cloak finishes in a broad, wind-cut mantle below the torso. Its
  // scalloped points and bright seam keep the silhouette grounded in wides.
  shape(c,phase===1
    ?'M-132 215Q-251 304 -324 405L-260 397Q-328 472 -399 581L-268 548Q-217 623 -104 661L-138 585Q-55 617 0 626Q57 617 138 585L104 661Q217 623 268 548L399 581Q328 472 260 397L324 405Q251 304 132 215Q82 273 0 294Q-81 272 -132 215Z'
    :'M-158 184Q-361 272 -478 404L-362 379Q-501 479 -584 629L-421 570Q-322 675 -139 701L-196 598Q-66 644 0 632Q76 644 196 598L139 701Q322 675 421 570L584 629Q501 479 362 379L478 404Q361 272 158 184Q73 261 0 274Q-76 261 -158 184Z',
    cape,phase===2?'#a990ff':'#83edff',3.2);
  for(const side of [-1,1]){
    shape(c,side===1?'M132 247Q245 348 279 451L235 437Q276 523 333 570Q227 548 165 501L198 584Q112 552 44 510L86 428Q115 352 132 247Z'
      :'M-132 247Q-245 348 -279 451L-235 437Q-276 523 -333 570Q-227 548 -165 501L-198 584Q-112 552 -44 510L-86 428Q-115 352 -132 247Z',
      side===1?'#425992':'#0b1532',phase===2?'#bd9bff':'#85edff',1.7);
    line(c,side===1?[[126,278],[184,361],[219,445],[285,535],[194,505],[143,457],[89,407]]
      :[[-126,278],[-184,361],[-219,445],[-285,535],[-194,505],[-143,457],[-89,407]],phase===2?'#ff5ca89a':'#77ddffa8',2.1);
  }
  shape(c,'M-61 17L-81-38 -69-99 -24-130 66-105 86-52 65 38 25 91 -10 100 -53 64Z','#070d26',lit,2.6);
  for(const dir of [-1,1]){
    local(c,0,0,0,dir,1);
    shape(c,'M-1-19L61-56 79-38 67 26 29 73 14 62 32 12 53-14 21 3Z',steel,lit,2.1);
    shape(c,'M68-48L69-10 51 34 56 5 34 18 57-20Z',silver);
    shape(c,'M0 62L22 24 35 13 25 46 8 74Z','#090d26','#555b9c',1.35);
    shape(c,phase===2?'M0-27L1-155 31-86 61-132 64-88 133-169 114-84 86-44 34-10 0 13Z':
      'M0-25L1-128 24-89 55-121 56-83 109-122 89-57 52-32 0 10Z',steel,rim,2.7);
    shape(c,phase===2?'M133-169L114-84 75-46 34-10 60-65Z':'M109-122L89-57 52-32 30-10 59-64Z',silver);
    shape(c,'M2-122L25-59 0 9Z','#3f3871',rim,1.1);c.restore();
  }
  shape(c,'M0-97L19-56 0-29 -19-56Z',phase===2?'#ef427f':'#60c5e8',rim,1.45);
  shape(c,'M0 81L47 154 0 228 -47 154Z',steel,silver,4);
  shape(c,'M0 111L26 153 0 188 -26 153Z',phase===2?'#e81e6d':'#55d6e4',lit,1.7);
  shape(c,'M-39 242L0 271 45 236 29 286 -4 309 -36 286Z',silver,lit,1.6);
  cache.set(key,g.canvas);return g.canvas;
}
function gauntlet(c:C,x:number,y:number,a:number,k:number,phase:1|2,closed:boolean){
  local(c,x,y,a,k);
  const col=phase===2?'#c5bbff':'#b4f0ff',met=grad(c,-62,-21,62,16,'#22345d','#5b6d9e','#131b3d','#385273');
  shape(c,'M-75-40L-31-50 12-27 42-4 26 44 -43 38 -71 16Z',met,col,2.3);
  shape(c,'M-65-39L-30-49 12-27 14-5 -37-17Z','#b5ddf3');
  shape(c,'M-56-19L-18-13 -4 12 -31 28 -58 23Z','#181f46','#7da7cf',1.5);
  for(let i=0;i<4;i++){
    local(c,5-i*4,-25+i*14,(closed?.7:-.27)+i*.12);
    shape(c,closed?'M-8-7L25-9 38-4 37 8 18 13 -8 6Z':'M-9-8L22-12 42-7 60 1 45 7 29 6 18 9 -7 8Z',met,col,1.25);
    shape(c,'M-7-7L22-11 39-6 21-5 7 0Z','#a6c1df');
    c.restore();
  }
  c.restore();
}
export function frostKing(c:C,o:{x:number;y:number;k:number;f:number;phase:1|2;dir?:1|-1;attack?:number;damage?:number;alpha?:number;staff?:boolean}){
  const {x,y,k,f,phase}=o,attack=o.attack??0,damage=o.damage??0,hot=phase===2?'#ff347d':'#48dfff',side=o.dir??1;
  if((o.alpha??1)<=0)return;
  local(c,x,y+sin(f*.056)*5,-.05+attack*.14+damage*.10,side*k,k);c.globalAlpha*=o.alpha??1;
  const radius=phase===1?385:645;
  glow(c,phase===2?18:67,160,phase===2?672:377,phase===2?429:281,phase===2?'#5a32cc':'#2f90e4',.59);
  if(phase===2)glow(c,39,77,476,318,'#d52171',.31+attack*.2);
  // A low, rotating storm foot connects the cloak to the ground plane.
  const wind=f*.017,spread=phase===2?493:319,storm=phase===2?'#8b4df2':'#287fc4';
  glow(c,12,494,spread*1.08,102,storm,.36+attack*.13);
  glow(c,-7,493,spread*.67,60,phase===2?'#de306f':'#50d9f0',.24);
  for(let i=0;i<4;i++){
    const q=i/4,rx=spread*(.43+q*.17),ry=25+q*23;
    ellipse(c,9+sin(wind+i)*18,492+i*7,rx,ry,undefined,
      i%2?phase===2?'#c184ff70':'#83eaff73':phase===2?'#ff61a066':'#28c8ff69',2.4-i*.3,wind+i*.32);
  }
  for(let i=0;i<9;i++){
    const a=wind+i*TAU/9,d=spread*(.5+.08*sin(i*2+wind));
    shard(c,cos(a)*d,488+sin(a)*51,12+7*(i%3),a+wind,phase===2?'#b594ff':'#8ceeff',.27);
  }
  c.drawImage(kingPlate(phase),-radius,-246);
  for(const dir of [-1,1]){
    local(c,dir*43,-19,0,dir,1);
    shape(c,'M-29 16L22-6 13 11 -9 21Z',hot,phase===2?red:ice,1.8);
    shape(c,'M-24 15L19-5 5 10Z','#fff9e6');
    glow(c,0,7,63+attack*27,25,hot,.77,-.29);
    glow(c,15,1,83,3,hot,.74,-.21);c.restore();
  }
  spark(c,0,-60,phase===2?14:9,hot);spark(c,0,149,18+attack*11,hot);
  if(o.staff!==false&&phase===1){
    local(c,129+attack*38,176,-.29+attack*.43);
    shape(c,'M-8-254L9-256 12 202 1 235 -8 200Z',grad(c,-8,0,11,0,'#203158','#a4f3f9','#264a73'),'#b3f8ff',1.4);
    shape(c,'M-6-255L-49-290 -26-284 0-352 29-286 51-304 30-257 14-233Z',grad(c,-35,-287,37,-256,'#a9fbfa','#2d649b','#2b286d','#88e7ef'),'#c5ffff',1.9);
    shape(c,'M0-350L11-283 0-248 -15-281Z','#d3ffff','#77e9ff',1.6);spark(c,0,-285,10+attack*15,'#5afbff');c.restore();
  }
  const ax=phase===2?207:142;
  gauntlet(c,-ax-attack*(phase===2?223:61),199-attack*99,-.19-attack*.66,-1.21,phase,attack<.35);
  gauntlet(c,ax*.85+attack*83,221+attack*5,.28-attack*.5,1.08,phase,attack>.45);
  if(damage>.03){
    const r=rng(786);
    for(let i=0;i<26;i++){
      const a=r(0,TAU),d=r(23,350)*(damage*.65+.42),l=r(8,38)*damage;
      shard(c,cos(a)*d+47,sin(a)*d+134,l,a+f*.015,i%3?'#a993ff':'#ff73ba',.52);
    }
    shape(c,'M-83 126L-27 120 -17 89 19 129 68 91 71 133 135 155M-17 89L-9 59 29 39M19 129L9 197 45 254',undefined,'#fff0bf',2+damage*2);
  }
  c.restore();
}
export function chain(c:C,from:P,to:P,t:number,loose=0,k=1){
  const n=Math.max(4,Math.min(22,Math.floor(Math.hypot(to[0]-from[0],to[1]-from[1])/(21*k))));
  for(let i=0;i<n;i++){
    const p=i/(n-1),x=from[0]+(to[0]-from[0])*p+sin(p*PI)*sin(t*.058+p*1.4)*45*loose,
      y=from[1]+(to[1]-from[1])*p+sin(p*PI)*64*loose,d=Math.atan2(to[1]-from[1],to[0]-from[0]);
    ellipse(c,x,y,15*k,(i%2?5.4:8)*k,undefined,'#172346',5*k,d);
    ellipse(c,x-1*k,y-1.7*k,15.4*k,(i%2?5.1:8)*k,undefined,i%3?'#9de3fc':'#e4faff',1.6*k,d);
  }
}
export function crystalCage(c:C,o:{x:number;y:number;k:number;f:number;crack?:number;light?:number;alpha?:number;scarf?:boolean;teacherOnly?:boolean;split?:number}){
  const {x,y,k,f}=o,cr=o.crack??0,heat=o.light??0, split=o.split??0;
  if((o.alpha??1)<=0)return;
  local(c,x,y+sin(f*.06)*6,.025*sin(f*.045),k);
  c.globalAlpha*=o.alpha??1;
  const b='M0-217L98-129 118 18 84 119 0 209 -83 127 -116 23 -100-115Z';
  if(!o.teacherOnly){
    glow(c,0,-7,195,201,heat>.38?'#f4a330':'#31bbfb',.46+heat*.15);
    shape(c,b,grad(c,-103,-129,97,120,'#133566','#2b84aa','#18356d','#4d9eb5','#163664'),'#c2f9ff',2.7);
    shape(c,'M0-175L63-111 78 33 56 99 0 158 -54 104 -75 24 -65-100Z',grad(c,0,-185,0,172,'#0a244f','#151b43','#264a79','#193b5b'),'#99dcff',1.3);
  }
  if(!o.teacherOnly){
    opacity(c,1-split,()=>{
      shape(c,'M0-217L-100-115 -64-100 0-175 63-111 98-129Z',grad(c,-90,-161,93,-142,'#a9f7ffbf','#32a4df5d','#93f0f7b9'),'#d3fbff',1.3);
      shape(c,'M-100-115L-116 23 -83 127 0 209 -54 104 -75 24 -64-100Z',grad(c,-114,0,-55,0,'#a4ffffb3','#30b3dd39','#c1eeff84'),'#84eaff',1.7);
      shape(c,'M98-129L118 18 84 119 0 209 56 99 78 33 63-111Z',grad(c,56,0,119,0,'#d3f7f733','#51adce5b','#d3f9ffce'),'#b7ffff',1.3);
      shape(c,'M-81 126L0 209 84 119 11 149 0 158 -54 104Z',grad(c,-73,101,90,173,'#071950','#5bc6de','#9beaffb9'),'#b7faff',1.8);
      shape(c,'M0-217L-64-100 -75 24 -116 23M0-217L63-111 114-1 78 33 17 77 56 99 84 119M-83 127L-54 104-27 123 0 209',undefined,'#a7f5ffc0',1.3);
      shape(c,'M-105-71L-70-94 -74-51 -113 18ZM101-94L79-80 111 13 114-3ZM-77 113L-48 129 -7 195 -30 175Z','#e6ffff81');
    });
    if(cr>.01){
      opacity(c,Math.min(1,cr*3),()=>{
        shape(c,'M82-34L68-8 88 6 65 29 72 49 52 76 67 101M88 6L106 18 114-4M65 29L53 14 40 13M72 49L92 63 103 83M-83 20L-69 39 -76 60 -56 82',undefined,heat>.25?'#fff2be':'#e7ffff',2.3+cr);
        spark(c,78,-5,7+heat*12,heat>.25?'#ffba50':'#54dcff');
      });
    }
    if(split>0){
      for(let i=0;i<17;i++){
        const r=rng(138+i*41),a=r(0,TAU),d=105+split*r(36,438);
        shard(c,cos(a)*d,sin(a)*d,r(9,45),a+split*3,i%5?'#70dfff':'#ffea7c',.6);
      }
    }
    spark(c,-95,-110,11,'#69edff',-.2);spark(c,100,104,9,'#9bddff');
  }
  // Keep the person in the protected center panel, with glass edges floating
  // in front only at the far shoulders and sides.
  actor(c,teacher,{x:0,y:113,k:.95,f,scarf:o.scarf??false,pose:heat>.08?'reach':'guard',dir:1,yaw:.25,emotion:heat>.16?'soft':'shock',power:heat*.59,light:heat>.14?'#ffe5a0':'#9af3ff',shadow:false});
  if(!o.teacherOnly)opacity(c,.7,()=>{
    line(c,[[-112,-45],[-96,13],[-72,96],[-21,184]],'#ccfaffd6',2.4);
    line(c,[[112,-49],[98,21],[72,104],[20,184]],'#e5ffffdf',2.3);
    line(c,[[-95,-102],[-65,-126],[-17,-166]],'#efffffcc',1.65);
    line(c,[[94,-103],[69,-130],[22,-165]],'#b9f5ffcc',1.6);
  });
  c.restore();
}
export function snowman(c:C,x:number,y:number,k:number,f:number,dir:1|-1=1,reach=.0){
  local(c,x,y,0,dir*k,k);
  const jump=sin(f*.19)*3*reach;c.translate(0,-jump);
  ellipse(c,0,1,55,9,'#09173555');
  const snow=grad(c,-49,-114,47,-6,'#e5ffff','#93c6e3','#e4f8fe','#506b9d');
  ellipse(c,0,-30,49,32,snow,'#a8e4ff',1.7);
  shape(c,'M-46-35L-23-58 6-53 27-32 11-9 -18-4 -42-19Z','#dcf7ff65','#def9ff7c',.8);
  shape(c,'M-18-62L-2-98 27-84 39-58 22-40 3-49Z','#e7ffff54','#d6faff60',.8);
  ellipse(c,-2,-70,40,34,snow,'#b1e8fe',1.6);
  shape(c,'M-37-76L-22-96 0-101 20-84 12-67 -4-57 -24-61Z','#ecffff62','#e1ffff8c',.7);
  shape(c,'M-24-77L-10-87 1-76 -2-61 -20-62Z','#ffffff50');
  ellipse(c,0,-116,30,28,snow,'#ddffff',1.6);
  shape(c,'M-27-124L-14-140 4-141 25-128 21-109 5-99 -17-105Z','#eaffff75','#d9f8ff88',.7);
  shape(c,'M-27-135L-12-142 4-141 -4-132 -24-128Z','#ffffff90');
  shape(c,'M-31-135L28-141 32-136 27-128 -33-128Z','#222d4a','#b4e9ff',1.5);
  shape(c,'M-20-137L-23-165 13-171 23-138Z',grad(c,-28,-151,19,-142,'#526583','#1b203e','#364984'),'#a7d6f3',1.7);
  shape(c,'M-23-161L13-170 18-144 3-146Z','#b7daed40');
  shape(c,'M-21-147L21-151 23-141 -20-138Z','#c34456','#ffc8b1',1.2);
  shape(c,'M-20-146L20-150 16-145 -20-141Z','#ff9d8c');
  ellipse(c,-6,-122,3.2,4.3,'#142740','#d3f7ff',.8);ellipse(c,12,-124,3.2,4.3,'#142740','#d3f7ff',.8);
  spark(c,-6,-123,1.8,'#e9ffff');spark(c,12,-125,1.8,'#e9ffff');
  shape(c,'M3-116L40-122 41-119 6-111Z',grad(c,3,-114,41,-124,'#ffc971','#f27730'),'#ffca70',1);
  shape(c,'M5-115L40-122 22-116Z','#ffe191');
  ellipse(c,-16,-113,5,3,'#ff789d38');ellipse(c,21,-114,5,3,'#ff789d38');
  shape(c,'M-11-108Q2-99 14-111',undefined,'#395075',1.8);
  for(let i=0;i<3;i++){
    ellipse(c,6-i*3,-76+i*19,3.3,3.7,'#244263','#d0f5ff',.6);
    spark(c,7-i*3,-77+i*19,1.5,'#dcffff');
  }
  const w=sin(f*.09)*.2;
  local(c,29,-79,-.25-reach*.48+w);
  shape(c,'M0 0L24-6 47-25 65-27M41-22L47-38M52-26L65-35',undefined,'#694241',4.2);
  shape(c,'M0-1L24-6 47-25 65-27',undefined,'#e7a16f',1.4);c.restore();
  shape(c,'M-30-77L-54-98 -60-116M-53-99L-70-106',undefined,'#8d5754',4.1);
  line(c,[[-30,-77],[-54,-98],[-60,-116]],'#d59171',1.2);
  glow(c,-15,-115,20,26,'#abefff',.36);
  spark(c,-24,-151,3.1,'#eaffff',-.4);spark(c,24,-79,2.5,'#eaffff');
  c.restore();
}
function golemPlate(){
  const old=cache.get('golem');if(old)return old;
  const c=surface(520,545);c.translate(260,501);c.lineJoin='round';
  const clay=grad(c,-191,-345,187,-34,'#83b7dc','#3a5888','#152349','#3d5c86','#192143');
  for(const dir of [-1,1]){
    local(c,0,0,0,dir,1);
    shape(c,'M8-190L89-227 135-121 114-38 151-9 144 4 30 4 21-69 -1-91Z',clay,'#92c8e6',2);
    shape(c,'M43-166L81-225 120-146 87-138 87-107 58-71Z','#6198b5');
    shape(c,'M139-10L105-51 111-119 88-76 57-82 38-2Z','#111a37');
    c.restore();
  }
  shape(c,'M-137-253L-118-387 -42-428 55-422 115-351 130-240 66-162 -65-159Z',clay,'#87c9df',3);
  shape(c,'M-137-253L-85-265 -41-211 19-229 69-176 -65-159Z','#151d3b');
  shape(c,'M-118-387L-41-422 -69-359 -28-335 -92-281 -130-291Z','#98d8ec91');
  shape(c,'M6-406L70-394 115-351 130-239 71-177 119-256 83-328Z','#769ac9');
  shape(c,'M-59-342L-38-450 15-473 63-438 61-369 36-330 -27-326Z',clay,'#82cce8',2.2);
  shape(c,'M-38-450L15-473 34-444 8-421 -38-410 -53-372Z','#a2e0ef');
  shape(c,'M-15-361L21-359 54-377 38-335 -27-326Z','#0b1939');
  shape(c,'M-38-407L-9-403 -6-392 -27-392Z M9-398L51-414 43-399 21-387Z','#91ffff','#54e1ff',2);
  shape(c,'M-45-302L3-338 52-296 43-243 0-216 -39-245Z','#121e3c','#a5e6ff',3);
  shape(c,'M-33-291L2-320 38-293 25-252 0-238 -26-257Z',grad(c,-26,-288,23,-251,'#efffff','#31dafd','#6373f6'),'#c5fbff',2);
  const r=rng(82);
  for(let i=0;i<23;i++){
    const x=r(-91,91),y=r(-376,-162);
    shape(c,'M'+x+' '+y+'l9 7 -6 13 15 8 -3 9',undefined,i%3?'#94b7da7d':'#d9fcfdbb',1.1);
  }
  cache.set('golem',c.canvas);return c.canvas;
}
export function golem(c:C,x:number,y:number,k:number,f:number,attack=0,damage=0,dir:1|-1=1){
  if(k<.02||damage>=1)return;
  local(c,x,y+sin(f*.15)*4,-damage*.45,dir*k,k);c.globalAlpha*=1-damage*.45;
  for(const s of [-1,1]){
    local(c,s*(125+(s>0?attack*37:0)),-317+s*attack*38,s*(.26+attack*.84),s,1);
    shape(c,'M-53-28L6-71 66-46 101 27 75 63 43 51 26 98 -13 106 -42 70 -58 13Z',
      grad(c,-55,-45,80,39,'#a5cfda','#48668a','#223457','#142641'),'#a8dde9',2.9);
    shape(c,'M6-71L66-46 101 27 55 17 48-23 -3-19Z','#81b6d6');
    shape(c,'M-15 13L26 38 19 83 -13 106 -40 70Z','#21334f');
    shape(c,'M52-4L62 22 38 32 56 45 43 51',undefined,'#c5edfa',1.6);
    c.restore();
  }
  c.drawImage(golemPlate(),-260,-501);
  glow(c,3,-278,70,61,damage>.25?'#fff1ac':'#30c9ff',.65+damage*.2);
  spark(c,-24,-402,7,'#41d6ff');spark(c,29,-401,11,'#6dd9ff');spark(c,3,-279,14,'#58daff');
  shape(c,'M-43-407L-11-416 -8-400 -37-397ZM9-401L47-419 40-397 14-389Z',undefined,'#e3ffffbc',1.5);
  if(damage>.05){
    const heat=damage>.52?'#fff3bd':'#aef5ff';
    shape(c,'M-36-311L4-291 -10-274 28-262 16-239 57-207M4-291L14-316 65-356M28-262L7-240 -21-233 -37-209M-10-274L-42-280 -61-303',
      undefined,heat,2.4+damage*1.8);
    spark(c,3,-278,12+damage*17,heat);
    const r=rng(900+Math.floor(damage*100));
    for(let i=0;i<Math.floor(damage*14);i++){
      const a=r(0,TAU),d=205+r(0,265)*damage;
      shard(c,cos(a)*d,-252+sin(a)*d*.68,r(13,38),a+f*.017,i%3?'#7fdfff':'#fff0a1',.36);
    }
  }
  c.restore();
}
export function iceMinion(c:C,x:number,y:number,k:number,f:number,attack=0,damage=0,dir:1|-1=1){
  if(k<.025||damage>=1)return;
  local(c,x,y+sin(f*.14)*3,-.04+attack*.10,dir*k,k);
  c.globalAlpha*=1-damage*.42;
  ellipse(c,0,1,45,7,'#07152e65');
  const ice=grad(c,-38,-112,42,-7,'#c1f7ff','#4c86ad','#1b2c57','#11172f');
  const core=damage>.28?'#ffd26e':'#34e3ff';
  // Asymmetric heel spurs and shoulder plates give each small enemy a
  // readable, forward-leaning silhouette even in crowded battle shots.
  poly(c,[[-25,-37],[-35,-6],[-13,1],[-2,-28]],'#162243','#75dff3',1.6);
  poly(c,[[11,-28],[27,1],[46,-5],[33,-43]],'#172447','#96f0ff',1.7);
  shape(c,'M-34-75L-67-88 -78-65 -51-44 -24-51Z M29-76L57-97 75-77 55-48 27-52Z',
    grad(c,-70,-90,70,-42,'#c2faff','#42648c','#131b3b'),'#88eaff',2);
  shape(c,'M-33-94L-55-119 -35-112 -24-143 -7-115 6-130 10-104Z M9-104L25-139 38-115 58-125 48-96Z',
    grad(c,-40,-139,49,-98,'#d6ffff','#6c9ec0','#1c2552'),'#a6f5ff',2.2);
  shape(c,'M-43-103L-35-139 -9-155 24-148 45-122 36-96 17-83 -26-86Z',ice,'#a9f2ff',2.4);
  shape(c,'M-35-136L-9-155 13-145 -3-131 -26-119Z','#efffff91');
  shape(c,'M-27-117L-6-127 18-122 29-107 9-99 -16-100Z','#07132b','#72ebff',1.7);
  const blink=.78+.22*sin(f*.11+2);
  shape(c,'M-20-113L-6-119 1-114 -8-108Z',core,undefined);
  shape(c,'M8-115L21-119 25-113 13-108Z',core,undefined);
  glow(c,1,-114,20,7,core,.55*blink,-.08);
  shape(c,'M-10-94L5-105 20-94 16-78 2-70 -11-80Z',grad(c,-10,-100,20,-74,'#f4ffff',core+'d6','#2453a2'),'#d8ffff',1.7);
  shape(c,'M-8-92L5-101 11-94 4-85 -8-82Z','#ffffff91');
  glow(c,4,-87,25,20,core,.62+attack*.23);
  shape(c,'M-27-77L-10-80 -6-58 -19-46 -37-52Z M16-80L35-74 38-55 20-48 11-63Z',
    grad(c,-32,-77,35,-48,'#9cdbef','#354e79','#111a38'),'#77dff0',1.8);
  shape(c,'M-23-59L-7-52 1-34 -11-27 -32-35Z M16-52L29-61 40-38 24-29 9-35Z','#21395d','#83eaff',1.5);
  shape(c,'M-25-91L-48-80 -58-55 -42-52 -30-65 -14-69Z M25-90L48-80 57-55 42-52 30-66 14-69Z',
    undefined,'#77d8ee',4.5);
  for(const side of [-1,1]){
    const hx=side*(50+attack*10),hy=-53+attack*15;
    ellipse(c,hx,hy,10,11,grad(c,hx-9,hy-9,hx+7,hy+8,'#d7ffff','#5da7ca','#22365f'),
      '#bbf8ff',1.7);
    spark(c,hx-side*2,hy-3,3.2,'#edffff');
  }
  if(damage>.08){
    const r=rng(122+Math.floor(damage*80));
    shape(c,'M-5-100L4-92 -1-83 10-75 6-64 18-55M4-92L18-104 27-101',undefined,'#fff2b4',2.4+damage);
    for(let i=0;i<Math.floor(damage*9)+1;i++){
      const a=r(0,TAU),d=42+r(0,80)*damage;
      shard(c,cos(a)*d,-76+sin(a)*d,r(8,23),a+f*.02,i%2?'#6fe7ff':'#fff0a4',.35);
    }
  }
  c.restore();
}
export function hexShield(c:C,x:number,y:number,k:number,f:number,crack=0,boost=0){
  local(c,x,y,-.21,k,k);
  const pts=(r:number):P[]=>Array.from({length:6},(_,i)=>[cos(i*TAU/6)*r*.73,sin(i*TAU/6)*r]);
  const col=boost>.2?'#ffe599':'#71e4ff',r=150+33*boost;
  glow(c,0,0,r*1.53,r*1.23,col,.37+boost*.24);
  poly(c,pts(r),grad(c,-r,-r,r,r,col+'8c','#266aaa26',col+'89'),col,4.5);
  const outer=pts(r),inner=pts(r*.7);
  for(let i=0;i<6;i++){
    poly(c,[[0,0],inner[i],outer[i],outer[(i+1)%6],inner[(i+1)%6]],
      i%2?'#d9ffff16':'#70eaff17');
    poly(c,[[0,0],inner[i],inner[(i+1)%6]],i%2?'#122a5b45':'#e5ffff19');
  }
  for(const q of [.92,.74,.45])poly(c,pts(r*q),undefined,col+(q>.9?'c8':'72'),q>.9?2.4:1.6);
  const out=pts(r),ins=pts(r*.45);
  for(let i=0;i<6;i++){
    line(c,[out[i],ins[i]],col+'a1',1.3);
    const [u,v]=out[i];spark(c,u,v,4.4+sin(f*.3+i)*2.5,col,i*.5);
  }
  if(crack>.03){
    opacity(c,clip(crack*1.6),()=>{
      shape(c,'M98-63L47-42 38-19 10-21 5 9 -33 29 -34 48 -87 89M10-21L-12-44 -29-41 -59-117M5 9L45 19 57 48 99 60M-33 29L-58 19 -81 31 -103 26',undefined,'#f7ffff',3.4);
      spark(c,14,-13,13+crack*19,col);
      shard(c,67+sin(f*.15)*7,52,16,f*.03,'#ebffff',.34);
    });
  }
  c.restore();
}
export function crownStars(c:C,x:number,y:number,k:number,f:number){
  local(c,x,y,0,k);
  glow(c,0,0,93,99,'#ffa823',.33);
  for(let i=0;i<6;i++){
    const a=-PI*.96+i*PI*.183,r=81+sin(f*.11+i)*5;
    star(c,cos(a)*r,sin(a)*r,9.4,'#fff3a9',a*.33,'#ffbd70');
  }
  c.restore();
}
export function flag(c:C,x:number,y:number,k:number,f:number,angle=-.34){
  local(c,x,y,angle,k);
  const transform=c.getTransform(),reflected=transform.a*transform.d-transform.b*transform.c<0;
  shape(c,'M-3 156L3 157 5-132 -2-132Z',grad(c,-3,0,5,0,'#5c3657','#ffe2a2','#65434d'),'#fce5a2',1);
  const s=sin(f*.18)*13,q=cos(f*.14)*13;
  shape(c,'M3-116C46 '+(-134+s)+' 77 '+(-78+q)+' 149 '+(-98+s)+'L139 '+(-71+q)+' 156 '+(-45+s)+'Q102 '+(-24+q)+' 54 -56Q29-73 3-65Z',
    grad(c,0,-115,152,-41,'#ffbd7a','#c22942','#80214a','#ff7057'),'#ffe4a5',1.65);
  shape(c,'M4-116Q46-123 76 '+(-105+s)+'Q117 '+(-80+q)+' 145 '+(-97+s),undefined,'#fff3b1',1.45);
  local(c,73,-70+q*.52,0,reflected?-1:1,1);
  c.font='italic 900 27px "Segoe UI", sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.strokeStyle='#76213d';c.lineWidth=4;c.lineJoin='round';c.strokeText('11A1',0,0);
  c.fillStyle='#fff1bd';c.fillText('11A1',0,0);c.restore();
  spark(c,1,-134,7,'#ffca69');
  c.restore();
}
export function photoCamera(c:C,x:number,y:number,k:number,f:number,count:number|null){
  local(c,x,y,0,k);
  ellipse(c,0,1,43,6,'#08152c5e');
  // Three braced legs converge into a weighted tripod head.
  for(const i of [-1,1]){
    line(c,[[0,-72],[i*37,0]],'#293c58',8);
    line(c,[[0,-72],[i*37,0]],'#b6d9ec',3.6);
    line(c,[[i*29,-13],[i*38,0]],'#e2f6ff',1.2);
  }
  line(c,[[-3,-73],[10,0]],'#5d5360',7);
  line(c,[[-3,-73],[10,0]],'#ffe3b0',3.3);
  ellipse(c,0,-72,15,9,'#25283d','#ffe5ac',1.8);
  shape(c,'M-42-119L-29-124 -19-137 13-135 22-124 39-120 42-82 33-75 -36-76 -43-85Z',
    grad(c,-39,-133,37,-74,'#c4def1','#3c5275','#141c39'),'#dff7ff',2.3);
  shape(c,'M-35-117L-24-122 -19-132 12-130 16-120Z','#eafaff45','#d7f6ff80',1);
  shape(c,'M29-113L38-110 39-85 32-82Z','#77a3c2','#bbf5ff',1.1);
  // Recessed lens, concentric barrel bevels and a bright optical glint.
  ellipse(c,4,-102,20,19,'#0a1730','#c9e9f5',2.4);
  ellipse(c,4,-102,15.6,15.3,grad(c,-9,-116,17,-88,'#c0ffff','#287eb0','#282b61','#d77cc8'),'#88e5f3',1.9);
  ellipse(c,4,-102,9.1,9.2,grad(c,-4,-110,11,-94,'#73eaff','#0f315b','#201a45'),'#6bd9ed',1.2);
  ellipse(c,1,-105,3.5,3.7,'#dcffff');
  line(c,[[-25,-119],[-13,-121],[-8,-127]],'#efffffad',1.4);
  shape(c,'M-31-123L-23-128 -17-127 -23-121Z','#ffdb8e','#fff1c3',1);
  shape(c,'M22-124L28-131 36-128 37-120Z','#f9c878','#fff0bc',1);
  ellipse(c,0,-140,7,2.6,'#161b33','#b9d9ec',1);
  shape(c,'M-6-141L-4-146 5-146 7-141Z','#5f7996','#d8f3ff',1);
  if(count!==null&&mod(f,30)<20){
    glow(c,-28,-111,11,9,'#ff375b',.58);
    spark(c,-27,-111,4.4,'#ff596a');
  }
  c.restore();
}

