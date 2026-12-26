import type {Student} from '../types';
import {students} from '../data';
import {C,anchor,grad,glow,local,oval,path,spark,cos,sin,random,project,ground,surface,tone,stops} from './paint';
import {profile,locks} from './profile';

const key='#ffe587',blue='#72dfff',ink='#090e29';
function glove(c:C,fist:boolean){
  if(fist){
    path(c,'M-6-14L20-28 39-20 43 6 32 23 1 19Z',ink,key,2);
    path(c,'M0-6L16-20 30-18 33-11 22-9 18-3Z','#455182');
    path(c,'M38-12L23-9M42-3L24 0M42 6L25 8',undefined,'#db8667',1.5);
  }else{
    path(c,'M-6-18L9-22 21-49Q29-57 30-46L25-25 57-41Q70-43 63-33L36-15 71-21Q83-19 75-11L41-2 70 0Q78 5 70 9L38 10 56 17Q63 24 54 25L24 19 9 24 -7 19Z',
      grad(c,0,-17,53,5,'#212748','#433248','#fb9961'),key,2.2);
    path(c,'M4-14L21-22 37-15 30 7 12 14Z','#272034','#ffb751',1.2);
    path(c,'M7-2L19-13 29-3 17 7Z',key);
  }
}
function sleeve(c:C,s:Student,x:number,y:number,a:number,b:number,far:boolean){
  const col=s.appearance.coatColor,shadow=tone(col,'#080c2a',far?.78:.61);
  local(c,x,y,a);
  const sleeve=grad(c,0,-35,3,32,tone(col,'#ffb055',.57),col,shadow,ink);
  path(c,'M-25-12Q-13-47 24-38L69-26 104-26 119 18 87 33 22 36Q-35 31-25-12Z',sleeve,ink,2);
  path(c,'M15-37L69-26 106-25',undefined,key,3);
  path(c,'M0 22L35-18 22 12 72 16 46 23 87 33 20 36Z',shadow);
  path(c,'M27-34Q44-20 37 32L49 32Q56-13 39-33Z',grad(c,32,-34,46,32,key,'#bc9076','#565881'));
  local(c,100,1,b);
  path(c,'M-18-20L58-33 90-29 91 25 47 32 -8 26 -22 14Z',
    grad(c,0,-32,0,31,tone(col,'#ffaa59',.63),col,shadow,ink),ink,2);
  path(c,'M-15-20L58-33 90-29',undefined,key,3);
  path(c,'M10 16L64 1 36 12 65 18 12 25Z',shadow);
  path(c,'M66-31L88-30 92 27 69 30Z',grad(c,76,-31,76,30,'#fff7d8','#ffc264','#704468'),ink,2);
  local(c,91,0,s.stt%2?-.14:.06);
  glove(c,s.stt===15||far&&s.stt%2===0);
  c.restore();c.restore();c.restore();
}
function uniform(c:C,s:Student,near:boolean){
  const coat=s.appearance.coatColor, scarf=s.appearance.scarfColor;
  const shade=tone(coat,'#080c2a',.61);
  const cloth=grad(c,-106,-270,85,-228,tone(coat,'#507fcc',.5),shade,coat,tone(coat,'#ffb82d',.56));
  const silk=grad(c,-25,-381,8,-318,tone(scarf,'#fff3be',.55),scarf,tone(scarf,'#c13325',.57));
  const pants=grad(c,0,-195,17,0,'#211337','#152043','#0a0d24');
  path(c,'M-60-202L-4-146 -66-108 -141-22 -183-35 -121-155Z',pants,blue,2);
  path(c,'M-176-32L-120-149 -65-183 -111-123 -103-131Z','#3c5182');
  path(c,'M-39-166L86-182 116-159 137-31 93-28 67-113 -8-104 -54-146Z',pants,key,2.6);
  path(c,'M39-150L108-159 81-144 115-131 78-133 123-45 98-42 65-113 -4-104Z','#3c3455');
  for(const [x,k] of [[-159,-1],[116,1]]){
    local(c,x,0,0,k,1);
    path(c,'M-23-57L24-53 25-31 55-16 56-4 49 0 -23 0 -28-8Z',ink,blue,2);
    path(c,'M-26-44L20-41M-25-36L21-33M28-29L13-23M36-23L25-18M-25-7L54-7',undefined,'#8995b1',3);
    path(c,'M23-36L32-26 53-17',undefined,key,2.3);
    c.restore();
  }
  const headAngle=s.stt===31?-.35:s.stt===34?-.12:s.stt===18?-.43:-.24;
  local(c,67,-433,headAngle);locks(c,s);c.restore();
  sleeve(c,s,71,-322,s.stt===34?.38:s.stt===18?.17:near?-.16-(s.stt%4)*.11:-.67,s.stt===34?-.72:-.48,true);
  path(c,'M27-359L88-336 83-261 65-224 80-169Q-18-125-186-165L-130-183 -162-188Q-93-200-67-269L-44-327Z',cloth,ink,3);
  path(c,'M-43-318L-67-262Q-91-197-160-188L-130-183 -180-165',undefined,blue,3);
  path(c,'M29-315L-22-251 -94-203 -59-207 -131-174 -25-183 22-227 -18-214 49-254Z',shade);
  path(c,'M62-214Q-15-162-152-166M84-306L52-221 64-165',undefined,'#f2c581',4);
  path(c,'M-67-239Q-14-216 65-234L65-214Q-11-193-82-224Z',ink,'#997391',2);
  path(c,'M14-228L46-231 48-210 16-207Z','#be7235','#ffde8d',3);
  for(let j=0;j<3;j++)oval(c,66-j*9,-279+j*20,4,4,'#fff3a2');
  // Flying tails attach underneath the collar.
  if(s.stt===31||s.stt===18){
    path(c,'M22-355C-57-292-130-246-272-316L-232-265 -274-253Q-91-186 29-329Z',silk,'#ffe381',2);
    path(c,'M0-328Q-85-234-213-253Q-99-260-72-294Z',tone(scarf,'#a73b38',.46));
    path(c,'M12-332Q-94-221-263-308',undefined,'#fff6c9',2.5);
  }else{
    path(c,'M31-349C-75-340-135-464-279-391Q-212-391-191-357L-225-351C-118-370-60-265 40-332Z',silk,'#ffe381',2);
    path(c,'M0-339Q-79-310-181-399Q-96-364-60-361Z',tone(scarf,'#821c27',.52));
    path(c,'M12-332Q-120-319-164-375T-279-391',undefined,'#fff6c9',2.5);
  }
  local(c,67,-433,headAngle);profile(c,s);c.restore();
  path(c,'M-4-391Q52-353 92-383L103-360 92-333Q41-314-20-355Z',silk,ink,2.2);
  path(c,'M-4-391Q48-355 92-383L103-360 92-333',undefined,key,3);
  path(c,'M-3-372Q37-342 89-364L53-345 81-347Q41-331-3-372Z',tone(scarf,'#98213f',.52));
  const a=s.stt===31?.17:s.stt===34?.8:s.stt===15?-.22:s.stt===18?.82:s.stt%2?.32:.52;
  const b=s.stt===34?-1.16:s.stt===31?-.56:s.stt===15?-.24:s.stt===18?-1.48:-.96;
  sleeve(c,s,1,-313,a,b,false);
  const hx=1+100*cos(a)+124*cos(a+b);
  const hy=-313+100*sin(a)+124*sin(a+b);
  glow(c,hx,hy,near?92:51,near?78:45,'#ff8d19',.79);
  if(near)spark(c,hx+22,hy-7,14);
}
export const blocking=[
  [31,219,1049],[18,1691,1038],[34,506,947],[15,1439,953],[16,37,851],[33,1896,849]
];
export function cast(){
  const keys=blocking.map(([id,u,v])=>({s:students.find(t=>t.stt===id)!,u,v,near:true}));
  const rest=students.filter(s=>!keys.some(k=>k.s===s));
  const row=rest.map((s,i)=>{
    const u=i<12?561+i*21.2:1042+(i-12)*20;
    const v=699+(i%2)*12+20*((u-958)/440)**2;
    return {s,u,v,near:false};
  });
  return [...keys,...row].map(o=>({...o,...anchor(o.u,o.v,167*o.s.appearance.heightScale)})).sort((a,b)=>b.z-a.z);
}
export type CastMember=ReturnType<typeof cast>[number];
export function shadow(c:C,o:CastMember){
  const k=o.h/506,side=o.u<881?1:-1;
  local(c,o.u,o.v,0,242*k,26*k);
  oval(c,0,0,1,1,stops(c.createRadialGradient(0,0,0,0,0,1),'#101139eb','#0c0d39b2','#0b155000'));
  c.restore();
  for(const x of [-159,125]){
    const u=o.u+x*k*side;
    oval(c,u,o.v,62*k,8*k,'#0f0b35bc');
    const [a,b]=ground(u,o.v);
    const p=project(a-side*39,0,b*.87);
    path(c,[[u-44*k,o.v],[u+45*k,o.v],[p[0]+44*k,p[1]],[p[0]-57*k,p[1]]],
      grad(c,u,o.v,...p,'#0c0a32b0','#13103f00'));
  }
}

