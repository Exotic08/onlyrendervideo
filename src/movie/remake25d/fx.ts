import {C,P,PI,TAU,W,H,arc,clip,cos,ellipse,glow,grad,hypot,label,lerpP,line,local,mix,mod,opacity,out,poly,pulse,radial,ramp,rect,rng,shape,shard,sin,smooth,spark,star} from './paint';
import {CUE} from './timing';

export function burst(c:C,x:number,y:number,t:number,col='#73e8ff',amount=35,span=360,seed=678){
  if(t<0||t>=1)return;
  const p=out(t),r=rng(seed);
  glow(c,x,y,126+span*p*.73,53+span*p*.34,col,(1-t)**2*.72);
  opacity(c,1-t**1.15,()=>{
    for(let i=0;i<amount;i++){
      const a=r(0,TAU),d=r(.08,1)*span*p;
      const u=x+cos(a)*d,v=y+sin(a)*d*.73+t*t*70,k=r(3,40)*(1-t)**.68;
      if(i%4===0)shard(c,u,v,k,a+t*3,col,.26+r()*.43);
      else if(i%5===0)spark(c,u,v,k*.31,col,a);
      else line(c,[[u,v],[u-cos(a)*k*2,v-sin(a)*k*1.45]],i%3?col+'c6':'#fff9dc',1+k*.08);
    }
  });
}
export function radialRush(c:C,x:number,y:number,f:number,p:number,color='#c1edff',seed=991){
  if(p<.01)return;
  const r=rng(seed);
  opacity(c,p,()=>{
    for(let i=0;i<74;i++){
      const a=r(0,TAU),d=mod(r(0,1530)+f*(i%2?25:32),1550)+196,l=r(39,251);
      const vx=cos(a),vy=sin(a)*.61,col=i%4?color+'4c':'#fff7dbb0';
      poly(c,[[x+vx*d,y+vy*d],[x+vx*(d+l),y+vy*(d+l)],[x+vx*d-vy*r(1,4),y+vy*d+vx*r(1,3)]],col);
    }
  });
}
export function slash(c:C,a:P,b:P,f:number,col='#aef3ff',thick=35,curve=.26){
  if(f<0||f>1)return;
  const dx=b[0]-a[0],dy=b[1]-a[1], l=hypot(dx,dy),p=out(f);
  const head=Math.max(.045,p),start=Math.max(0,head-.68+f*.27),taper=(1-f)**.54;
  local(c,...a,Math.atan2(dy,dx));
  const point=(t:number,k=0):P=>[t*l,-sin(t*PI)*l*curve+k*sin(t*PI)*thick*taper];
  const pts=Array.from({length:28},(_,i)=>point(mix(start,head,i/27)));
  const bottom=Array.from({length:28},(_,i)=>point(mix(head,start,i/27),1));
  opacity(c,taper,()=>{
    line(c,pts,col+'4a',thick*.92);
    poly(c,[...pts,...bottom],grad(c,0,-l*curve,l*head,0,col+'00',col,'#fff8da'),col+'d0',2);
    line(c,pts,'#fffdfa',Math.min(4,thick*.16));
    const [x,y]=point(head);glow(c,x,y,89,28,col,.31,-.18);
  });
  c.restore();
}
export function pulseRing(c:C,x:number,y:number,t:number,rad:number,col='#76dfff',flat=.56,rot=0){
  if(t<0||t>=1)return;
  const r=3+out(t)*rad,k=(1-t)**1.25;
  local(c,x,y,rot);
  opacity(c,k,()=>{
    glow(c,0,0,r*1.22,flat*r*1.55,col,.20);
    ellipse(c,0,0,r,r*flat,undefined,col+'42',16*(1-t)+1);
    ellipse(c,0,0,r,r*flat,undefined,col,3.9*(1-t)+.5);
    ellipse(c,0,0,r*.96,r*flat*.96,undefined,'#f4ffffd3',1.4);
  });
  c.restore();
}
export function frostSpike(c:C,a:P,b:P,col='#9eefff',width=23){
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0]), l=hypot(b[0]-a[0],b[1]-a[1]);
  if(l<2)return;
  local(c,...a,angle);
  shape(c,'M0 '+(-width)+'L'+(l*.68)+' '+(-width*.21)+' '+l+' 0 '+(l*.65)+' '+(width*.4)+' 0 '+width+'Z',
    grad(c,0,-width,0,width,'#e2ffff',col,'#336bc1','#1a2455'),col,1.65);
  poly(c,[[0,-width*.17],[l*.58,-width*.12],[l,0],[0,width*.45]],'#0d386a9e');
  line(c,[[0,-width*.18],[l*.59,-width*.08],[l,0]],'#e4ffff',1.37);
  c.restore();
}
export function crack(c:C,x:number,y:number,l:number,f:number,col='#b5f2ff',seed=445){
  const r=rng(seed);
  for(let i=0;i<9;i++){
    const a=i*TAU/9+r(-.34,.34),len=l*r(.52,1),d: P[]=[[x,y]];
    let x2=x,y2=y;
    for(let j=1;j<7;j++){
      x2+=cos(a+r(-.5,.5))*len/6; y2+=sin(a+r(-.47,.47))*len*.58/6; d.push([x2,y2]);
    }
    opacity(c,f,()=>{
      line(c,d,'#071b3f',6);line(c,d,col+'c2',2.2);
      line(c,[d[3],[d[3][0]+cos(a+.7)*len*.3,d[3][1]+sin(a+.7)*len*.23]],col+'9b',1.3);
    });
  }
}
export function sigil(c:C,x:number,y:number,k:number,f:number,col='#fddb82',text?:string,flat=.36){
  local(c,x,y,0,k);
  const a=f*.012,r=178,b=flat*r;
  glow(c,0,0,r*1.45,b*2.5,col,.35);
  for(const t of [1,.96,.77,.69,.37]){
    ellipse(c,0,0,r*t,b*t,undefined,col+(t<.9?'a2':'e1'),t<.9?1.75:2.65);
  }
  for(let i=0;i<28;i++){
    const t=i*TAU/28+a,ang=t+.08,d=i%3===0?.74:.9;
    line(c,[[cos(t)*r*.96,sin(t)*b*.96],[cos(ang)*r*d,sin(ang)*b*d],[cos(t+.16)*r*.95,sin(t+.16)*b*.95]],i%3?col+'b8':'#fff9d7',1.4);
  }
  const ps=(n:number,sc:number,rot:number)=>Array.from({length:n},(_,i):P=>[cos(i*TAU/n+rot)*r*sc,sin(i*TAU/n+rot)*b*sc]);
  poly(c,[...ps(6,.77,-a),ps(6,.77,-a)[0]],undefined,'#f5fcfbc8',1.65);
  poly(c,[...ps(3,.65,a),ps(3,.65,a)[0]],undefined,col,1.75);
  if(text)label(c,text,0,b*.52,r*.28,{color:'#fff3c4',face:'Georgia, serif',stroke:'#5c2b49',width:4});
  c.restore();
}
/** Ground-hugging perspective seal. Draw below actors so their feet keep their contact point. */
export function groundSeal(c:C,x:number,y:number,k:number,f:number,col='#ffda8e',caption='11A1'){
  local(c,x,y,-.035,k,k*.34);
  const r=206,a=f*.0042;
  glow(c,0,0,r*1.19,r*.71,col,.23);
  for(let i=0;i<5;i++){
    const s=[1,.91,.76,.61,.22][i],dash=i%2===0;
    ellipse(c,0,0,r*s,r*s*.58,undefined,col+(i===0?'b0':'63'),i===0?3.3:1.3);
    if(dash)for(let j=0;j<32;j++){
      const u=(j*TAU/32)+a*(i%3?1:-1),v=u+.036+(i%4===0?.014:0);
      line(c,[[cos(u)*r*s,sin(u)*r*s*.58],[cos(v)*r*s,sin(v)*r*s*.58]],i%4===0?'#fff3c4d0':col+'ad',1.25);
    }
  }
  for(let i=0;i<48;i++){
    const u=i*TAU/48+a,inner=i%4===0?.59:.70,outer=i%4===0?.88:.82;
    line(c,[[cos(u)*r*inner,sin(u)*r*.58*inner],[cos(u+.014)*r*outer,sin(u+.014)*r*.58*outer]],
      i%4===0?'#fff7d7':col+'ad',i%4===0?1.85:1.05);
  }
  local(c,0,0,a*.72);
  const pts=Array.from({length:8},(_,i)=>{
    const u=i*PI/4-PI/2,s=i%2?.49:.64;return [cos(u)*r*s,sin(u)*r*.58*s] as P;
  });
  poly(c,pts,undefined,'#e7fcffcc',1.3);
  local(c,0,0,-a*1.18);
  const tri=Array.from({length:3},(_,i):P=>[cos(i*TAU/3-PI/2)*r*.4,sin(i*TAU/3-PI/2)*r*.4*.58]);
  poly(c,tri,undefined,col+'c9',1.7);
  star(c,0,0,14,col,-PI/2,'#fff9df');spark(c,0,0,5,'#fff9df');
  // Counter the two rotating rune layers before lettering the near edge.
  local(c,0,0,a*.46);
  local(c,0,69,0,1,1.62);
  label(c,caption,0,12,33,{color:'#fff4c3',face:'Georgia, serif',stroke:'#382142',width:5,max:119});
  c.restore();c.restore();
  c.restore();c.restore();c.restore();
}
/** Deliberate, character-safe gravity orbits. Call first so the actor stays in front. */
export function gravityOrbit(c:C,x:number,y:number,k:number,f:number,power:number,col='#a896ff',radius=94){
  if(power<=.005)return;
  local(c,x,y);
  opacity(c,clip(power),()=>{
    glow(c,0,0,radius*1.48*k,radius*1.12*k,col,.19);
    for(let i=0;i<3;i++){
      const angle=[-.31,.31,-.09][i]+sin(f*.018+i*2.1)*.025,
        rx=radius*k*(1-i*.12),ry=radius*k*(.27+i*.075);
      local(c,0,0,angle);
      arc(c,0,0,rx,ry,.12+i*.12,PI*1.88-i*.13,col+'64',10);
      arc(c,0,0,rx,ry,.20+i*.12,PI*1.82-i*.13,col,1.75);
      arc(c,0,0,rx,ry,PI*1.06,PI*1.40,'#e9e1ffcc',1.2);
      for(let j=0;j<2;j++){
        const a=f*.035+i*TAU/3+j*PI,px=cos(a)*rx,py=sin(a)*ry;
        spark(c,px,py,2.7+power*2,col,a*.18);
      }
      c.restore();
    }
  });
  c.restore();
}
/** One smooth tapered silk path, with upright lettering that stays readable in motion. */
export function calligraphySilk(c:C,x:number,y:number,k:number,f:number,progress:number,
  col='#ff93c8',words='ẤN KẾT'){
  if(progress<=0)return;
  local(c,x,y,0,k,k);
  const amount=clip(progress),bend=sin(f*.022)*12,phase=f*.017,
    width=310+210*amount,height=64+8*amount,pts:P[]=[];
  for(let i=0;i<=52;i++){
    const t=i/52;pts.push([-width*.5+width*t,sin(t*TAU*.93+phase)*height+bend*(t-.5)]);
  }
  const tail=out(amount),end=Math.max(2,Math.floor(pts.length*tail));
  opacity(c,amount,()=>{
    const visible=pts.slice(0,end),pathCol=grad(c,-width*.5,0,width*.5,0,
      col+'20',col+'de','#fff0f0',col+'d9',col+'2b');
    line(c,visible,col+'3b',30);line(c,visible,pathCol,17);
    line(c,visible,'#fff4f0d8',1.45);
    for(let i=0;i<3;i++){
      const t=.2+i*.3,index=Math.min(end-1,Math.floor(t*52));
      if(index>3)spark(c,...pts[index],3.2+i*.8,'#fff7ed',t*.8);
    }
    // Vietnamese diacritics remain upright even when the silk bends.
    const text=Array.from(words);
    text.forEach((ch,i)=>{
      const t=(i+.5)/text.length;
      if(t>=tail)return;
      const p=pts[Math.floor(t*52)],ny=26+(i%2)*2;
      label(c,ch,p[0],p[1]+ny,22,{color:'#61284f',weight:900,stroke:'#fff1ed',width:2,max:27});
    });
    const tip=visible.at(-1);if(tip)spark(c,...tip,5+amount*3,'#ffe9ed',0);
  });
  c.restore();
}
/** Gold key-art aura with six evenly spaced six-point stars. */
export function sixStarAura(c:C,x:number,y:number,radius:number,f:number,power=1,col='#ffd061'){
  const v=clip(power);if(v<=.01)return;
  local(c,x,y);
  opacity(c,v,()=>{
    glow(c,0,0,radius*1.15,radius*.76,col,.31);
    const a=f*.015,rx=radius,ry=radius*.65;
    ellipse(c,0,0,rx,ry,undefined,col+'79',2.1);
    ellipse(c,0,0,rx*.80,ry*.81,undefined,'#fff1b65b',1.05);
    for(let j=0;j<6;j++){
      const u=TAU*j/6+a,x0=cos(u)*rx,y0=sin(u)*ry,sz=radius*(.085+sin(f*.09+j)*.007);
      const rearX=x0+cos(u)*radius*.17,rearY=y0+sin(u)*radius*.17;
      line(c,[[0,0],[rearX,rearY]],col+'5d',1.15);
      glow(c,x0,y0,sz*3.5,sz*3.5,col,.38);
      star(c,x0,y0,sz,col,-PI/2,'#fff2c9');
      spark(c,x0,y0,sz*.46,'#fff9dc');
    }
    for(let i=0;i<18;i++){
      const u=TAU*i/18+a*.43;
      if(i%3===0)spark(c,cos(u)*rx*.88,sin(u)*ry*.88,2.1,col,u*.2);
    }
  });
  c.restore();
}
export function terminal(c:C,x:number,y:number,k:number,f:number,title:string,kind:'radar'|'code'|'map'|'formula',lines:readonly string[]=[]){
  local(c,x,y,0,k);c.transform(1,-.066,-.12,1,0,0);
  const col=kind==='formula'?'#ffcd77':'#7cecff',face='Consolas, monospace';
  glow(c,0,0,174,95,col,.21);
  shape(c,'M-119-64L108-64 121-48 114 67 -114 67 -126 48Z',
    grad(c,-117,-64,116,65,'#12345be9','#112b4ce9','#172044e3'),col,2);
  shape(c,'M-117-53L106-53 109-47 -119-47Z',col+'9a');
  label(c,title,-109,-28,16,{align:'left',face,color:col,max:217});
  for(let i=0;i<6;i++)line(c,[[-110,-7+i*12],[106,-7+i*12]],col+'21',.8);
  if(kind==='radar'||kind==='map'){
    const cx=37,cy=15,r=43;
    for(const k of [.33,.67,1])ellipse(c,cx,cy,r*k,r*k*.88,undefined,col+'9b',1.15);
    const a=f*.12,x=cx+cos(a)*r,y=cy+sin(a)*r*.88;
    line(c,[[cx,cy],[x,y]],col,2);line(c,[[cx-r,cy],[cx+r,cy]],col+'88',1);line(c,[[cx,cy-r],[cx,cy+r]],col+'88',1);
    if(kind==='map'){
      poly(c,[[-85,-8],[-40,-21],[-13,-3],[-42,13],[-85,-8],[-85,26],[-42,45],[-13,27],[-13,-3]],'#65d9e42a',col,1.1);
      line(c,[[-42,13],[-42,45]],col,1.2);spark(c,12,25,5,col);
    }else label(c,'SCAN',-109,28,20,{align:'left',face,color:col});
  } else{
    for(let i=0;i<Math.max(3,lines.length);i++){
      if(lines[i])label(c,lines[i],-105,-1+i*19,16,{align:'left',face,color:'#d6faff',max:204});
      else line(c,[[-104,-10+i*19],[-104+(1+mod(f+i*17,58))*2.67,-10+i*19]],col,i%2?1.2:2);
    }
  }
  c.restore();
}
export function drone(c:C,x:number,y:number,k:number,f:number,dir=1){
  local(c,x,y,-.15+sin(f*.18)*.11,dir*k,k);
  for(const d of [-1,1]){
    poly(c,[[0,0],[d*32,-12],[d*46,-8],[d*31,4],[d*10,11]],grad(c,0,-11,0,11,'#b2dcfb','#304e77','#172747'),'#71e8ff',1.55);
    ellipse(c,d*34,-11,21+sin(f*1.76+d)*2,3,undefined,'#a6ffffb0',1.05);
  }
  shape(c,'M-18-3L-10-13 13-12 24-3 15 13 -13 13Z','#20365b','#a6ecff',1.45);
  glow(c,0,0,47,26,'#28c6ff',.62);spark(c,2,1,6,'#29d9ff');c.restore();
}
export function beam(c:C,source:P,target:P,f:number,k:number,seed=221){
  if(k<=.008)return;
  const len=hypot(target[0]-source[0],target[1]-source[1]),rot=Math.atan2(target[1]-source[1],target[0]-source[0]), r=rng(seed);
  local(c,...source,rot);
  const radius=18+46*k;
  glow(c,len*.53,0,len*.72,150*k+34,'#ff992c',.65);
  glow(c,len*.44,0,len*.63,119*k+15,'#5ef8ff',.49);
  for(let j=0;j<30;j++){
    const t=r(),at=t*len,y=r(-155,149)*(k*.9+.12),d=r(46,265);
    poly(c,[[at,y],[at+d,y+r(-7,5)],[at+d*.39,y+r(1,14)]],j%3?'#ffe79777':'#54eaff6b');
  }
  for(let i=0;i<19;i++){
    const y=r(-26,22)*k,d=r(.5,1)*len;
    poly(c,[[0,y],[d,r(-33,33)*k],[len*.55,r(-29,36)*k]],i%3?'#ffc355a2':'#48ffffae');
  }
  poly(c,[[0,-radius*.34],[len,-radius*.46],[len,radius*.49],[0,radius*.36]],grad(c,0,-radius*.49,0,radius*.48,'#fff16d','#ffffcb','#fff','#ffffce','#ffd65c'));
  // Two separate spiral paths roll around the optical core. Their opposing
  // phase reads as a helix from a distance and stays clear of nearby faces.
  for(let j=0;j<2;j++){
    const phase=f*.20+j*PI,col=j===0?'#4ae6ff':'#ffdb65';
    const d:P[]=Array.from({length:112},(_,i)=>{
      const t=i/111,env=sin(t*PI)**.64;
      return [t*len,sin(t*TAU*2.55+phase)*env*(33+60*k+j*5)];});
    line(c,d,col+'53',19*k+5);
    line(c,d,col+'e5',6.7*k+2.1);
    line(c,d,'#fff9d8',1.3);
    for(let bead=0;bead<5;bead++){
      const t=mod(f*.0035+bead/5+j*.5,1),q=Math.max(.025,Math.sin(t*PI));
      const v=sin(t*TAU*2.55+phase)*q**.64*(33+60*k+j*5);
      if(t>.03&&t<.97)spark(c,t*len,v,2.1+2.1*k,col,phase);
    }
  }
  spark(c,0,0,27+41*k,'#ffba20');spark(c,len,0,25+48*k,'#ffca35');c.restore();
}
export function fireworks(c:C,x:number,y:number,p:number,col='#ffca6b',seed=821,n=58,size=300){
  if(p<0||p>=1)return;
  const r=rng(seed),t=out(p),a=(1-p)**.8;
  glow(c,x,y,220*t+42,161*t+32,col,a*.59);
  opacity(c,a,()=>{
    for(let i=0;i<n;i++){
      const theta=i*TAU/n+r(-.08,.08),d=r(.29,1)*size*(.13+t*.97),u=x+cos(theta)*d,v=y+sin(theta)*d*.68+98*p*p;
      const tail=r(12,61)*(1-p+.17);
      line(c,[[u-cos(theta)*tail,v-sin(theta)*tail*.83],[u,v]],grad(c,u-cos(theta)*tail,v,u+2,v,col+'29',col,'#fff7c9'),1.25+r()*2.3);
      if(i%4===0)spark(c,u,v,r(2,5)*(1-p)+.8,col,theta*.21);
    }
  });
}
const impacts=[
  [CUE.kingLand,3,1220,740],[CUE.clockFreeze,2,486,429],[CUE.golemCounter,3,1090,540],
  [CUE.coupleStrike,3,1139,478],[CUE.gateBreak,3,1285,474],[CUE.bridgeBreak,2,1160,734],
  [CUE.shieldCrack,3,1030,537],[CUE.bridgeReturn,2,1519,575],[CUE.riftFalls,2,961,821],
  [CUE.cagePunch,3,1161,432],[CUE.kingSwat,3,1110,581],[CUE.towerPunch,2,1188,526],
  [CUE.ceilingBreak,4,1091,384],[CUE.shock,4,1054,421],[CUE.beamHit,3,1208,349],
] as const;
export function impactAt(f:number){return impacts.find(([at,count])=>f>=at&&f<at+count)}
export function motionFrame(f:number){
  const hit=impactAt(f);
  return hit&&f-hit[0]<3?hit[0]:f;
}
export function impactGraphic(c:C,f:number){
  const i=impactAt(f);if(!i)return;
  const [at,,x,y]=i,p=f-at,r=rng(519+at);
  const ink=p%2?'#f6fcff':'#070a16';
  opacity(c,p===1?.35:.52,()=>{
    for(let j=0;j<49;j++){
      const a=r(0,TAU),u=r(96,540),v=r(455,1570);
      const vx=cos(a),vy=sin(a),k=r(1,14);
      poly(c,[[x+vx*u,y+vy*u*.7],[x+vx*v,y+vy*v*.7],[x+vx*v-vy*k,y+vy*v*.7+vx*k]],j%4?ink:p%2?'#111325':'#fff');
    }
  });
  spark(c,x,y,p===0?49:27,'#ffffff',-.10);
}
export function frostFade(c:C,f:number,from:number,to:number,col='#6cdfff'){
  const a=pulse(f,from,from+3,to);if(a<.01)return;
  rect(c,0,0,W,H,radial(c,971,539,1150,col+'00',[.59,col+'1f'],col+'ce'));
}
/** Shards spread outward then fall below the frame, revealing the shatter centre. */
export function iceShatter(c:C,x:number,y:number,f:number,power=1,seed=624){
  if(power<=.001)return;
  const t=clip(f),r=rng(seed),col='#a5edff';
  glow(c,x,y,175+210*t,151+137*t,col,(1-t*.55)*.43*power);
  opacity(c,(1-t*.64)*clip(power),()=>{
    const pieces=27;
    for(let i=0;i<pieces;i++){
      const a=i*TAU/pieces+r(-.05,.05),speed=r(129,461),fall=t*t*156;
      const dx=cos(a)*speed*t,dy=sin(a)*speed*t*.68+fall,size=r(13,57)*(1-t*.48);
      shard(c,x+dx,y+dy,size,a+sin(f*.045+i)*.25,i%5?'#82dbfa':'#daffff',r(.27,.57));
      if(i%4===0)line(c,[[x+dx-cos(a)*size*1.7,y+dy-sin(a)*size],[x+dx,y+dy]],
        '#edffffac',1.3*(1-t));
    }
  });
}
/** Edge-weighted animated focus lights that add depth without masking faces. */
export function dofBokeh(c:C,f:number,amount=1,seed=513){
  const a=clip(amount);if(a<.01)return;
  const r=rng(seed);
  for(let i=0;i<21;i++){
    const x=r(-55,W+55),z=r()**1.7,baseY=H*(.75+r()*.25),rad=5+z*18,
      xx=x+sin(f*.013+i*1.91)*23,yy=baseY+sin(f*.019+i*2.31)*18,
      col=i%4===0?'#ffb546':i%3===0?'#c39bff':'#8eeaff',alpha=a*(.34+z*.52);
    opacity(c,alpha,()=>{
      glow(c,xx,yy,rad*2.8,rad*2.8,col,.18+z*.18);
      ellipse(c,xx,yy,rad*.78,rad*1.22,undefined,col+'8d',1.15);
      spark(c,xx,yy,rad*.24,'#fff9df',-.28);
    });
  }
}

