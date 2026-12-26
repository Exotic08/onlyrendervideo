import {C,P,W,H,PI,TAU,clip,cos,ellipse,glow,grad,label,line,local,mix,mod,opacity,poly,radial,rect,rng,shape,shard,sin,smooth,spark,surface,tint} from './paint';
import {kingData} from './cast';
import {secondsToMidnightAt} from './timing';

export type Place = 'plaza'|'gate'|'bridge'|'rift'|'tower'|'eclipse'|'reunion';
export type Camera = {x?:number;y?:number;z?:number;tilt?:number;shake?:number;roll?:number};
export type Stage = {place:Place;f:number;cam?:Camera;storm?:number;heat?:number;broken?:number;dark?:number;quiet?:boolean;suppressClockTower?:boolean};
const HORIZON=570;
const pal:Record<Place,{sky:string;light:string;edge:string;floor:string;accent:string}>={
  plaza:{sky:'#13153e',light:'#537fb1',edge:'#88d9fb',floor:'#466c9d',accent:'#ae66f5'},
  gate:{sky:'#090f31',light:'#285893',edge:'#7cedff',floor:'#3f6699',accent:'#662caa'},
  bridge:{sky:'#0b1638',light:'#5374a3',edge:'#9ce8ff',floor:'#3b75a5',accent:'#3acafe'},
  rift:{sky:'#161038',light:'#405aa3',edge:'#abe7ff',floor:'#445c99',accent:'#dd69db'},
  tower:{sky:'#100b28',light:'#40334e',edge:'#bce3f9',floor:'#4d405b',accent:'#faad68'},
  eclipse:{sky:'#0b0a2e',light:'#4e387d',edge:'#93e7ff',floor:'#4b477b',accent:'#f64186'},
  reunion:{sky:'#102c4b',light:'#558eb0',edge:'#c3f7f5',floor:'#7193b0',accent:'#ffc273'},
};
export const projection=(x:number,y:number,z:number):P=>{
  const s=880/Math.max(65,z);
  return [W/2+x*s,HORIZON+(132-y)*s];
};
export function camera(c:C,v:Camera={},f=0,depth=1){
  const d=v.shake??0,moveX=sin(f*2.63)*d+cos(f*3.69)*d*.3,moveY=sin(f*3.13)*d*.66;
  const z=1+((v.z??1)-1)*depth;
  c.translate(W/2+((v.x??0)+moveX)*depth,H/2+((v.y??0)+moveY)*depth);
  c.rotate(((v.roll??0)+sin(f*2.41)*d*.0017)*depth);
  c.scale(z,z);c.transform(1,0,(v.tilt??0)*depth*.075,1,0,0);c.translate(-W/2,-H/2);
}
const cached=new Map<string,HTMLCanvasElement>();
function plate(place:Place,plane:string,painter:(g:C)=>void){
  const id=place+':'+plane;
  const old=cached.get(id);
  if(old){cached.delete(id);cached.set(id,old);return old}
  if(cached.size>=12){
    const first=cached.keys().next().value!;
    cached.get(first)!.width=1;cached.delete(first);
  }
  const g=surface(1900,1100);g.scale(.8,.8);g.translate(226,145);g.lineJoin='round';g.lineCap='round';painter(g);
  cached.set(id,g.canvas);return g.canvas;
}
function drawPlate(c:C,p:HTMLCanvasElement){c.drawImage(p,-226,-145,2375,1375)}
function cloudPlate(c:C,key:number,p:typeof pal[Place],storm:number){
  const r=rng(key),grid=Float32Array.from({length:32768},()=>r());
  const value=(x:number,y:number)=>grid[(x&255)+((y&127)<<8)];
  function noise(x:number,y:number){
    const u=Math.floor(x),v=Math.floor(y),a=x-u,b=y-v;
    const k=a*a*(3-2*a),l=b*b*(3-2*b);
    return mix(mix(value(u,v),value(u+1,v),k),mix(value(u,v+1),value(u+1,v+1),k),l);
  }
  const g=surface(624,258),img=g.createImageData(624,258);
  for(let y=0;y<258;y++)for(let x=0;x<624;x++){
    let u=x/83,v=y/38+sin(x*.012)*.57;
    let n=0,a=.54;
    for(let i=0;i<5;i++){n+=noise(u,v)*a;a*=.51;[u,v]=[1.81*u+v*.91,1.81*v-u*.91]}
    const edge=clip((n-.41+(y-120)*.00018)*2.9);
    const k=4*(x+y*624), bright=clip((.68-n)*2.2);
    img.data[k]=12+bright*(68+storm*28);
    img.data[k+1]=12+bright*(78-storm*31);
    img.data[k+2]=31+bright*117;
    img.data[k+3]=edge*(178+storm*63);
  }
  g.putImageData(img,0,0);
  c.drawImage(g.canvas,-230,-117,2390,817);
  glow(c,600,224,705,280,p.accent,.20*storm);
}
function atmosphere(c:C,place:Place){
  const p=pal[place],r=rng(350+place.length*19),night=place==='eclipse'||place==='rift';
  rect(c,-260,-155,2460,1410,grad(c,0,-110,0,780,'#060b22',p.sky,tint(p.light,'#272650',.33),p.edge));
  const mx=place==='eclipse'?452:place==='rift'?1500:place==='plaza'?1210:330,my=place==='eclipse'?176:160;
  glow(c,mx,my,460,289,p.accent,night?.52:.37);
  glow(c,mx,my,210,210,night?'#b865ff':'#55d9ff',.46);
  for(let i=0;i<610;i++){
    const x=r(-230,2150),y=r(-128,589),z=r()**4;
    ellipse(c,x,y,.33+z*1.23,.33+z*1.23,i%6?'#d3faff6e':'#ffedc5bf');
    if(z>.974)spark(c,x,y,1.5+z*3,'#87dfff');
  }
  for(let j=0;j<3;j++){
    const col=place==='reunion'?(j%2?'#ffc562':'#57ecd2'):j===0?'#774ee4':j===1?'#22bbf0':'#5784ea';
    c.globalCompositeOperation='lighter';
    for(let x=-240;x<2160;x+=5.5){
      const a=x*.0055+j*1.21,y=149+70*sin(a)+34*cos(a*1.72)+46*j;
      const dx=(x-1120)*.12,dy=r(55,193);
      line(c,[[x,y+26],[x+dx,y-dy]],grad(c,x,y+26,x+dx,y-dy,col+'00',[.17,col+(j===1?'88':'45')],[.5,col+'27'],col+'00'),6.8);
    }
    c.globalCompositeOperation='source-over';
  }
  cloudPlate(c,874+place.length,p,night?.95:place==='reunion'?.05:.46);
  glow(c,mx,my,98,95,place==='reunion'?'#ffe6ac':'#82e7ff',.73);
  local(c,mx,my,-.53);
  shape(c,'M11-45A47 47 0 1 0 40 24A43 43 0 0 1 11-45Z',place==='reunion'?'#fff3bd':'#e1fbff');
  c.restore();spark(c,mx-30,my+27,5,'#aaf3ff');
}
function ridge(c:C,place:Place){
  const p=pal[place],r=rng(442);
  for(let d=0;d<3;d++){
    const ps:P[]=[[-250,780]];
    for(let i=0;i<45;i++){
      const x=-260+i*57+r(-22,15),y=HORIZON-75+26*d-r(0,109)*sin(i*.34+.6)**2+r(-20,20);
      ps.push([x,y]);
    }
    ps.push([2220,780]);
    poly(c,ps,grad(c,0,373,0,693,tint(p.sky,p.light,.18+d*.14),tint(p.light,p.edge,.28+d*.20)));
    for(let i=1;i<ps.length-2;i++){
      const [x,y]=ps[i],nx=ps[i+1][0];
      poly(c,[[x,y],[nx-12,y+67],[nx-36,y+30],[x-11,y+32]],i%2?'#9fe9ff12':'#d3f9ff1d');
    }
  }
}
export function clockFace(c:C,x:number,y:number,r:number,seconds:number,color='#a8f7ff',warm=false){
  const hour=seconds*TAU/43200,min=seconds*TAU/3600;
  glow(c,x,y,r*1.9,r*1.66,color,.23);
  local(c,x,y);
  ellipse(c,0,0,r*1.035,r*1.035,grad(c,-r,-r,r,r,warm?'#c8a06e':'#a6dceb','#172946','#12152b'),'#fbf0cf88',r*.018);
  ellipse(c,0,0,r*.958,r*.958,grad(c,-r,-r,r,r,'#125071','#0a1530','#182138'),color,r*.042);
  for(const k of [.91,.82,.68,.62,.54,.14])ellipse(c,0,0,r*k,r*k,undefined,k>.7?color:color+'66',r*.013);
  for(let j=0;j<60;j++){
    const a=j*TAU/60,x=cos(a)*r,y=sin(a)*r,d=j%5?.086:.19;
    line(c,[[x*.87,y*.87],[x*(.88-d),y*(.88-d)]],j%5?color+'b0':'#fff6d0',r*(j%5?.012:.035));
    if(!(j%5))poly(c,[[x*.55,y*.55],[x*.49-y*.04,y*.49+x*.04],[x*.43,y*.43],[x*.49+y*.04,y*.49-x*.04]],color+'b0');
  }
  for(let j=0;j<12;j++){
    const a=j*TAU/12-PI/2,xx=cos(a),yy=sin(a);
    spark(c,xx*r*.74,yy*r*.74,j%3===0?r*.023:r*.012,warm?'#ffe5ae':color);
    if(r>90){
      c.save();c.translate(xx*r*.67,yy*r*.67);c.rotate(a+PI/2);
      label(c,['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][j],0,r*.028,
        Math.max(7,r*.073),{color:warm?'#fff3d5':'#d7f8ff',face:'Georgia, serif',max:r*.23});
      c.restore();
    }
  }
  for(const [a,l,k,h] of [[hour,.49,.067,'#f6ffff'],[min,.73,.043,color],[seconds*TAU/60,.82,.016,warm?'#fff2ba':'#ff7f9f']] as const){
    local(c,0,0,a);
    poly(c,[[0,-r*l],[r*k,-r*l*.72],[r*k*.6,r*.12],[-r*k*.6,r*.12],[-r*k,-r*l*.72]],h);
    c.restore();
  }
  ellipse(c,0,0,r*.09,r*.09,'#0d1730',color,r*.022);
  ellipse(c,0,0,r*.047,r*.047,'#fff7cc','#fcffed',r*.008);
  spark(c,0,0,Math.max(2.7,r*.025),'#fffce1');
  c.restore();
}
function tower(c:C,x:number,y:number,w:number,h:number,seed:number,p:typeof pal[Place],clock=false){
  const r=rng(seed),d=w*.37,side=x>1050?-1:1,l=x-w/2,u=x+w/2,top=y-h;
  poly(c,[[l,top],[u,top],[u,y],[l,y]],grad(c,l,top,u,y,tint(p.sky,p.light,.35),p.sky,tint(p.light,p.edge,.18)),p.light,1.5);
  const s=side===1?u:l;
  poly(c,[[s,top],[s+d*side,top+d*.28],[s+d*side,y-d*.12],[s,y]],grad(c,s,0,s+d*side,0,p.light,p.sky),p.light,1.3);
  poly(c,[[l-w*.12,top+1],[x-w*.07,top-w*1.03],[u+w*.12,top+1]],grad(c,l,0,u,0,p.sky,p.light,p.sky),p.edge+'a0',1.6);
  poly(c,[[x-w*.07,top-w*1.03],[u+w*.12,top+1],[x+w*.31,top-w*.45]],p.sky,p.light,1.2);
  poly(c,[[l-w*.12,top+1],[x-w*.07,top-w*1.03],[l+w*.10,top+3]],p.edge+'37');
  line(c,[[x-w*.07,top-w*1.16],[x-w*.07,top-w*1.03]],p.edge,1.4);
  for(let row=0;row<5;row++){
    const yy=top+row*h/5;
    line(c,[[l,yy],[u,yy],[s+d*side,yy+d*.27]],p.edge+'77',row===0?2:1);
    if(row===0&&clock)continue;
    for(let j=0;j<4;j++){
      const xx=l+w*(j+.63)/4.18, hh=h*.102,ww=w*.095;
      const col=r()>.51?(r()>.34?p.edge+'a0':'#ffe694cd'):p.sky;
      poly(c,[[xx,yy+hh*.27],[xx+ww*.55,yy],[xx+ww,yy+hh*.25],[xx+ww,yy+hh],[xx,yy+hh]],col,p.light,1);
      line(c,[[xx+ww*.52,yy+hh*.15],[xx+ww*.52,yy+hh]],p.light,1.35);
    }
  }
  for(let i=0;i<Math.min(32,w*.38);i++){
    const xx=r(l-w*.03,u+w*.008),n=r(.015,.14)*w;
    poly(c,[[xx-w*.02,top],[xx+w*.02,top],[xx,top+n]],p.edge+(i%3?'93':'db'));
  }
}
function cottage(c:C,x:number,y:number,k:number,seed:number,p:typeof pal[Place],warm=false){
  local(c,x,y,-.022,k);
  const r=rng(seed),w=r(143,187),h=r(133,178),d=w*.31,top=-h;
  const wall=warm?'#283653':'#182a49', roof=warm?'#4e5272':'#273e63';
  glow(c,0,-h*.25,w*.92,h*.83,warm?'#ffab63':'#61cafa',.17);
  poly(c,[[-w*.5,0],[w*.5,0],[w*.5,top],[0,top-56],[-w*.5,top]],grad(c,-w*.5,top, w*.45,0,tint(wall,'#688096',.45),wall,'#10182d'),warm?'#d6c59b':'#9cc5db',1.7);
  poly(c,[[w*.5,top],[w*.5+d,top+13],[d+4,top-41],[0,top-56]],grad(c,w*.5,top,w*.5+d,top,roof,'#17223b'),'#9fadc5',1.1);
  poly(c,[[-w*.62,top+3],[0,top-69],[w*.62,top+3],[w*.53,top+15],[0,top-49],[-w*.52,top+15]],
    grad(c,-w*.33,top-56,w*.46,top+7,warm?'#a18780':'#6086a5',roof,warm?'#514860':'#192947'),'#d3e8e7',2.4);
  poly(c,[[0,top-69],[w*.62,top+3],[w*.22,top-48]],warm?'#d8c9aa':'#c0e1ef51');
  for(let j=0;j<2;j++){
    const px=(j?1:-1)*w*.27,wy=top+h*.43;
    rect(c,px-16,wy-19,32,43,warm?'#ffc66a':'#64c8f6');
    rect(c,px-21,wy-24,42,4,warm?'#f7dfa1':'#b4ecff');
    line(c,[[px,wy-21],[px,wy+21]],'#4a5365',2);
    line(c,[[px-19,wy],[px+19,wy]],'#4a5365',1.8);
    glow(c,px,wy,warm?40:34,warm?47:34,warm?'#ffbd61':'#41bdf2',warm?.30:.17);
  }
  poly(c,[[-25,0],[-24,-79],[-12,-92],[12,-92],[24,-79],[25,0]],grad(c,-22,-81,22,0,'#4d4055','#171b2e','#0d1427'),'#b6a88d',1.7);
  rect(c,-16,-61,32,3,warm?'#d9b968':'#9ab5d0');
  for(let i=0;i<9;i++){
    const xx=-w*.47+i*w*.117,drip=r(17,42);
    line(c,[[xx,top+12],[xx+3,top+drip]],warm?'#f9e2afc7':'#dbf8ffd2',r(2,4));
  }
  line(c,[[-w*.5,top+8],[0,top-54],[w*.5,top+8]],warm?'#f9e7bb':'#e5ffff',3);
  if(warm){
    line(c,[[-w*.39,top+31],[0,top-27],[w*.38,top+31]],'#fff3c99c',1.3);
    for(let j=0;j<9;j++){
      const a=j/8,xp=(a-.5)*w*.69,yp=top+9+Math.abs(a-.5)*86;
      const col=['#ff624f','#ffd15c','#52e8cf','#88bcff'][j%4];
      glow(c,xp,yp,10,9,col,.35);ellipse(c,xp,yp,3.2,3.2,col,'#fff5d9',.9);
    }
  }else{
    line(c,[[-w*.36,top+26],[0,top-20],[w*.36,top+26]],'#bce8f6a0',1.3);
    for(let j=0;j<5;j++)spark(c,(j-2)*w*.12,top+23+Math.abs(j-2)*18,2.6,'#a6edff');
  }
  c.restore();
}
function streetLamp(c:C,x:number,y:number,k:number,warm:boolean){
  local(c,x,y,0,k);
  const metal=warm?'#8d6470':'#617e9c',lit=warm?'#ffc86b':'#86dfff';
  glow(c,0,-62,43,62,lit,.23);
  line(c,[[0,0],[-2,-90],[-4,-111]],metal,5);
  line(c,[[1,-3],[-1,-89],[-3,-109]],warm?'#e3b995':'#bddbee',1.3);
  poly(c,[[-30,-108],[-21,-125],[-8,-132],[10,-132],[24,-122],[28,-106],[22,-101],[-25,-101]],
    grad(c,-24,-128,22,-102,warm?'#c99a79':'#93b8d2',metal,'#24324b'),lit,1.5);
  poly(c,[[-18,-108],[-14,-121],[11,-121],[18,-108]],grad(c,0,-121,0,-105,lit+'d9',warm?'#ffb94899':'#4ca7e299'));
  for(const xx of [-20,20])line(c,[[xx,-103],[xx*1.22,-90],[0,-88]],metal,2);
  poly(c,[[-15,-132],[0,-143],[15,-132]],warm?'#e6c79f':'#a9d2e5',metal,1.3);
  spark(c,0,-143,4,lit);c.restore();
}
function castle(c:C,x:number,y:number,k:number,p:typeof pal[Place]){
  local(c,x,y,-.025,k);
  glow(c,0,-92,250,161,p.edge,.24);
  for(const [u,v,w,h] of [[-133,0,267,98],[-78,-55,154,102]] as const){
    poly(c,[[u,v],[u+w,v],[u+w,v-h],[u,v-h]],grad(c,u,v-h,u+w,v,p.light,'#1d3158',p.sky),p.edge+'9b',1.6);
    for(let n=1;n<4;n++)line(c,[[u+n*w/4,v-h*.88],[u+n*w/4,v]],p.edge+'40',1);
  }
  for(const [u,w,h] of [[-123,61,118],[-72,78,165],[51,73,148],[117,56,111]] as const){
    poly(c,[[u,0],[u+w,0],[u+w,-h],[u,-h]],grad(c,u,-h,u+w,0,p.light,'#24345d','#14213f'),p.edge+'a8',1.5);
    const cap=-h,mid=u+w*.5;
    poly(c,[[u-8,cap+3],[mid,cap-46],[u+w+8,cap+3]],grad(c,u,cap,u+w,cap,p.edge,'#4979a3',p.sky),p.edge,1.3);
    poly(c,[[mid,cap-46],[u+w+8,cap+3],[u+w*.55,cap-2]],'#dffcff59');
    rect(c,mid-9,cap+20,18,30,'#b6f3ffd4');
    glow(c,mid,cap+34,23,34,'#5ee3ff',.30);
    for(let j=0;j<3;j++)line(c,[[u+6,cap+43+j*25],[u+w-6,cap+43+j*25]],p.edge+'65',1.3);
  }
  poly(c,[[-43,0],[-40,-102],[40,-102],[43,0]],grad(c,-42,-97,42,0,'#557eab','#132340'),p.edge+'9a',1.4);
  shape(c,'M-31-18V-59Q0-100 31-59V-18Z',grad(c,0,-97,0,-14,'#ffd876','#53e7f9','#12304a'),'#d8f6ff',2.1);
  for(let i=0;i<4;i++){
    const q=i*TAU/4;
    spark(c,cos(q)*106,sin(q)*60-71,4.1,p.edge);
  }
  c.restore();
}
function pine(c:C,x:number,y:number,k:number,seed:number,warm=false){
  local(c,x,y,0,k);
  const r=rng(seed);
  poly(c,[[-7,-12],[6,-13],[7,9],[-7,10]],'#42272b','#d3bc8b',1);
  for(let i=3;i>=0;i--){
    const y=-61-i*38,w=72-i*11;
    poly(c,[[0,y-75],[w*.4,y-15],[w*.3,y-16],[w,y+15],[w*.63,y+19],[w*.79,y+33],[0,y+36],[-w*.9,y+27],[-w*.62,y+18],[-w,y+17],[-w*.42,y-19],[-w*.5,y-16]],grad(c,-w,y,w,y,warm?'#426d77':'#24518b',warm?'#0a263d':'#142e61','#0a122d'),warm?'#a8e1cb57':'#7cc5ed61',1.4);
    poly(c,[[0,y-75],[-w*.19,y-28],[-w*.07,y-29],[-w*.38,y-4],[-w*.84,y+14],[-w*.48,y+14],[-w*.58,y+19],[-w*.13,y+12],[w*.27,y+17],[w*.17,y+9],[w*.49,y+15],[w*.26,y-18]],warm?'#d1efe7b2':'#aee8ff9e');
    for(let j=0;j<(warm?8:5);j++){
      const a=r(-.79,.79),u=sin(a)*w*.79,v=y+13+cos(a)*18;
      const col=warm?['#ffca6d','#4fe5cd','#f16d69','#83bdff'][j%4]:['#94e6ff','#bbf6ff','#fbd990'][j%3];
      glow(c,u,v,warm?7:5.2,warm?7:5.2,col,warm?.29:.17);
      ellipse(c,u,v,warm?2.1:1.55,warm?2.1:1.55,col+'d9');
    }
    if(warm&&i===1)for(let j=0;j<3;j++)ellipse(c,sin(j*2.1)*w*.27,y+15+j*12,3.6,4,['#ff536d','#72e9d1','#e7a7ff'][j],'#ffedbd',.8);
  }
  if(warm)spark(c,0,-248,7,'#ffca70');
  c.restore();
}
function arch(c:C,place:Place,plane:'distant'|'main',suppressClockTower=false){
  const p=pal[place],r=rng(93+place.length);
  const back=place==='tower'||plane==='main'?0:39;
  for(let i=0;i<back;i++){
    const d=650+i*93, x=r(-2150,2150)*d/2300, y=HORIZON+880*132/d+wobble(i), w=r(26,106)*mix(1.22,.4,i/39),h=r(66,207)*mix(1.25,.62,i/39);
    tower(c,960+x,y,w,h,489+i,p);
  }
  if(plane==='distant'){
    if(place==='gate'){
      castle(c,1040,580,.57,p);
      poly(c,[[665,585],[1240,585],[1324,733],[1110,755],[841,731]],
        grad(c,946,580,999,752,'#9cecff13','#d8f9ff72','#83c9fa3d'),'#aeedff63',1.4);
      line(c,[[945,581],[934,650],[962,688],[941,735]],'#e5ffff84',2.3);
      line(c,[[1004,579],[1024,638],[998,693],[1022,748]],'#81b8ef78',2);
      for(let i=0;i<8;i++){
        const xx=741+i*68,yy=635+sin(i*.71)*16;
        poly(c,[[xx-37,yy+7],[xx,yy-11],[xx+34,yy+11]],'#b9efff56','#dcffff85',1.1);
      }
    }
    return;
  }
  if(place==='plaza'||place==='reunion'||place==='eclipse'){
    if(!suppressClockTower)tower(c,398,733,220,449,89,p,place!=='reunion');
    tower(c,129,754,132,251,32,p);
    tower(c,1640,733,212,389,128,p);
    tower(c,1830,771,165,288,39,p);
    const warm=place==='reunion';
    cottage(c,328,796,.82,732,p,warm);cottage(c,1490,785,.74,914,p,warm);
    cottage(c,183,758,.58,611,p,warm);cottage(c,1740,832,.56,279,p,warm);
    for(const [x,y,k] of [[43,858,1.33],[191,720,.7],[1780,814,1.32],[1551,720,.65],[-93,934,1.58],[1980,934,1.49]] as const)pine(c,x,y,k,Math.round(x+slot(y)),warm);
    for(const [x,y,k] of [[234,904,.88],[573,809,.63],[1377,817,.66],[1682,922,.92]] as const)streetLamp(c,x,y,k,warm);
  }
  if(place==='gate'){
    for(const [x,y,k] of [[47,833,1.5],[243,747,.88],[1605,747,.91],[1900,887,1.68]] as const)pine(c,x,y,k,85+x);
    cottage(c,95,882,.94,238,p,false);cottage(c,1840,882,.98,395,p,false);
    streetLamp(c,325,902,.77,false);streetLamp(c,1550,873,.71,false);
    for(const dir of [-1,1]){
      local(c,960,0,0,dir,1);
      for(let i=0;i<5;i++){
        const x=442+i*110,y=714+i*21;
        poly(c,[[x-126,y],[x-107,y-223],[x-39,y-249],[x+27,y-206],[x+75,y-83],[x+106,y+58]],grad(c,x-124,y-183,x+80,y+37,'#1d3d69','#4c6195','#172447','#3088a7'),'#83d7f56b',2);
        poly(c,[[x-107,y-223],[x-39,y-249],[x-19,y-145],[x-56,y+36]],'#a7e9ff19');
      }
      c.restore();
    }
  }
  if(place==='bridge'||place==='rift'){
    for(const dir of [-1,1]){
      local(c,960,0,0,dir,1);
      for(let j=0;j<7;j++){
        const y=604+j*44,x=350+j*107,w=83+j*22,h=150+j*18;
        if(place==='bridge')poly(c,[[x-w*.48,y+128],[x-w*.61,y+38],[x-w*.24,y-58],[x-w*.19,y-h],[x+w*.13,y-h*.87],[x+w*.08,y-26],[x+w*.55,y+126]],
          grad(c,x-w*.3,y-h,x+w*.2,y+104,p.light,'#1c315f',p.sky),'#94d8ff62',1.25);
        else poly(c,[[x-w*.5,y+h*.54],[x-w*.48,y-h*.33],[x-w*.23,y-h],[x+w*.14,y-h*.82],[x+w*.55,y+h*.43],[x+w*.41,y+h*.63]],
          grad(c,x-w*.3,y-h,x+w*.37,y+104,p.light,'#1c315f',p.sky),'#b2e6ff67',1.5);
        if(place==='rift'){
          poly(c,[[x-w*.23,y-h],[x+w*.14,y-h*.82],[x+w*.55,y+h*.43],[x+w*.08,y-h*.06]],'#80cafa42');
          poly(c,[[x-w*.23,y-h],[x+w*.12,y+h*.31],[x+w*.3,y+h*.48],[x-w*.16,y+h*.54]],'#0e15388a');
        }else{
          poly(c,[[x-w*.19,y-h],[x+w*.13,y-h*.87],[x+w*.08,y-26],[x-w*.12,y+7]],'#80cafa42');
          line(c,[[x-w*.49,y+114],[x-w*.17,y-27],[x-w*.14,y-h]],'#dbfbffb0',2.4);
        }
      }
      c.restore();
    }
    if(place==='rift'){
      tower(c,1103,655,190,294,17,p);
      tower(c,1300,682,190,405,767,p);
      tower(c,1483,675,151,322,346,p);
    }
  }
  if(place==='tower'){
    rect(c,-250,-140,2420,874,grad(c,0,0,230,650,'#0b0d26','#211b39','#1c304c'));
    for(let i=0;i<17;i++){
      const x=i*153-250;
      poly(c,[[x,-120],[x+99,-117],[x+75,565],[x+161,811],[x-20,811],[x+18,558]],
        grad(c,x,-40,x+151,0,'#20273f','#363452','#0b1428'),'#6ca5cf5c',1.3);
      for(let j=0;j<10;j++)line(c,[[x,21+j*74],[x+96-j*2.6,18+j*74]],i%2?'#d4a6c42d':'#7aa6d559',1.65);
    }
    for(const [xx,ry] of [[232,439],[728,336],[1212,382],[1703,483]] as const){
      shape(c,'M'+(xx-124)+' 581V'+ry+'Q'+(xx-112)+' '+(ry-151)+' '+xx+' '+(ry-196)+'Q'+(xx+111)+' '+(ry-126)+' '+(xx+124)+' '+ry+'V581Z',grad(c,0,ry-188,0,581,'#5d8eb8','#1b426c','#142946'),'#7cadd65f',6);
      for(const dx of [-71,0,71])line(c,[[xx+dx,ry-106+Math.abs(dx)],[xx+dx,579]],'#8ab2ca9a',3);
      for(let j=0;j<4;j++)line(c,[[xx-120,ry+j*43],[xx+120,ry+j*43]],'#6684a799',3);
      glow(c,xx,ry,133,199,'#3491ea',.30);
    }
    for(let i=-1;i<7;i++){
      const x=i*384;
      line(c,[[960,-207],[x,290],[x+103,817]],'#0a1325',20);
      line(c,[[960,-199],[x,290],[x+103,817]],'#657ba17d',2);
    }
    // Five load-bearing catwalks bridge the clockwork chamber. Their open
    // centers keep the bell and actor staging area visible.
    for(const [yy,left,right] of [[617,286,1633],[738,397,1521],[864,190,1731]] as const){
      poly(c,[[left,yy-13],[right,yy-13],[right-18,yy+13],[left+18,yy+13]],
        grad(c,left,yy-10,right,yy+12,'#26384d','#77859b','#30445c'),'#c0d8df',1.7);
      line(c,[[left+25,yy-14],[right-25,yy-14]],'#c3e4e9',2.5);
      for(let xx=left+37;xx<right-20;xx+=108){
        line(c,[[xx,yy-13],[xx-2,yy-48]],'#7898aa8d',1.6);
        ellipse(c,xx,yy-15,2.4,2.4,xx%3?'#a7dfff':'#ffd798');
      }
      for(let xx=left+42;xx<right-30;xx+=151)
        line(c,[[xx,yy-47],[xx+145,yy-47]],'#9fc0d270',1.1);
    }
    // Pendulum gantries make the very high ceiling read as connected
    // architecture around the lower, fully visible cast.
    for(const [xx,top,bottom] of [[384,19,592],[1532,0,577]] as const){
      poly(c,[[xx-9,top],[xx+9,top],[xx+5,bottom],[xx-5,bottom]],'#70829b5c','#b4cbd49a',1.1);
      ellipse(c,xx,bottom,13,13,'#374156','#c3d0d1',2);
      line(c,[[xx-45,top+34],[xx+45,top+34]],'#e9c4867c',2);
    }
  }
  if(place!=='reunion'){
    rect(c,-235,501,2390,337,grad(c,0,501,0,838,'#526fd600',p.edge+'21','#2f65aa63','#194c8700'));
  }else rect(c,-235,465,2390,327,grad(c,0,465,0,792,'#ffd4a400','#eac5a63e','#f8ca9300'));
}
const wobble=(i:number)=>(i%3)*7;
const slot=(n:number)=>Math.floor(n);
function snowfront(c:C,place:Place){
  const p=pal[place],warm=place==='reunion',r=rng(1772+place.length);
  for(const dir of [-1,1]){
    local(c,dir<0?1920:0,0,0,dir,1);
    for(let j=0;j<4;j++){
      const x=18+j*63,y=1002+j*22,w=122-j*15,h=64-j*9;
      poly(c,[[x-w,y+h],[x-w*.90,y+24],[x-w*.45,y+8],[x-w*.05,y],[x+w*.26,y+17],[x+w*.57,y+14],[x+w,y+h]],
        grad(c,x,y,x,y+h,warm?'#e0b77f':'#98cbe6',warm?'#647893':'#3d6895',p.sky),
        warm?'#fff0cfb5':'#d4f6ffc5',1.2);
      poly(c,[[x-w*.91,y+25],[x-w*.45,y+9],[x-w*.05,y+1],[x+w*.25,y+17],[x+w*.55,y+14],[x+w*.27,y+34],[x-w*.28,y+26]],
        warm?'#f8e4bd':'#e4f9ff');
      line(c,[[x-w*.62,y+39],[x-w*.17,y+32],[x+w*.30,y+39]],p.edge+'a8',1.35);
      if(j%2===0){
        const q=r(x-w*.55,x+w*.61),v=y+r(31,50);
        shard(c,q,v,r(10,24),r(-.2,.28),warm?'#ffc37b':'#86d8fa',.3);
      }
    }
    c.restore();
  }
}
function ground(c:C,place:Place){
  const p=pal[place],r=rng(48+place.length*11);
  const bridge=place==='bridge',rift=place==='rift',tower=place==='tower';
  if(bridge||rift){
    poly(c,[[-240,584],[2160,584],[2160,1250],[-240,1250]],grad(c,0,575,0,1155,'#57a1c5','#14294c','#0c1538','#080e23'));
    glow(c,959,740,1030,146,p.accent,.22);
    for(let i=0;i<28;i++){
      const x=r(-190,2080),y=r(672,1340),ww=r(17,138),hh=r(44,303);
      poly(c,[[x-ww,y+hh],[x+ww*.22,y],[x+ww,y+hh]],grad(c,x,y,x,y+hh,'#407ead','#183b5b','#12162e'),p.edge+'46',1.1);
    }
  }
  const span=bridge?420:rift?504:1790, left=bridge?-720:rift?-900:-2190,right=bridge?720:rift?890:2190;
  const floorStart=place==='tower'?610:HORIZON+14;
  const outline:P[]=bridge?[[916,588],[1004,588],[1540,1264],[355,1264]]:
    rift?[[870,582],[1024,583],[1100,664],[967,707],[1391,774],[1504,864],[1740,1260],[76,1260],[225,941],[641,818],[602,727],[784,671]]:
    [[-248,floorStart],[2164,floorStart],[2220,1250],[-256,1250]];
  c.save();
  c.beginPath();outline.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
  c.fillStyle=grad(c,0,floorStart,0,1240,tint(p.edge,p.floor,.38),p.floor,tint(p.floor,p.sky,.73));c.fill();
  c.lineWidth=bridge||rift?5:1;c.strokeStyle=p.edge+'a6';c.stroke();c.clip();
  const near=158,far=5500, gap=tower?168:place==='reunion'?154:125;
  for(let z=far,j=0;z>=near;z-=z>1650?370:z>850?130:z>400?68:45,j++){
    const zn=Math.max(near-25,z-(z>1650?370:z>850?130:z>400?68:45));
    const y=projection(0,0,z)[1],yn=projection(0,0,zn)[1];
    if(y>1280)continue;
    const g=grad(c,0,y,0,yn,tint(p.floor,p.edge,(j%2)*.21)+'cd',tint(p.floor,p.sky,(j%3)*.16)+'90');
    rect(c,-260,y,2460,Math.max(3,yn-y),g);
    line(c,[[-246,y],[2176,y]],p.edge+'7d',y>864?1.7:1);
    for(let i=-16;i<=16;i++){
      const x=(i+j%2*.5)*gap;
      if(Math.abs(x)>span*1.19)continue;
      const aa=projection(x,0,z),b=projection(x,0,zn),d=projection(x+gap,0,z),e=projection(x+gap,0,zn);
      if(b[0]<-300||b[0]>2280)continue;
      if((j+i)%3)poly(c,[aa,d,e,b],i%3?'#07133718':'#dbedfc16');
      line(c,[aa,b],p.edge+(z<550?'7d':'4d'),z<450?1.28:.91);
      const k=r();
      if(k>.45){
        const q=projection(x+r(4,gap*.82),0,mix(z,zn,.78)), l=r(1,7)*600/z;
        line(c,[[q[0]-l*3,q[1]-l*.41],[q[0]+l*2,q[1]]],k>.78?'#cef6ff89':'#14244d77',.62+r()*1.03);
      }
    }
  }
  // A ghosted, wide central course opens the mirrored tiled floor. The
  // faceted shoulders and curving frozen-water seams give the plaza depth
  // without a hard repeating-blue-grid look.
  if(place==='plaza'||place==='reunion'||place==='eclipse'){
    const festive=place==='reunion',warm=festive?'#ffc777':'#9deaff',cool=festive?'#ffe5ae':'#7edfff';
    for(let side of [-1,1] as const){
      const edge=side<0?W:0;
      const curve:Path2D=new Path2D();
      curve.moveTo(edge,731);
      curve.bezierCurveTo(edge+side*170,822,edge+side*120,959,edge+side*391,1250);
      curve.lineTo(edge+side*642,1250);
      curve.bezierCurveTo(edge+side*357,985,edge+side*315,817,edge,694);
      curve.closePath();
      c.fillStyle=grad(c,0,743,0,1220,festive?'#f2c8920c':'#94d9ff09',
        festive?'#f5d7a934':'#85ceff32',festive?'#dfb08313':'#4984c316');
      c.fill(curve);
      const seam:Path2D=new Path2D();
      seam.moveTo(edge+side*12,723);
      seam.bezierCurveTo(edge+side*201,852,edge+side*142,1058,edge+side*476,1249);
      c.strokeStyle=warm+'56';c.lineWidth=2.2;c.stroke(seam);
      const branch:Path2D=new Path2D();
      branch.moveTo(edge+side*5,886);branch.bezierCurveTo(edge+side*114,923,edge+side*71,1003,edge+side*245,1091);
      c.strokeStyle=cool+'30';c.lineWidth=1.2;c.stroke(branch);
      for(let j=0;j<9;j++){
        const xx=edge+side*(98+j*51),yy=806+j*41;
        poly(c,[[xx,yy],[xx+side*23,yy+8],[xx+side*35,yy+19],[xx+side*13,yy+16]],j%2?cool+'14':warm+'16');
      }
    }

  }
  if(place==='gate'){
    // Wind-brushed snowdrifts border the road while leaving its center clean.
    for(const dir of [-1,1]){
      local(c,dir<0?W:0,0,0,dir,1);
      for(let j=0;j<7;j++){
        const x=27+j*47,y=769+j*55,w=56+j*9,h=19+j*3;
        shape(c,'M'+(x-w)+' '+y+'Q'+(x-w*.65)+' '+(y-h)+' '+x+' '+(y-h*.33)+'Q'+(x+w*.42)+' '+(y-h*1.2)+' '+(x+w)+' '+y,
          undefined,j%2?'#d7f6ff85':'#86c7ed69',j%2?2.5:1.6);
      }
      c.restore();
    }
  }
  if(tower){
    // Specular sunshafts, powdered dust and distant riveted rails.
    for(let j=0;j<14;j++){
      const xx=96+j*143,top=40+(j%4)*21;
      line(c,[[xx,top],[xx+sin(j*.8)*93,551]],j%3?'#a6c6dc10':'#f5e4be16',j%3?4:11);
    }
  }
  if(tower){
    glow(c,993,700,655,283,'#ca8bfe',.16);
    const lane=[projection(-475,0,160),projection(-475,0,2970),projection(475,0,2970),projection(475,0,160)];
    poly(c,lane,'#7bc0f821','#ebc38f82',2.1);
  }
  for(let i=0;i<370;i++){
    const x=r(-220,2140),y=r(floorStart+12,1260),depth=(y-floorStart)/530,dx=r(3,39)*depth;
    if(i%13===0){
      line(c,[[x,y],[x+dx*.28,y+4*depth],[x+dx,y+3*depth],[x+dx*1.31,y+11*depth]],
        i%26?'#e2fbff55':'#b1e6ff78',r(.45,1.2));
    }else{
      line(c,[[x,y],[x+dx,y+r(-1.8,1.3)]],
        i%5===0&&place==='reunion'?'#ffe1b847':'#ccefff48',r(.42,1.3));
    }
  }
  c.restore();
  if(bridge){
    for(const dir of [-1,1]){
      local(c,dir<0?1920:0,0,0,dir,1);
      for(let i=12;i>=0;i--){
        const z=246+i*183, a=projection(158,0,z),b=projection(158,75,z),p2=projection(158,75,z+183);
        line(c,[a,b],p.edge,2.4);line(c,[b,p2],p.edge+'b0',2.1);
        if(i%2===0){spark(c,b[0],b[1],2.8,p.edge);shard(c,b[0],b[1],Math.min(8,3500/z),-.39,p.edge,.45)}
      }
      c.restore();
    }
  }
  for(const x of [left,right])if(!rift&&!bridge)line(c,[projection(x,0,4400),projection(x,0,160)],p.edge+'6f',2);
}
export function lightning(c:C,x:number,y:number,tx:number,ty:number,seed:number,col='#aeeeff',a=.7){
  opacity(c,a,()=>{
    const r=rng(seed);const ps:P[]=[[x,y]],d=Math.hypot(tx-x,ty-y),n=Math.max(4,Math.floor(d/61));
    for(let i=1;i<n;i++){
      const t=i/n;ps.push([mix(x,tx,t)+r(-41,42),mix(y,ty,t)+r(-28,27)]);
    }
    ps.push([tx,ty]);
    for(const [w,alpha] of [[19,'14'],[7,'4c'],[2.8,'ce']] as const)line(c,ps,col+alpha,w);
    line(c,ps,'#fff5fa',1.13);
    ps.forEach(([u,v],i)=>{if(i>0&&i<n&&i%3===1)line(c,[[u,v],[u+r(-24,9),v-29],[u+r(-68,38),v-49]],col+'85',1.4)});
  });
}
export function beginStage(c:C,o:Stage){
  const p=pal[o.place],warm=o.heat??(o.place==='reunion'?1:0),dry=o.storm??.64;
  rect(c,0,0,W,H,p.sky);
  const layers=[
    [.13,'sky',atmosphere],[.29,'ridge',ridge],
    [.43,'distant',(g:C,place:Place)=>arch(g,place,'distant')],
    [.60,'architecture',(g:C,place:Place)=>arch(g,place,'main',o.suppressClockTower)],
    [.78,'floor',ground],[.95,'foreground',snowfront],
  ] as const;
  for(const [z,id,paint] of layers){
    c.save();camera(c,o.cam,o.f,z);
    drawPlate(c,plate(o.place,id==='architecture'&&o.suppressClockTower?'architecture-no-clock':id,g=>paint(g,o.place)));
    if(id==='architecture'&&!o.suppressClockTower&&(o.place==='plaza'||o.place==='eclipse'||o.place==='reunion')){
      const warm=o.place==='reunion';
      clockFace(c,398,402.8,81.4,-secondsToMidnightAt(o.f),warm?'#ffdf9d':p.edge,warm);
    }
    if(id==='sky'&&dry>.25){
      const f=o.f, t=mod(f+17,91), amp=t>77?sin((t-77)*.7)**2*.56:0;
      if(amp>.035)lightning(c,-80,92,1497,333,77+Math.floor(f/91),o.place==='eclipse'?'#fd6b9f':'#88ddff',amp*dry);
    }
    if(id==='floor'&&warm>.05)glow(c,1000,909,1150,225,warm>.51?'#f5a950':p.accent,warm*.21);
    c.restore();
  }
  if(o.dark)rect(c,0,0,W,H,'rgba(8,9,33,'+clip(o.dark)+')');
  c.save();camera(c,o.cam,o.f,1);
}
export function air(c:C,f:number,warm=0,strength=.7,up=0){
  const r=rng(925);
  c.save();c.globalCompositeOperation='screen';
  for(let i=0;i<134;i++){
    const z=r(.2,1),px=r(-90,2010),py=r(0,H+115),a=r(.26,.93);
    const x=mod(px-f*(.39+z*3.1)*strength,2110)-95;
    const y=mod(py+f*(.17+z*1.95)*(1-2*up),1215)-70;
    if(i%5===0&&z>.5){
      line(c,[[x,y],[x+z*11,y+z*(1-2*up)*3]],i%2&&warm>.3?'#ffecb2b5':'#c4f5ff9b',a*2.3);
    }else ellipse(c,x,y,z*1.4+.3,z*.93+.2,i%2&&warm>.3?'#ffecb5bb':'#c6ecffc4');
  }
  c.restore();
}
const foreground=new Map<string,HTMLCanvasElement>();
function frontPlate(place:Place,warm:boolean){
  const k=place+':'+warm, exists=foreground.get(k);if(exists)return exists;
  const g=surface(730,423), r=rng(738+place.length);g.scale(.38,.38);g.translate(12,12);
  for(let i=0;i<31;i++){
    const edge=i%4,x=edge===0?r(-25,321):edge===1?r(1599,1976):r(-40,1940),y=edge<2?r(160,1092):r(937,1160);
    const rad=r(7,38),col=warm&&i%3?'#ffaf5f':'#76c5fb';
    glow(g,x,y,rad*2.7,rad*2.4,col,.44);
    ellipse(g,x,y,rad,rad*.94,col+'63',col+'96',2.3);
  }
  for(const [x,y,h,a] of [[-11,918,131,.49],[1829,1054,191,-.75],[1879,317,112,-.81],[47,288,82,.92],[257,1104,68,1.04]] as const){
    opacity(g,.44,()=>shard(g,x,y,h,a,'#69bfee',.49));
  }
  foreground.set(k,g.canvas);return g.canvas;
}
export function finishStage(c:C,o:Stage&{bars?:boolean}){
  c.restore();
  const p=pal[o.place];
  if(!o.quiet){
    air(c,o.f,o.heat??(o.place==='reunion'?.85:0),o.storm??.7,o.place==='plaza'?smooth(o.f,55,133)*.83:0);
    const w=(o.heat??(o.place==='reunion'?1:0))>.42;
    c.save();camera(c,{...o.cam,z:1+((o.cam?.z??1)-1)*.21},o.f,1.42);
    c.globalAlpha=.66;
    c.drawImage(frontPlate(o.place,w),-34+sin(o.f*.037)*13,-27+cos(o.f*.019)*11,1983,1155);
    c.restore();
  }
  rect(c,0,0,W,H,radial(c,969,561,1169,'#01071900',[.47,'#01061b09'],[.74,'#01041748'],'#02051dbd'));
  glow(c,292,432,488,553,p.light,.064);
  if(o.bars!==false){rect(c,0,0,W,25,'#050718');rect(c,0,H-25,W,25,'#050718')}
}
export function gear(c:C,x:number,y:number,r:number,f:number,col='#eeb470',reverse=false){
  const a=f*(reverse?-.008:.006);
  local(c,x,y,a);
  const ps:P[]=[];
  for(let i=0;i<104;i++){
    const j=i*TAU/104,k=i%4===1||i%4===2?r:r*.86;ps.push([cos(j)*k,sin(j)*k]);
  }
  poly(c,ps,grad(c,-r,-r,r,r,'#eeca95','#574867','#6f4c4d','#252139'),col,3);
  ellipse(c,0,0,r*.73,r*.73,'#151628',col+'ae',2);
  for(let i=0;i<7;i++){
    local(c,0,0,i*TAU/7);
    poly(c,[[-r*.09,-r*.7],[r*.095,-r*.7],[r*.062,-r*.19],[-r*.055,-r*.13]],grad(c,-r*.09,0,r*.09,0,'#765b66',col,'#544465'),col+'aa',1.7);
    ellipse(c,0,-r*.77,r*.014+1,r*.014+1,'#ffe5aa');c.restore();
  }
  ellipse(c,0,0,r*.25,r*.25,grad(c,-r*.25,-r*.21,r*.15,r*.24,col,'#4d4257'),'#fce3a7',2);
  ellipse(c,0,0,r*.106,r*.106,'#211b34',col,2);
  c.restore();
}
export const frostPalette=kingData.palette;

