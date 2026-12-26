import type {Person} from './cast';
import {C,P,PI,abs,atan2,clip,cos,ellipse,glow,grad,hypot,line,local,mix,opacity,poly,radial,rect,rng,shape,sin,smooth,spark,tint} from './paint';

const ink='#0b1029', slate='#1d2647', blue='#91e3ff', warm='#fff2b3';
export type Pose = 'ready'|'run'|'strike'|'guard'|'recoil'|'air'|'down'|'rise'|'channel'|'work'|'joy'|'sit'|'kneel'|'wave'|'reach'|'photo'|'photoWave';
export type Emotion='focus'|'shock'|'hurt'|'soft'|'joy';
export type Rig = {
  x:number;y:number;k:number;f:number;pose?:Pose;to?:Pose;blend?:number;
  dir?:1|-1;yaw?:number;back?:boolean;emotion?:Emotion;scarf?:boolean;
  relaxed?:boolean;
  power?:number;lean?:number;glint?:number;light?:string;shadow?:boolean;alpha?:number;
};
type Stance = {
  hip:number;shift:number;tilt:number;head:number;front:P;rear:P;
  near:readonly [number,number];far:readonly [number,number];open:number;
};
function stance(which:Pose,t:number,v:number):Stance{
  const a=sin(t*.39+v),b=sin(t*.39+v+PI),s=sin(t*.1+v);
  switch(which){
    case 'run':return {hip:-105+a*8,shift:12,tilt:.34,head:-.26,front:[a*62+12,-8-Math.max(0,b)*47],rear:[b*59-11,-8-Math.max(0,a)*45],near:[1.06+a*.78,-1.52],far:[1.1+b*.72,-1.1],open:0};
    case 'strike':return {hip:-94,shift:23,tilt:.47,head:-.39,front:[54,-8],rear:[-57,-8],near:[-.32,-.13],far:[1.98,-1.43],open:0};
    case 'guard':return {hip:-85,shift:9,tilt:.19,head:-.11,front:[47,-8],rear:[-52,-8],near:[.23,-1.34],far:[-.24,-.49],open:1};
    case 'recoil':return {hip:-86,shift:-25,tilt:-.73,head:.14,front:[62,-41],rear:[-34,-8],near:[1.34,-.3],far:[-.67,-.23],open:1};
    case 'air':return {hip:-99,shift:3,tilt:.24,head:-.11,front:[53,-44],rear:[-67,-16],near:[-.93,-.78],far:[1.78,-.94],open:0};
    // The body settles low while the head counter-rotates into a readable
    // three-quarter glance instead of becoming a sideways cardboard cut-out.
    case 'down':return {hip:-32+v*1.1,shift:1,tilt:1.10+v*.025,head:-.92+v*.018,
      front:[-22-v*4,-8],rear:[-64-v*3,-8],near:[1.25+v*.12,-.70-v*.17],far:[1.51-v*.21,-.35+v*.19],open:1};
    case 'rise':return {hip:-54,shift:-7,tilt:.77,head:-.41,front:[52,-8],rear:[-39,-8],near:[1.1,-.28],far:[.19,-1.13],open:1};
    case 'channel':return {hip:-94,shift:6,tilt:.22,head:-.35,front:[46,-8],rear:[-45,-8],near:[.2,-.92],far:[-.47,-.1],open:1};
    case 'work':return {hip:-98,shift:9,tilt:.24,head:.17,front:[33,-8],rear:[-35,-8],near:[.31,-.42+.28*a],far:[.39,-.48+.22*b],open:1};
    case 'reach':return {hip:-101,shift:8,tilt:.12,head:-.08,front:[26,-8],rear:[-29,-8],near:[.16,-.62],far:[1.6,-.19],open:1};
    case 'joy':return {hip:-107+s*1.6,shift:-3,tilt:-.045,head:.04,front:[21,-8],rear:[-20,-8],near:[.66,-.94],far:[2.03,-.28],open:1};
    case 'wave':return {hip:-108+s*1.6,shift:-1,tilt:.03,head:-.055,front:[24,-8],rear:[-23,-8],near:[-.85,-.93+a*.24],far:[2.03,-.42],open:1};
    case 'photo':return {hip:-117+s*.49,shift:(v-1.4)*2,tilt:.026*(v-1.5),head:-.045+.037*v,front:[21+v*1.8,-8],rear:[-16-v*1.9,-8],
      near:v<1.15?[1.39,.23]:v<2.1?[1.05,-.63]:[1.35,-.40],far:v<1.15?[1.83,-.35]:[1.73,.26],open:v>2.4?1:0};
    case 'photoWave':return {hip:-117+s*.47,shift:-1,tilt:.021,head:-.03+.019*v,front:[22,-8],rear:[-18,-8],
      near:[-1.47,-.57+a*.12],far:[1.66,.25],open:1};
    case 'sit':return {hip:-51,shift:-3,tilt:-.024,head:.045,front:[29,-8],rear:[-26,-8],near:[1.38,-.40],far:[1.65,-.32],open:1};
    case 'kneel':return {hip:-56,shift:0,tilt:.061,head:-.025,front:[46,-8],rear:[-25,-8],near:[1.43,-.40],far:[1.67,-.32],open:1};
    default:return {hip:-100+s*2,shift:(v-1)*6,tilt:.13+.047*s,head:-.11+.035*s,front:[29+v*9,-8],rear:[-35-v*5,-8],near:[1.11-v*.25,-1.09+s*.14],far:[1.87-v*.14,-.51],open:0};
  }
}
function blendPose(a:Stance,b:Stance,t:number):Stance{
  const p=(x:P,y:P):P=>[mix(x[0],y[0],t),mix(x[1],y[1],t)];
  return {hip:mix(a.hip,b.hip,t),shift:mix(a.shift,b.shift,t),tilt:mix(a.tilt,b.tilt,t),
    head:mix(a.head,b.head,t),front:p(a.front,b.front),rear:p(a.rear,b.rear),near:p(a.near,b.near),far:p(a.far,b.far),open:mix(a.open,b.open,t)};
}
function bobHair(p:Person){return /bob|shoulder/.test(p.hair)}
function locks(c:C,p:Person,t:number,coatLight:string){
  if(p.gender!=='female')return;
  const pony=p.hair.includes('pony'),twin=p.hair.includes('buns'),bun=p.teacher,short=bobHair(p);
  const flow=sin(t*.14+p.number*.56), shade=grad(c,-75,-49,20,54,'#606387',p.teacher?'#332323':'#17182e','#111629','#50324c');
  if(twin||bun){
    if(!bun)ellipse(c,15,-26,14,15,shade,ink,1.3);
    ellipse(c,bun?-19:-24,-29,bun?16:13,15,shade,ink,1.3,-.3);
    arcHair(c,bun?-19:-24,-29,bun?15:12,13,coatLight);
    return;
  }
  local(c,-11,-9,flow*(pony?.21:.09),short?.68:1);
  const d=pony?'M5-13Q-25-40-43-17Q-65 3-113-7L-92 7-109 12Q-81 31-57 17L-87 32Q-48 43-24 11L-5 8Z':
    short?'M15-13Q-32-45-43-5L-45 31-35 50-30 37 -26 53 1 44 21 17Z':
    'M14-19Q-32-47-42 3C-55 36-60 55-98 63Q-77 64-73 78L-86 84Q-56 87-34 61L-46 87Q-17 77 2 44L16 22Z';
  shape(c,d,shade,ink,1.5);
  shape(c,pony?'M5-13Q-25-40-43-17Q-65 3-113-7':
    short?'M15-13Q-32-45-43-5L-45 31-35 50':'M14-19Q-32-47-42 3C-55 36-60 55-98 63',undefined,coatLight,1.6);
  for(let i=0;i<6;i++){
    c.beginPath();c.moveTo(3-i*3,-18+i);
    c.bezierCurveTo(-39-i*2, -13+i*3, -35-i*5, pony?14-i:29+i*5, pony?-44-i*9:-33-i*8,pony?18-i*2:39+i*6);
    c.strokeStyle=i%3?'#7970a56e':'#c6d2ff95';c.lineWidth=.55+i%2*.3;c.stroke();
  }
  if(pony){
    ellipse(c,0,-2,5,10,p.scarf,coatLight,1.2,-.39);
    shape(c,'M0-4L-19-8 -15 1 -29 14 -8 9Z',tint(p.scarf,'#af102c',.34),coatLight,1);
  }
  c.restore();
}
function arcHair(c:C,x:number,y:number,rx:number,ry:number,col:string){
  c.beginPath();c.ellipse(x,y,rx,ry,-.13,3.3,5.4);c.lineWidth=1.3;c.strokeStyle=col;c.stroke();
  c.beginPath();c.ellipse(x-2,y+1,rx*.62,ry*.8,.44,2.9,5.6);c.lineWidth=.9;c.strokeStyle='#8e758b';c.stroke();
}
function eye(c:C,x:number,y:number,w:number,h:number,look:number,emotion:Emotion,p:Person,close:boolean){
  local(c,x,y,0,w/20,h/10);
  if(close){
    shape(c,'M-9 2Q-1 8 10 0',undefined,'#35162c',1.96);c.restore();return;
  }
  const d=emotion==='shock'?'M-10 0Q-4-6 6-6L11-2 8 6Q-1 10-10 0Z':
    'M-10-1Q-3-4 9-4L11-1 6 4Q-1 7-10-1Z';
  shape(c,d,'#fff7dc','#402637',.8);
  ellipse(c,look,0,4.1,5.25,'#21192e');
  ellipse(c,look+.3,.8,3.15,4.12,p.number%3===0?'#51bad9':p.number%3===1?'#c37a3f':'#a26ba6');
  ellipse(c,look+.3,.7,3.15,4.12,undefined,'#d8f6edb8',.43);
  ellipse(c,look+.55,-.85,1.97,2.9,ink);ellipse(c,look+1.55,-2.5,1.25,1.08,'#fff');
  ellipse(c,look-1.42,1.15,.66,.72,'#fff9e4');
  ellipse(c,look-1.7,2.34,.66,.64,'#ffe3bb');
  shape(c,emotion==='shock'?'M-11 0Q-3-8 8-6L13-2 7-3Q-2-5-11 0Z':
    'M-12-3Q-1-6 11-4L14-2 9-1Q-3-4-10 0Z','#27192a');
  c.restore();
}
function faceFront(c:C,p:Person,t:number,q:number,emotion:Emotion,glint:number,col:string){
  const n=p.number,girl=p.gender==='female',spiky=/spiky|messy|wild/.test(p.hair),curly=p.hair.includes('curly');
  const closed=sin(t*.136+n*.9)>.996,happy=emotion==='joy'||emotion==='soft';
  const dx=q*13;
  const skin=grad(c,-26,-16,28,22,'#a75d70','#e1987d','#f8c39a','#fff1bc');
  const hair=grad(c,-40,-37,35,22,'#657093',p.teacher?'#48312e':'#373853','#181a33','#4c2b39');
  ellipse(c,-25,1,6.2,8.2,skin,'#833d56',.8);ellipse(c,26,1,6,8.1,skin,'#833d56',.8);
  shape(c,'M-27-5Q-32-27-15-33Q7-42 24-27Q33-18 28 3Q27 17 16 24L'+(4+dx)+' 29 -10 26Q-26 18-27-5Z',skin,ink,1.35);
  shape(c,'M-26-5Q-24 4-20 12L-9 22 4 29 -10 26Q-24 21-26 8Z','#aa657180');
  shape(c,'M16 24Q26 17 28 3',undefined,'#fff1c2',1.13);
  const fringe=p.teacher?'M-28 11Q-36-13-25-28Q-8-45 15-36Q34-31 33-10L31 10 25 11Q26-10 12-26Q1-14-14-9L-21-1 -22 14Z':
    spiky?'M-29 7L-35-4 -30-9 -43-16 -32-20 -35-34 -20-31 -22-43 -7-35 3-44 12-34 26-39 25-33 39-29 30-20 37-15 23-16 24-6 14-14 14-8 3-20 -4-10 -8-19 -17-7 -24-6 -25 8Z':
    curly?'M-27 7Q-36 2-30-8Q-42-18-31-25Q-28-37-16-33Q-10-48 2-40Q14-45 20-37Q31-38 34-27Q42-19 29-14L25-6 22-13Q10-9 4-20Q-3-15-10-17Q-19-7-22-13L-24 6Z':
    girl?'M-27 14Q-36 1-30-17Q-23-39-3-38Q26-42 34-17L29 11 24 10Q26-7 15-23Q7-13-4-12L-4-17Q-14-8-19-2L-23 12Z':
    p.hair.includes('side')?'M-28 7Q-38-9-26-27Q-14-44 11-38Q28-34 34-16L29 5 25 5 24-13Q14-10 9-23L1-16 2-22Q-9-13-17-13L-20-5 -24-7 -25 7Z':
    'M-28 8Q-37-5-28-25Q-21-41 6-37Q25-36 33-21L28 7 24 7 25-10 16-11 11-20 4-14 -5-18 -12-11 -18-15 -23-1 -24 8Z';
  shape(c,fringe,hair,ink,1.24);
  const top=spiky?'M-29-9L-43-16 -32-20 -35-34 -20-31 -22-43 -7-35 3-44 12-34 26-39 25-33 39-29':
    curly?'M-30-8Q-42-18-31-25Q-28-37-16-33Q-10-48 2-40Q14-45 20-37Q31-38 34-27':
    'M-30-3Q-36-23-15-35Q6-45 26-29Q32-24 34-16';
  shape(c,top,undefined,col,1.31);
  shape(c,'M-26-22Q-15-36 5-34L-3-30 11-32 3-26 -13-26 -22-19Z','#8995b179');
  for(let i=0;i<5;i++)shape(c,'M'+(-19+i*8)+' '+(-29-i%2*3)+'Q'+(-24+i*8)+' -17 '+(-26+i*7)+' -12',undefined,'#72799f90',.65);
  for(const [x,w] of [[-12+dx,17-3*q],[13+dx,18]]){
    const side=x<0?-1:1;
    shape(c,'M'+(x-8)+' -6Q'+x+' -11 '+(x+8)+' -7',undefined,'#4a273b',1.7);
    eye(c,x,-1,w,girl?10:9,side*.36,emotion,p,closed);
    if(happy){line(c,[[x-5,7],[x-2,8]],'#bc655e',.78);line(c,[[x+1,7],[x+4,8]],'#bc655e',.78)}
  }
  shape(c,'M'+dx+' 3L'+(dx-2)+' 10 '+(dx+3)+' 11',undefined,'#b87569',.95);
  if(p.mask){
    shape(c,'M-24 5Q-12 11 '+dx+' 8Q14 9 27 3L23 14Q17 24 4 28Q-13 23-21 15Z',
      grad(c,-25,5,26,23,'#122a4a','#347ea1','#205171'),'#b7f5fa',1.04);
    shape(c,'M-19 10Q3 18 24 8M-17 15Q4 23 22 13',undefined,'#82c7e7',.8);
  }else if(happy){
    shape(c,'M'+(dx-9)+' 14Q'+dx+' 17 '+(dx+11)+' 12Q'+(dx+8)+' 25 '+(dx-1)+' 22Q'+(dx-7)+' 21 '+(dx-9)+' 14Z','#963f4a');
    shape(c,'M'+(dx-8)+' 14Q'+dx+' 17 '+(dx+9)+' 13Q'+(dx+7)+' 18 '+dx+' 18L'+(dx-7)+' 17Z','#fff2df');
  }else shape(c,'M'+(dx-6)+' 16Q'+dx+' 12 '+(dx+7)+' 15',undefined,'#7e4855',1.35);
  if(p.glasses){
    for(const x of [-12+dx,13+dx]){
      local(c,x,0);
      shape(c,'M-11-6H11L11 2Q10 8 4 8H-4Q-10 8-11 2Z','#6fbfe82c','#172541',1.38);
      shape(c,'M-7-5H-4L-8 5 -10 3ZM4-5H7L1 7H-2Z','#e8ffff80');
      shape(c,'M-10-5H10',undefined,'#c1f9ff',.65);c.restore();
    }
    shape(c,'M'+(dx-1)+' -3Q'+(dx+.5)+' -5 '+(dx+2)+' -3',undefined,'#253149',1.5);
    spark(c,22+dx,-6,1.8+glint*4.7,'#68e6ff',-.19);
  }
}
// The contour, far eye and nose move independently between a head-on, 3/4 and full profile.
function face(c:C,p:Person,t:number,yaw:number,emotion:Emotion,glint:number,col:string,back=false){
  // Rear-facing bodies glance back over the near shoulder to keep one
  // side-lit eye, nose and cheek readable.
  const q=clip(back?Math.max(yaw,.64):yaw), near=9+q*4, far=-14+q*13, nose=5+q*28, cheek=25+q*4;
  const shade=grad(c,-27,-15,31,19,'#91506d','#d08574','#f2ad89','#ffdba2','#fff2c8');
  const hair=grad(c,-38,-35,30,32,'#536383',p.teacher?'#45322f':'#2a2946','#121327','#412638');
  const n=p.number,spiky=/spiky|messy|wild/.test(p.hair),girl=p.gender==='female';
  shape(c,'M-12 10L13 15 14 37 -14 39Z',shade,ink,1.3);
  shape(c,'M-11 15L14 21 12 30 -12 27Z','#9b4e62');
  if(q<.34){faceFront(c,p,t,q,emotion,glint,col);return}
  const left=-26+6*q;
  shape(c,'M'+left+' 4Q-29-27-7-31Q19-34 '+cheek+' -14L'+(nose-3)+' -2 '+nose+' 7 '+(nose-6)+' 10 '+(cheek-3)+' 18Q'+(cheek-3)+' 22 '+(11+q*8)+' 25Q'+(-5+q*10)+' 22 '+left+' 4Z',shade,ink,1.32);
  poly(c,[[left,1],[-18,-24],[20,-22],[near+9,-11],[near-5,-9],[near-2,9],[-8+q*14,23],[left,8]],'#b0636884');
  shape(c,'M'+(nose-3)+' -2L'+nose+' 7 '+(nose-6)+' 10M'+(cheek-3)+' 18Q'+(cheek-3)+' 22 '+(11+q*8)+' 25',undefined,'#fff2bd',1.05);
  const close=sin(t*.136+n*.9)>.995||emotion==='hurt'&&sin(t*.29+n)>.56;
  const happy=emotion==='joy'||emotion==='soft';
  if(q<.76){
    const fog=(1-q*.86);
    eye(c,far,-2,16*fog,9,2.5,emotion,p,close);
    poly(c,[[far-7*fog,-11],[far+7*fog,-12+(happy?-1:4)],[far+7*fog,-9+(happy?-1:3)],[far-6*fog,-8]],'#392136');
  }
  eye(c,near,-1,19,(girl?11:8)+(emotion==='shock'?3:0),2.2,emotion,p,close);
  poly(c,[[near-10,-13+(happy?3:0)],[near+10,-12+(happy?-1:5)],[near+11,-9+(happy?-1:4)],[near-9,-9+(happy?2:0)]],'#352033');
  if(p.mask){
    const x=nose-1;
    shape(c,'M-19 5L'+x+' 7 '+(cheek+1)+' 15 '+(cheek-6)+' 24 8 25 -12 16Z',
      grad(c,-19,7,24,23,'#131f39','#25517c','#286287'),'#a3ecfb',.9);
    shape(c,'M-12 10L'+(x-1)+' 12M-9 14L'+(cheek-1)+' 16M-6 18L'+(cheek-4)+' 20',undefined,'#8bcfef',.7);
  }else{
    const m=7+q*11;
    const mouth=emotion==='shock'?'M'+(m-5)+' 15Q'+(m+3)+' 8 '+(m+8)+' 14L'+(m+6)+' 20 '+(m-1)+' 21Z':
      happy?'M'+(m-6)+' 14Q'+(m+1)+' 17 '+(m+9)+' 12Q'+(m+5)+' 22 '+(m-1)+' 20Z':
      'M'+(m-5)+' 16Q'+(m+2)+' 15 '+(m+8)+' 15L'+(m+4)+' 18 '+(m-4)+' 17Z';
    shape(c,mouth,'#74394d',undefined);
    if(happy||emotion==='shock')shape(c,'M'+(m-3)+' 15Q'+(m+3)+' 16 '+(m+7)+' 13L'+(m+3)+' 17Z','#fff1d2');
    if(emotion==='joy'){
      line(c,[[near-14,9],[near-10,10]],'#cb635d',1.25);
      line(c,[[near-11,8],[near-7,9]],'#db7269',1.25);
    }
  }
  const fringe=spiky?'M-27 12L-35-4 -30-4 -42-17 -31-16 -35-34 -19-30 -21-43 -5-34 7-43 15-34 31-38 25-30 40-25 32-20 37-14 20-21 25-9 4-20-1-10 -9-16 -13 4 -20-2 -22 15Z':
    p.teacher?'M-30 11Q-39-13-25-30Q-9-46 15-36Q35-29 37-12L27-11Q19-23 8-27Q2-14-9-9L-18 1-22 13Z':
    girl?'M-30 11Q-38-15-25-27Q-7-43 15-35Q33-31 37-13Q24-17 14-26Q13-16 1-12L-1-18Q-9-7-16 0L-21 15Z':
    'M-29 10Q-39-15-25-28Q-2-43 23-33L34-24 37-13 25-19 26-12 8-21 -4-14 -10-4 -15-7 -22 15Z';
  shape(c,fringe,hair,ink,1.35);
  shape(c,spiky?'M-30-4L-42-17 -31-16 -35-34 -19-30 -21-43 -5-34 7-43 15-34 31-38 25-30 40-25':
    p.teacher?'M-30-3Q-36-23-16-37Q8-48 27-30L35-18':
    'M-30 2Q-36-16-25-27Q-7-43 15-35Q33-31 37-13',undefined,col,1.38);
  shape(c,'M-28-17Q-15-31 5-31L-7-26 5-27 -7-21 -21-19 -16-15 -27-11Z','#7f80a080');
  shape(c,'M9-31Q27-28 34-19L20-23 23-20 15-26Z',tint(col,'#e2775d',.55));
  for(let i=0;i<5;i++)shape(c,'M'+(-23+i*8)+' '+(-23-i*2)+'Q'+(-26+i*9)+' -13 '+(-24+i*6)+' '+(-2+i%3*3),undefined,'#8c75aa64',.62);
  if(q>.21){
    ellipse(c,-19+q*4,6,4.7,6.6,'#de8e79','#743956',.9,-.29);
    shape(c,'M-17 8Q-20 1-13 3',undefined,'#9c4c58',1);
    if(girl)ellipse(c,-16+q*4,12,1.36,2.73,tint(p.scarf,'#fff6ca',.66));
  }
  if(p.glasses){
    const lens=(x:number,s:number)=>{local(c,x,-.5,0,s,1);shape(c,'M-11-7L11-7 12-3 10 7Q1 11-8 7L-11 2Z','#76ddff26','#171e3d',1.65);
      shape(c,'M-7-6H-3L-7 6-9 3ZM2-6H7L-1 8-4 7Z','#e3f9ff75');
      shape(c,'M-10-6H11',undefined,'#aedcff',.7);c.restore()};
    if(q<.76)lens(far,.9-q*.84);
    lens(near,1);
    line(c,[[near-11,-4],[near-16,-6],[far+7,-5]],'#262540',1.4);
    line(c,[[-17,0],[near-11,-4]],'#282641',1);
    spark(c,near+10,-6,2.3+glint*5,'#41daff',-.12);
  }
}
export type Portrait = {x:number;y:number;k:number;f:number;dir?:1|-1;yaw?:number;tilt?:number;emotion?:Emotion;light?:string;glint?:number;back?:boolean};
export function portrait(c:C,p:Person,o:Portrait){
  const col=o.light??blue;
  local(c,o.x,o.y,0,(o.dir??1)*o.k,o.k);
  c.rotate(o.tilt??0);
  locks(c,p,o.f,col);face(c,p,o.f,o.yaw??.65,o.emotion??'focus',o.glint??.13,col,o.back);
  c.restore();
}
function segment(c:C,l:number,w1:number,w2:number,color:string,rim:string,heavy=false){
  const shade=tint(color,'#0c122c',.68);
  poly(c,[[-5,-w1*.8],[6,-w1],[l*.68,-w2*.88],[l+3,-w2],[l+4,w2*.8],[l*.76,w2],[4,w1],[-5,w1*.66]],grad(c,0,-w1,0,w1,tint(color,'#fbe1bd',.47),color,shade,'#131b35'),ink,1.12);
  poly(c,[[13,-w1*.67],[l*.37,-w1*.2],[l*.85,-w2*.35],[l*.52,w2*.12],[l*.77,w2*.71],[7,w1*.82]],shade);
  line(c,[[1,-w1*.89],[l*.57,-w2*.91],[l+1,-w2*.97]],rim,heavy?1.45:1.12);
  line(c,[[l*.48,-w1*.73],[l*.54,w2*.63]],tint(color,'#f7cc99',.39),.75);
}
function glove(c:C,open:number,color:string,rim:string){
  shape(c,open>.6?'M-2-6L8-8 15-17Q18-19 18-16L15-9 25-12Q30-12 26-8L19-5 27-4Q30-2 26 0L19 1 24 4Q26 6 22 7L15 5 17 10 7 9-2 6Z':
    'M-3-7L7-11 22-8 25-1 21 8 8 11 -3 7Z',
    grad(c,0,-10,0,10,'#4b5279',ink,'#291e39'),rim,1.05);
  shape(c,'M3-4L11-7 16-4 13 2 6 5Z',tint(color,'#22213f',.4),'#baa589',.65);
  if(open<.6)shape(c,'M18-5L23-4M17-1L24 0M17 3L23 4',undefined,'#a7828c',.72);
}
function arm(c:C,x:number,y:number,a:number,b:number,color:string,rim:string,open:number,far=false,fistPower=0){
  local(c,x,y,a);
  const width=far?10:12;
  segment(c,31,width,8.8,color,rim);
  local(c,29,0,b);
  segment(c,26,8.8,7.4,color,rim);
  poly(c,[[18,-7.6],[26,-8],[26,8],[18,7.6]],grad(c,0,-8,0,8,rim,tint(color,'#6b5060',.75)),ink,1);
  local(c,27,0,open>.6?-.12:.07);
  glove(c,open,color,rim);
  if(fistPower)spark(c,13,-3,3.8+fistPower*7,'#ffc745',-.05);
  c.restore();c.restore();c.restore();
}
function leg(c:C,hip:P,foot:P,far:boolean,rim:string,down:boolean,air:boolean,seated?:Pose){
  const dx=foot[0]-hip[0],dy=foot[1]-hip[1],d=clip(hypot(dx,dy),5,123), a=atan2(dy,dx);
  const l1=65,l2=60,k1=clip((d*d+l1*l1-l2*l2)/(2*d*l1),-1,1);
  const direction=down?(far?.47:-.56):1;
  const bent=seated==='sit'||seated==='kneel';
  const knee:P=bent?
    seated==='sit'?[far?-41:35,far?-26:-31]:[far?-26:34,far?-12:-40]:
    [hip[0]+cos(a-Math.acos(k1)*direction)*l1,hip[1]+sin(a-Math.acos(k1)*direction)*l1];
  const kneeA=atan2(knee[1]-hip[1],knee[0]-hip[0]), upper=hypot(knee[0]-hip[0],knee[1]-hip[1]);
  const a2=atan2(foot[1]-knee[1],foot[0]-knee[0]),ll=hypot(foot[0]-knee[0],foot[1]-knee[1]);
  local(c,...hip,kneeA);
  segment(c,upper,far?13:15,10,far?'#213451':'#353358',rim,true);c.restore();
  local(c,...knee,a2);
  segment(c,ll,10,7.3,far?'#21304f':'#363551',rim);
  poly(c,[[ll-18,-8],[ll-2,-8],[ll+2,8],[ll-20,8]],grad(c,0,-8,0,8,'#545a76','#10172e'),ink,1.13);
  for(let i=0;i<3;i++)line(c,[[ll-5-i*4,-6],[ll-7-i*4,3]],'#9093b188',.8);
  c.restore();
  local(c,...foot,down?.2:air?.31:0,far?.93:1,1);
  shape(c,'M-8-16L9-15 11-8 27 0 30 5 26 8 -10 8 -13 4Z',grad(c,0,-15,0,8,'#353e60','#202b45','#0a102b'),ink,1.3);
  shape(c,'M-7-14L8-13 12-8 26 0 28 4M-11 5H27',undefined,rim,1.18);
  shape(c,'M7-9L17-7M10-5L21-3M13-2L24 0',undefined,'#d7b88ca8',.73);
  c.restore();
}
function scarf(c:C,p:Person,f:number,power:number,light:string,x=0,y=-70,relaxed=false){
  local(c,x,y);
  const w=sin(f*.19+p.number*.31),q=cos(f*.12+p.number*.7), end=-91-power*29;
  const silk=grad(c,5,-18,end,28,tint(p.scarf,'#fff8ca',.52),p.scarf,tint(p.scarf,'#9e3a49',.43),p.scarf);
  if(relaxed){
    const d=p.teacher?9:-15;
    shape(c,'M8-6Q0 12 '+(d-9)+' 25Q'+(d-25)+' 50 '+(d-20+w*3)+' 66L'+(d-7+w*3)+' 67Q'+(d-9)+' 42 '+(d+7)+' 26Q'+(d+20)+' 6 20-6Z',silk,light,1.1);
    shape(c,'M11-2Q5 18 '+(d-4)+' 32T'+(d-13+w*3)+' 65',undefined,'#fff5c786',1);
    c.restore();return;
  }
  c.beginPath();c.moveTo(7,-5);c.bezierCurveTo(-25,-5+w*11,-53,-32+q*12,end,-21+w*19);
  c.lineTo(end+18,-10+w*19);c.lineTo(end-1,6+w*19);
  c.bezierCurveTo(-59,-17+q*13,-34,26+w*4,6,10);c.closePath();
  c.fillStyle=silk;c.fill();c.lineWidth=1.25;c.strokeStyle=light;c.stroke();
  c.beginPath();c.moveTo(2,4);c.bezierCurveTo(-37,12,-61,-22+q*11,end+6,-13+w*19);
  c.lineWidth=1.15;c.strokeStyle='#fff2c2b3';c.stroke();
  c.restore();
}
function coat(c:C,p:Person,f:number,light:string,yaw:number,back:boolean,power:number,down:boolean){
  const co=p.coat, rim=light, cool='#92dfff', dark=tint(co,'#0e1435',.64),mid=tint(co,'#162449',.35);
  const width=1-yaw*.24,w=sin(f*.17+p.number*.45)*(down?.15:1),len=p.teacher?32:17;
  local(c,0,0,0,width,1);
  const tail=[-55-28*power,-37+10*w+len] as P;
  const q=new Path2D();
  q.moveTo(-15,-72);q.quadraticCurveTo(-29,-77,-39,-61);q.lineTo(-36,-39);q.lineTo(-25,-12);
  q.bezierCurveTo(-40,7,tail[0]+12,tail[1]-12,...tail);q.lineTo(tail[0]+23,tail[1]-4);q.lineTo(tail[0]+11,tail[1]+7);
  q.bezierCurveTo(-40,tail[1]+19,14,22+len,31,11+len);q.lineTo(22,-16);q.lineTo(31,-47);q.lineTo(21,-69);q.closePath();
  shape(c,q,grad(c,-49,-43,32,-28,tint(co,'#7bb4ee',.34),dark,mid,co,tint(co,'#fbb36c',.49)),ink,1.8);
  shape(c,'M-38-59L-33-33 -23-12Q-34 8 '+tail[0]+' '+tail[1],undefined,cool,1.55);
  poly(c,[[-32,-57],[-14,-57],[7,-35],[-9,-38],[-1,-26],[-21,-33],[-11,-12],[-27,-19]],dark);
  poly(c,[[-24,-12],[-11,-21],[4,-10],[-17,15],[tail[0]+12,tail[1]+5],[-16,15]],dark);
  poly(c,[[5,-11],[22,-17],[29,8+len],[13,15+len],[18,8],[7,14]],tint(co,'#e58f72',.32));
  shape(c,'M21-69L31-47 22-16 31 '+(11+len)+'Q-10 '+(25+len)+' '+(tail[0]+12)+' '+(tail[1]+8),undefined,rim,1.65);
  if(!back){
    poly(c,[[-15,-71],[4,-56],[23,-69],[24,-53],[9,-41],[-1,-49],[-8,-42],[-22,-60]],grad(c,-19,-72,20,-45,'#a1d4fa',dark,mid,tint(co,'#ffc98d',.45)),ink,1.1);
    line(c,[[10,-42],[4,-17],[9,9+len]],tint(co,'#f5c492',.44),.82);
    for(let i=0;i<3;i++){ellipse(c,16-i*1.5,-35+i*8,1.65,1.8,'#ffe6a3','#7b514f',.48)}
  }else{
    shape(c,'M-29-56Q-4-44 23-55M-2-50L-7-17',undefined,'#f6d1a186',.89);
    poly(c,[[-10,-52],[1,-56],[5,-45],[-3,-37]],mid,'#b6c9d577',.62);
  }
  shape(c,'M-28-17Q-5-12 23-19L23-10Q-4-5-32-9Z','#131a36','#b2958890',1);
  if(!back){shape(c,'M8-14L20-17 21-8 8-7Z','#aa784b','#f8ce8b',1.3);shape(c,'M11-12L17-13 17-10 11-9Z','#48313d')}
  if(p.teacher)for(let i=0;i<4;i++)line(c,[[-3+i*6,8],[1+i*5,20+len]],'#ffd6a86e',.7);
  c.restore();
}
export function castShadow(c:C,x:number,y:number,k:number,strength=1,len=1){
  if(k<=0||strength<=0)return;
  local(c,x,y-1,0,k*57*len,k*13);
  opacity(c,strength,()=>rect(c,-1,-1,2,2,radial(c,0,0,1,'#060e2de6','#06112483','#07153000')));
  c.restore();
}
export function actor(c:C,p:Person,o:Rig){
  const requestedPose=o.pose??'ready';
  // Keep finale bodies in the same standing pose even when earlier staging
  // assigned the lower photo row legacy seated/kneeling labels.
  const pose=o.relaxed&&(requestedPose==='sit'||requestedPose==='kneel')?'photo':requestedPose;
  const toPose=o.relaxed&&(o.to==='sit'||o.to==='kneel')?'photo':o.to;
  const k=o.k*p.height,dir=o.dir??1,col=o.light??warm;
  if(k<.035||(o.alpha??1)<=0)return;
  const v=((p.number*17)%11)/10;
  const a=stance(pose,o.f,v*3.1);
  const b=toPose?blendPose(a,stance(toPose,o.f,v*3.1),clip(o.blend??0)):a;
  const down=pose==='down'||toPose==='down'&&(o.blend??0)>.68;
  const air=pose==='air'||pose==='recoil',back=o.back??false,q=o.yaw??.69,power=o.power??0;
  const emo=o.emotion??(pose==='down'||pose==='recoil'?'hurt':pose==='joy'||pose==='wave'||pose==='sit'?'joy':'focus');
  const scarfOn=o.scarf??!p.teacher;
  if(o.shadow!==false)castShadow(c,o.x,o.y,k,air?.43:.83,down?1.44:1);
  local(c,o.x,o.y,0,dir*k,k);c.globalAlpha*=o.alpha??1;
  const fx=down?.25:1, stanceScale=q<.25&&pose!=='run'?.73:1;
  const shift=b.shift;
  const seated=o.relaxed?pose:undefined;
  leg(c,[shift-8,b.hip+1],[b.rear[0]*stanceScale,b.rear[1]],true,blue,down,air,seated);
  leg(c,[shift+8,b.hip+2],[b.front[0]*stanceScale,b.front[1]],false,col,down,air,seated);
  local(c,shift,b.hip,b.tilt+(o.lean??0));
  const headX=2+q*7,headY=-89,angle=b.head+(p.number%5-2)*.035;
  local(c,headX,headY,angle,.9);
  if(o.relaxed&&q<.34&&p.gender==='female'&&!p.teacher&&!p.hair.includes('buns')){
    local(c,-2,2,-.18,.62,.77);locks(c,p,o.f,col);c.restore();
  }else locks(c,p,o.f,col);
  c.restore();
  if(scarfOn&&!o.relaxed){
    if(down){
      local(c,0,-70,-b.tilt+.12);scarf(c,p,o.f*.19,0,col,0,0);c.restore();
    }else scarf(c,p,o.f,power+(pose==='run'?.42:0),col);
  }
  const armSpan=mix(21,12,q);
  arm(c,armSpan,-59,b.far[0]+v*.09,b.far[1],tint(p.coat,slate,.4),blue,b.open,true);
  coat(c,p,o.f,col,q,back,power,down);
  if(scarfOn&&o.relaxed)scarf(c,p,o.f,0,col,0,-68,true);
  local(c,headX,headY,angle,.9);
  face(c,p,o.f,q,emo,o.glint??.12,col,back);c.restore();
  if(scarfOn){
    const w=30-q*7;
    const collar=new Path2D('M'+(-w)+' -76Q0 -64 '+w+' -74L'+(w+3)+' -66 '+(w-1)+' -57Q4 -49 '+(-w-3)+' -63Z');
    shape(c,collar,grad(c,-w,-78,w,-57,tint(p.scarf,'#fff5c6',.61),p.scarf,tint(p.scarf,'#a74950',.48)),ink,1.24);
    shape(c,'M'+(-w)+' -76Q0 -64 '+w+' -74L'+(w+3)+' -66',undefined,col,1.2);
    shape(c,'M'+(-w+2)+' -71Q0 -57 '+(w-1)+' -66L14 -59 6 -57Z',tint(p.scarf,'#9d4c58',.44));
  }
  const sx=q<.26?-15:-18;
  const ar=b.near[0]+(v-.5)*.18*fx;
  arm(c,sx,-56,ar,b.near[1]+(v-.5)*.13,p.coat,col,b.open,false,power);
  c.restore();c.restore();
}
export function handPoint(p:Person,o:Rig):P{
  const v=((p.number*17)%11)/10;
  const requestedPose=o.pose??'ready';
  const pose=o.relaxed&&(requestedPose==='sit'||requestedPose==='kneel')?'photo':requestedPose;
  const toPose=o.relaxed&&(o.to==='sit'||o.to==='kneel')?'photo':o.to;
  const a=stance(pose,o.f,v*3.1), b=toPose?blendPose(a,stance(toPose,o.f,v*3.1),clip(o.blend??0)):a;
  const q=o.yaw??.69, a1=b.near[0]+(v-.5)*.18, a2=a1+b.near[1]+(v-.5)*.13, t=b.tilt+(o.lean??0);
  const x=(q<.26?-15:-18)+29*cos(a1)+38*cos(a2),y=-56+29*sin(a1)+38*sin(a2),k=o.k*p.height;
  return [o.x+(o.dir??1)*k*(b.shift+x*cos(t)-y*sin(t)),o.y+k*(b.hip+x*sin(t)+y*cos(t))];
}
export function looseScarf(c:C,x:number,y:number,k:number,f:number,angle=0){
  local(c,x,y,angle,k);
  shape(c,'M-29-8C-17-12-5-5 1-6Q18-14 34-5L55-3 54 5 34 7Q13 0 6 8Q-1 15-20 8L-36 11Z',
    grad(c,-28,-5,15,14,'#fff9ae','#f0ba47','#a5572f','#f5bd4f'),'#fff2a8',1);
  shape(c,'M-31 6Q-13-1-5 4Q4 9 12 2Q22-4 39 4',undefined,'#ffffbb',.9);
  for(let i=0;i<5;i++)line(c,[[52,-3+i*1.8],[58+sin(f*.17+i)*2,-3+i*2]],'#ffd779',.8);
  c.restore();
}