export function channel(c:C){
  const r=random(819);
  c.save();c.globalCompositeOperation='lighter';
  for(const [x,y] of [[507,663],[731,699],[1218,620],[1424,699],[594,695],[1284,691]]){
    for(let i=0;i<4;i++){
      const d=new Path2D();
      d.moveTo(x,y);
      d.bezierCurveTo((x+850)*.5,r(716,788),r(788,1013),r(714,826),793,813);
      path(c,d,undefined,i%3?'#ffa81787':'#65edff8c',r(.6,1.9));
    }
    glow(c,x,y,93,48,'#ffa216',.5);
  }
  c.restore();
}

export function student(c:C,o:CastMember){
  const {u,v,s,near,h,lean}=o,side=u<881?1:-1;
  const k=h/506,scale=near?1.35:.36;
  const top=s.appearance.hairStyle==='ponytail'?672:552;
  const plate=surface(Math.ceil(638*scale),Math.ceil((top+13)*scale));
  plate.scale(scale,scale);plate.translate(300,top);
  uniform(plate,s,near);
  // Light the two sides of the silhouette independently with displaced mattes.
  const rim=surface(plate.canvas.width,plate.canvas.height);
  c.save();c.transform(k*side*(near?1:.81),0,-lean/506,k,u,v);
  const draw=(g:C,x=0,y=0)=>c.drawImage(g.canvas,-300+x,-top+y,638,top+13);
  for(const dir of [-1,1]){
    rim.globalCompositeOperation='copy';rim.drawImage(plate.canvas,0,0);
    rim.globalCompositeOperation='source-in';rim.fillStyle=dir===1?'#ffeb96':'#91faff';
    rim.fillRect(0,0,rim.canvas.width,rim.canvas.height);
    draw(rim,dir*(near?2.6:4),-2);
  }
  if(!near){
    plate.globalCompositeOperation='source-atop';
    plate.fillStyle=grad(plate,0,-506,0,0,'#324c9b55','#6dc8ff86');
    plate.fillRect(-300,-top,650,top+13);
  }
  draw(plate);
  c.restore();
}
