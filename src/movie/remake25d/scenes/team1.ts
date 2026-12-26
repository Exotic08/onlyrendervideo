import {byNumber, teamMembers} from '../cast';
import {angle,closeMatte,location,shakeAt,shot,whip} from '../direction';
import {burst,crack,frostSpike,pulseRing,radialRush,sigil,slash,terminal} from '../fx';
import {type C,type P,PI,TAU,cos,ellipse,glow,grad,hypot,label,line,local,mix,mod,opacity,out,poly,pulse,ramp,rect,rng,shape,shard,sin,smooth,spark} from '../paint';
import {flag,golem} from '../props';
import {animeCutIn} from '../panels';
import {actor,castShadow,handPoint,type Rig} from '../rig';
import {beginStage,finishStage,type Camera,type Stage} from '../stage';
import {ACT,CUE} from '../timing';

const ice='#9deeff', frost='#55dafa', gold='#ffe4a2', rose='#ff9cac';
const cuts=[750,843,918,989,1048,1113,1186,1256,1315] as const;
const team=teamMembers(1);
type Fragment={p:readonly P[];tone:string};
const pattern:Fragment[]=[
  {p:[[-219,-492],[-106,-596],[-55,-496],[-105,-319],[-222,-298]],tone:'#73bbde'},
  {p:[[-104,-594],[43,-633],[154,-559],[58,-508],[-55,-496]],tone:'#7d9ed4'},
  {p:[[43,-632],[211,-532],[219,-342],[118,-322],[58,-508],[154,-559]],tone:'#3273a0'},
  {p:[[-222,-296],[-105,-319],[-17,-278],[-52,-143],[-223,-109]],tone:'#3978ab'},
  {p:[[-105,-319],[-55,-496],[58,-508],[109,-388],[-17,-278]],tone:'#5895bb'},
  {p:[[109,-388],[58,-508],[118,-322],[221,-342],[219,-181],[70,-170],[-17,-278]],tone:'#4f8dae'},
  {p:[[-223,-109],[-52,-143],[5,-44],[-115,14],[-223,16]],tone:'#205789'},
  {p:[[-52,-143],[-17,-278],[70,-170],[112,-87],[5,-44]],tone:'#8ac7dc'},
  {p:[[70,-170],[219,-181],[218,17],[61,15],[5,-44],[112,-87]],tone:'#356e9c'},
];
function gate(c:C,x:number,y:number,k:number,f:number,open=0,stress=0){
  local(c,x,y,-.026,k);
  for(const dir of [-1,1]){
    local(c,0,0,0,dir,1);
    poly(c,[[208,16],[229,-537],[276,-695],[357,-587],[382,31]],grad(c,208,-527,383,3,'#72b5de','#2f618f','#1c3059'),'#98d9f6',2.2);
    poly(c,[[276,-695],[300,-536],[273,-270],[297,21],[382,31],[358,-587]],'#13335b');
    poly(c,[[276,-695],[228,-537],[250,-375],[299,-536]],'#98dcff97');
    poly(c,[[350,-565],[356,-301],[384,-189],[376,-536]],'#8fc1dd7a');
    poly(c,[[231,-510],[270,-528],[254,-222],[281,18],[201,41]],'#a0eaf135');
    poly(c,[[192,23],[176,-55],[219,-164],[257,-128],[276,22]],grad(c,179,-74,268,0,'#245e81','#66b6d6','#123260'),'#a5def5',1.8);
    for(let i=0;i<8;i++)line(c,[[245+i*11,-549+i*7],[221+i*15,-501+i*17],[219+i*19,-383+i*21]],'#aceaff73',1.4);
    c.restore();
  }
  // The passage behind the break remains on its own depth plane.
  shape(c,'M-218 16V-436L-113-568 40-624 154-567 219-453V16Z',grad(c,0,-637,0,30,'#111334','#1e3e69','#bcecff'),'#538ebf',2);
  glow(c,5,-327,205,285,'#67d8fa',.56*open);
  if(open>0){
    for(let i=0;i<9;i++){
      const z=.18+i*.093,ww=117*(1-z),h=88+191*z;
      line(c,[[0,-570+h],[-ww,-510+h],[-ww*1.27,-166+h]],'#132749',3.3);
      line(c,[[0,-570+h],[ww,-510+h],[ww*1.27,-166+h]],'#9be5fc99',2.1);
    }
    glow(c,32,-159,144,62,'#c9efff',.57*open);
  }
  for(let j=0;j<pattern.length;j++){
    const {p,tone}=pattern[j],dir=j%3===0?-1:1,d=out(open),r=rng(501+j*317);
    const dx=(j%3-1)*d*r(125,482)+r(-40,41)*d,dy=r(-145,277)*d+d*d*168;
    local(c,dx,dy,dir*d*r(.2,1.24));
    opacity(c,1-smooth(open,.45,1),()=>{
      poly(c,p,grad(c,-180,-581,190,13,'#253c7d',tone,'#1c4378'),ice,1.7+stress*1.15);
      const mid:P=[(p[0][0]+p[2][0])*.51,(p[0][1]+p[2][1])*.50];
      poly(c,[p[0],p[1],mid,p[p.length-1]],'#c1f7ff39');
      line(c,[p[0],mid,p[2]],'#d7f7ff86',1.64);
      line(c,[mid,[mid[0]+22,mid[1]+16],[mid[0]+30,mid[1]+54]],'#d5f7ffa6',1.15);
    });
    c.restore();
  }
  if(open<.63){
    const x=-4,y=-282,r=1+stress*.05;
    local(c,x,y,0,r);
    glow(c,0,0,120,114,stress>.4?'#fff09a':'#54cfff',.65);
    shape(c,'M0-86L70-48 76 37 0 91 -72 39 -78-44Z',
      grad(c,-72,-85,67,71,'#a5f4ff','#123864','#3a7fae','#163962'),'#c0f8ff',3.2);
    shape(c,'M0-62L52-25 49 26 0 65 -49 29 -47-24Z','#0a254b','#9cecfe',2.1);
    shape(c,'M0-53L41-23 0 54 -40-21Z',grad(c,-31,-32,30,37,'#e6ffff','#43cfff','#4e62b1'),'#dafbff',2.1);
    shape(c,'M0-53L0 54 41-23Z','#4976c7a8');
    spark(c,0,-3,12+stress*27,stress>.55?'#ffca59':'#46dbff');
    c.restore();
  }
  crack(c,2,-280,545,stress*(1-open),ice,2902);
  const speck=rng(841);
  for(let j=0;j<24;j++){
    const u=speck(-321,329),v=speck(-616,15);
    if(j%4===0)spark(c,u,v,1+speck(0,3)+sin(f*.11+j),ice,j*.48);
    else line(c,[[u,v],[u+speck(-15,28),v+5]],'#d3f5ff75',.85);
  }
  c.restore();
}
function rig(c:C,id:number,data:Rig){
  const p=byNumber[id];actor(c,p,data);return handPoint(p,data);
}
function handFlag(c:C,hand:P,footY:number,k:number,f:number,angle:number){
  const gripY=156-(footY-hand[1])/k;
  flag(c,hand[0]-sin(angle)*gripY*k,hand[1]-cos(angle)*gripY*k,k,f,angle);
}
function svgBlade(c:C,a:P,b:P,scale:number,col='#ffe2a1'){
  const tx=b[0]-a[0],ty=b[1]-a[1],l=hypot(tx,ty);
  local(c,...a,Math.atan2(ty,tx),scale);
  const d=l/scale;
  shape(c,'M-17-6H17V7H-16Z','#162443','#d1ad7f',1.4);
  line(c,[[9,-16],[9,16]],'#ffe5a7',4);
  poly(c,[[11,-14],[d*.77,-13],[d,0],[d*.73,11],[11,10]],
    grad(c,0,-13,0,13,'#fff8cf',col,'#fefce5','#934c8a'),col,1.65);
  line(c,[[9,0],[d,0]],'#fffefa',1.2);c.restore();
}
function grid(c:C,x:number,y:number,k:number,f:number,stress=0){
  local(c,x,y,-.12,k);
  c.transform(1,-.16,-.20,1,0,0);
  glow(c,0,0,188,113,'#61eaff',.36);
  shape(c,'M-154-101H132L154-83V100H-132L-154 83Z','#081a40a7','#8beefe',2.2);
  for(let i=-6;i<=6;i++){
    line(c,[[i*22,-98],[i*22,96]],i?'#4db7f6a3':'#caffff',i?1:2.2);
    line(c,[[-151,i*15],[149,i*15]],i?'#4db7f6a3':'#caffff',i?1:2.2);
  }
  const t=sin(f*.088),po:P[]=[[-137,68],[-80,-36],[-32,18],[18,-67],[73,-49],[106,-89]];
  line(c,po,'#f4e5a7',2.6);po.forEach(([a,b],i)=>spark(c,a,b,4.5+i%3,'#59eaff'));
  label(c,'TOẠ ĐỘ PHÁ TRẬN',-132,-77,15,{align:'left',color:'#c7fcff',max:247});
  label(c,'y = a x + b',131,83,16,{align:'right',color:'#fbe3a9',face:'Consolas, monospace'});
  line(c,[[-151,67*t],[151,67*t]],'#94fbff',1.4);
  if(stress>0) crack(c,92,-17,196,stress,ice,114);
  c.restore();
}
function bolt(c:C,a:P,b:P,f:number,col:string,power=1,seed=981){
  const r=rng(seed),pts:P[]=[a];
  for(let i=1;i<12;i++){
    const i0=i/12,d=sin(i0*PI)*29*power;
    pts.push([mix(a[0],b[0],i0)+r(-d,d)+sin(f*.37+i*2)*d*.52,mix(a[1],b[1],i0)+r(-d,d)]);
  }
  pts.push(b);
  line(c,pts,col+'34',14*power);line(c,pts,col+'c6',5*power);line(c,pts,'#fff7da',1.5*power);
  for(let i=2;i<pts.length-2;i+=3){
    const [x,y]=pts[i];line(c,[[x,y],[x+r(-36,39),y+r(-47,47)],[x+r(-72,80),y+r(-67,59)]],col+'ba',1.6);
  }
}
function snowWake(c:C,x:number,y:number,f:number,s:number,dir:1|-1=1){
  const r=rng(555);
  for(let i=0;i<34;i++){
    const t=mod(f*(.011+r(.003,.023))+i*.048,1),d=(10+t*r(60,229))*s,dy=t*18*(t-2)*s;
    opacity(c,(1-t)*s,()=>{
      const x0=x-dir*d,y0=y+dy+r(-20,19);
      if(i%3)line(c,[[x0,y0],[x0-dir*r(5,51)*s,y0+r(-1,6)]],i%4?'#a1e4ff':'#efffff',1.1+t*.87);
      else ellipse(c,x0,y0,2+t*7*s,2+t*4*s,'#adf2ff8e');
    });
  }
}
function kunai(c:C,x:number,y:number,angle:number,k:number){
  local(c,x,y,angle,k);
  shape(c,'M-35-3H-13V3H-35Z','#2b3d5b','#a7b9de',.9);
  ellipse(c,-37,0,4,4,undefined,'#bee5fb',1.35);
  shape(c,'M-16 0L-7-11 31 0 -7 10Z',grad(c,0,-11,0,11,'#e8ffff','#4bcce8','#182e6e'),'#c3f5ff',1.3);
  line(c,[[-12,0],[31,0]],'#f6faff',.95);
  c.restore();
}
function mallet(c:C,x:number,y:number,a:number,k:number,f:number){
  local(c,x,y,a,k);
  shape(c,'M-5 40L4 41 7-92 -5-92Z',grad(c,-6,0,6,0,'#341c40','#a37153','#fae1ad','#4e334a'),'#ffd491',1.9);
  shape(c,'M-54-145L36-149 58-134 58-83 37-76 -54-72 -61-92 -60-132Z',
    grad(c,-62,-148,57,-77,'#c8edfb','#4f71a1','#31446b','#78b9d6'),'#cef2fd',2.5);
  shape(c,'M-53-134L32-140 48-133 34-120 -55-112Z','#b4e7fbb8');
  shape(c,'M32-139L31-87 37-75 58-83 58-134Z','#1a2b52','#9eccde',1.5);
  shape(c,'M-48-97L22-103M-43-86L19-91M-6-140L-2-122 12-110 7-103',undefined,'#e6f6ff',1.45);
  spark(c,40,-129,5+sin(f*.65)*3,ice);
  c.restore();
}
function equilibrium(c:C,x:number,y:number,k:number,f:number,p:number){
  local(c,x,y,-.1,k);
  const col='#ffe29c';
  glow(c,0,0,229,176,'#ffb54f',p*.69);
  for(let j=0;j<4;j++){
    const a=f*.064+j*PI*.5,rx=91+25*j,ry=122+17*j;
    ellipse(c,0,0,rx,ry,undefined,col+'25',14,a);
    ellipse(c,0,0,rx,ry,undefined,col+'ba',2.7,a);
    spark(c,cos(a)*rx,sin(a)*ry,6+j*.91,col,a);
  }
  if(p>.37){
    for(let j=0;j<6;j++){
      const a=f*.033+j*TAU/6;
      const u=cos(a)*172,v=sin(a)*156;
      poly(c,[[u,v-14],[u+11,v],[u,v+14],[u-11,v]],'#ffe19167','#fff0ba',1.8);
    }
  }
  c.restore();
}
function warriors(c:C,f:number,t:number){
  const p=out(ramp(t,0,50));
  for(const [i,m] of team.entries()){
    if(m.number===1||m.number===31||m.number===35)continue;
    const x=(i<5?129+132*i:749+127*(i-5))+p*(i%3?76:113);
    const y=803+(i%4)*40-(i>4?56:0);
    actor(c,m,{x,y,k:(i%4)*.10+.48,f:f+i,pose:'run',yaw:.68+i%3*.1,dir:1,back:i%3===1,light:i%2?ice:gold,power:.04});
    if(i%3===0)snowWake(c,x,y,f+i,.44);
  }
}
function wave(c:C,f:number,t:number){
  const at=CUE.golemCounter,p=smooth(f,848,894),counter=smooth(f,at-19,at),throwback=out(ramp(f,at,at+42)),rew=sin(throwback*PI);
  const x=1243-counter*79, y=891, k=.997+.1*counter;
  gate(c,1413,732,1.05,f,0,.62*smooth(f,858,883));
  golem(c,1570,723,.66,f,.27+counter*.34);
  golem(c,1195,729,.47,f,.25+counter*.31);
  const attack=f<at?counter:1-smooth(f,at+5,at+37);
  castShadow(c,x,y,k*2,.80,.91);
  golem(c,x,y,k,f,attack,0,-1);
  if(counter>.012){
    const a:P=[x-116,y-253], b:P=[678,y-284-throwback*75];
    glow(c,a[0],a[1],232,111,'#6bcafd',counter*.38);
    slash(c,a,b,ramp(f,at-16,at+31),ice,96,-.42);
    pulseRing(c,1090,557,ramp(f,at,at+35),481,ice,.49,-.22);
    burst(c,1075,563,ramp(f,at,at+37),frost,52,504,144);
  }
  const b=throwback;
  for(const [index,id,ux,uy,uk] of [[0,31,492,918,1.76],[1,1,700,849,1.20],[2,35,876,918,1.58]] as const){
    const u:Rig={x:ux+p*(143+index*19)-b*(221+index*77),y:uy-rew*(116+index*24),k:uk,f:f+index*11,yaw:.73+index*.05,dir:1,pose:f<at?'strike':'recoil',to:f<at?'guard':'down',blend:f<at?counter*.42:smooth(f,at+23,at+42),emotion:f>=at?'shock':'focus',light:index%2?ice:gold};
    if(f>=at&&rew>.04)castShadow(c,u.x,uy,uk,.45);
    const h=rig(c,id,u);
    if(index===0)handFlag(c,h,u.y,1.35,f,-.44-b*.63);
    if(index===1)grid(c,h[0]+128,h[1]-67,.79+.12*p,f,counter*.79);
    if(index===2){
      svgBlade(c,h,[h[0]+221*(1+b*.25),h[1]-93-b*191],1,gold);
      opacity(c,p*(1-counter*.7),()=>{
        slash(c,[803,702],[1260,515],ramp(f,861,910),'#ffda81',38,.15);
        if(f<907)label(c,'BREAK THROUGH!',1007+19*p,548-39*p,37,{color:'#fff0b3',stroke:'#3b2456',width:7,face:'Impact, "Segoe UI", sans-serif'});
      });
    }
  }
  radialRush(c,1101,552,f,.39+counter*.28,ice);
}
function partners(c:C,f:number,p:number,close:boolean){
  const hit=CUE.coupleStrike,a=out(ramp(f,921,1041)),j=f<hit?sin(ramp(f,979,hit)*PI):out(ramp(f,hit,hit+12))*.17;
  const targ:P=[1167,476], enemyY=close?879:814, enemyK=close?1.50:1.14,damage=out(ramp(f,hit,hit+8));
  gate(c,1348,690,.93,f,.0,.46);golem(c,1168,enemyY,enemyK,f,.24+smooth(f,979,1004)*.37,damage,-1);
  golem(c,1474,730,.63,f,.08+sin(f*.14)*.14);
  const f1=close?136:0;
  if(close){
    castShadow(c,487,949,2.07,.57);
    castShadow(c,1510,933,2.14,.63);
  }
  const u:Rig={x:mix(357,933,a)-f1,y:mix(899,707,a)-j*214+(close?132:0),k:close?2.33:1.75,f,pose:f<hit?'run':'strike',to:'air',
    blend:close?j*.89:a*.19,yaw:.87,dir:1,lean:.09,light:'#ffd0a2',power:close?.69:.28};
  const v:Rig={x:mix(1570,1389,a)+f1*.17-(close?112:0),y:mix(920,667,a)-j*168+(close?146:0),k:close?2.40:1.83,f:f+11,pose:f<hit?'run':'air',to:'strike',
    blend:close?a*.57:a*.38,yaw:.83,dir:-1,lean:-.19,light:'#ffcfdb',power:close?.76:.31};
  const u0=rig(c,3,u),v0=rig(c,19,v);
  const q=smooth(f,974,1009);
  if(q>.01){
    const f1=ramp(f,977,1048),light=pulse(f,989,1032,1061);
    glow(c,targ[0],targ[1],196,127,'#ff896e',light*.51);
    opacity(c,q*.89,()=>{
      slash(c,[u0[0]-219,u0[1]+89],targ,f1,'#ffd58a',46,.33);
      slash(c,[v0[0]+221,v0[1]+99],targ,f1,rose,49,-.26);
      bolt(c,u0,targ,f,'#ffce5d',.62+q*.51,761);
      bolt(c,v0,targ,f,'#ffd5dc',.67+q*.43,343);
      local(c,...targ,-.07,1.1+light*.83);
      shape(c,'M0 16Q-47-4-31-29Q-20-43 0-24Q19-43 31-28Q48-7 0 16Z','#ffd5ca54','#fff0c2',2.4);
      c.restore();
    });
  }
  if(f>=hit){
    const t=ramp(f,hit,hit+29);
    burst(c,...targ,t,rose,65,462,173);burst(c,...targ,t,'#ffcf74',39,310,911);
    pulseRing(c,...targ,t,484,gold,.69,-.20);
  }
  radialRush(c,targ[0],targ[1],f,(close?.57:.33)+q*.23,'#ffe6aa');
}
function shadowsAndSlide(c:C,f:number,slide:boolean){
  const core:P=[1201,468],k=.99, y=742,aim=slide?ACT.t1+406:ACT.t1+342;
  const p=smooth(f,1048,1138),attack=pulse(f,1101,1133,1161), strike=out(ramp(f,aim-23,aim));
  const damage=slide?mix(.35,.94,out(ramp(f,aim,aim+27))):.26*out(ramp(f,1092,1107));
  gate(c,1397,753,1.26,f,0,.58);
  castShadow(c,1201,y,k*2.31,.80);
  golem(c,1201,y,k,f,attack*.94,damage,-1);
  crack(c,...core,110,damage,ice,774);
  const id=slide?7:16;
  if(!slide){
    const lead=shot(f,[1048,1073,1092]),run=out(ramp(f,1048,1094)),base=365+run*391;
    for(let j=2;j>=0;j--){
      actor(c,byNumber[id],{x:base-(j+1)*114,y:914-j*51,k:1.78+j*.20,f:f-j*13,pose:'air',dir:1,yaw:.77,light:ice,shadow:false,alpha:(.21-j*.05)*(1-run*.63),power:.08});
    }
    const u:Rig={x:base,y:914-sin(run*PI)*96,k:1.73,f,pose:'air',to:'strike',blend:out(ramp(f,1068,1087)),yaw:.93,dir:1,light:'#b5f3ff',power:.22};
    const h=rig(c,id,u);
    const r0=f<1084?0:out(ramp(f,1084,1093));
    const h1:P=[mix(h[0],core[0],r0),mix(h[1],core[1],r0)];
    for(let j=0;j<3;j++){
      const x=h1[0]-j*44,y=h1[1]-j*22;
      const k=1-j*.13;
      if(f<1108){
        line(c,[[x-r0*(92+j*13),y+45*r0],[x,y]],'#9feaffbe',2.2);
        kunai(c,x,y,-.40+j*.025,k);
      }
    }
    if(f<1073){
      closeMatte(c,frost,514,.42);
      const cut=smooth(f,1048,1056)*(1-smooth(f,1066,1073));
      opacity(c,cut,()=>animeCutIn(c,byNumber[id],{x:264,y:430,width:370,height:334,f,pose:'air',emotion:'focus',accent:'#b3f5ff',caption:'BÍCH LÂM'}));
    }
    burst(c,...core,ramp(f,1092,1118),ice,27,171,1768);
  }else{
    const sk=out(ramp(f,1113,aim)),x=435+sk*547,y=886-sk*75,br=sin(ramp(f,aim-9,aim+24)*PI);
    snowWake(c,x-43,y+8,f,.85+.36*sk);
    const u:Rig={x,y,k:1.85,f,pose:'guard',to:'strike',blend:sk*.97,yaw:.78,dir:1,emotion:f<1139?'focus':f<1153?'joy':'focus',lean:.14-.15*strike,light:gold,power:.29};
    const h=rig(c,id,u), hx=h[0]+22*strike,hy=h[1]-21*strike;
    mallet(c,hx,hy,mix(-1.00,1.17,sk)+br*.24,1.18,f);
    if(f>=aim-14)slash(c,[x-33,y-433],core,ramp(f,aim-14,aim+31),gold,81,-.37);
    if(f>=aim){
      burst(c,...core,ramp(f,aim,aim+33),ice,66,533,941);
      pulseRing(c,...core,ramp(f,aim,aim+32),466,ice,.71,-.13);
      const r=rng(833);
      for(let i=0;i<13;i++)shard(c,core[0]+strike*r(-200,220),core[1]+r(-89,183),r(10,36)*(1-damage)+3,r(-1,2)+f*.073,ice);
    }
  }
  radialRush(c,core[0],core[1],f,.46+strike*.3,ice);
}
function finisher(c:C,f:number,close=false){
  const st=1186,launch=1229,hit=CUE.gateBreak,end=1315;
  const p=out(ramp(f,st,launch)), flight=ramp(f,launch,hit),y0=837;
  const open=ramp(f,hit,hit+36),goal:P=[1285,474];
  const gk=close?1.21:1.08;
  gate(c,goal[0]+5,goal[1]+282*gk,gk,f,open,.59+smooth(f,1255,hit)*.39);
  if(!close)golem(c,1498,737,.59,f,.12,.44,-1);
  const sealer:Rig={x:585-p*122,y:911,k:1.87,f,pose:'guard',to:'channel',blend:p,yaw:.76,dir:1,light:rose,power:.48+flight*.24};
  const s0=rig(c,12,sealer);
  if(f>=1196)equilibrium(c,s0[0]+112,s0[1]-34,.81+.27*flight,f,smooth(f,1197,1234));
  const p1=.25+sin(p*PI)*.75, h:Rig={x:792,y:861,k:1.87,f,pose:'guard',to:'air',blend:smooth(f,1219,launch)*.86*(1-smooth(f,launch+10,launch+47)),yaw:.71,dir:1,light:'#a6f6ec',power:.12+.38*p1};
  const h0=rig(c,28,h);
  const carry=smooth(f,st,launch), qx=f<launch?mix(656,h0[0]+22,carry):mix(h0[0]+19,goal[0]-23,flight),
    qy=f<launch?mix(y0+1,h0[1]+107,carry):mix(h0[1]+107,goal[1]+116,flight)-sin(flight*PI)*219;
  const back=f<launch?'run':'air';
  const u:Rig={x:qx,y:qy,k:close?1.97:1.45,f,pose:back,to:'strike',blend:close?smooth(f,1259,hit-3):carry*.25,
    yaw:.89,dir:1,light:gold,power:.45+.4*flight,shadow:f<launch};
  if(f<launch)rig(c,24,u);
  if(f>=launch){
    const dir:P=[mix(821,goal[0]-27,flight),mix(710,goal[1]+14,flight)-sin(flight*PI)*198];
    opacity(c,.45+flight*.35,()=>{
      bolt(c,[dir[0]-109,dir[1]+80],[dir[0]+44,dir[1]-6],f,gold,.46,851);
      snowWake(c,qx-37,qy-102,f,.91);
    });
    const q=rig(c,24,u);
    if(close)svgBlade(c,q,[q[0]+94,q[1]-61],.47,'#fbd381');
    if(f>1262)slash(c,[qx-64,qy-107],goal,ramp(f,1269,hit+17),'#ffd58c',48,.25);
  }
  if(f>=hit){
    const t=ramp(f,hit,hit+33);
    burst(c,...goal,t,gold,57,591,331);
    burst(c,...goal,t,ice,75,684,421);
    pulseRing(c,...goal,t,576,gold,.7,-.21);
  }else{
    const q=pulse(f,1217,1229,1243);
    if(q>.03){pulseRing(c,h0[0],h0[1],ramp(f,1217,1243),170,gold,.63);spark(c,...h0,12+q*12,'#f8d99c')}
    const j=smooth(f,1206,1269);
    if(j>.1)bolt(c,[s0[0]+118,s0[1]-35],goal,f,'#edd19b',j*.47,163);
  }
  if(close)radialRush(c,goal[0],goal[1],f,.44+flight*.32,gold);
}
export function drawTeam1(c:C,f:number){
  const s=shot(f,cuts),{i,t,p}=s,shake=shakeAt(f,[CUE.golemCounter,CUE.coupleStrike,CUE.gateBreak],37,22);
  const cam:Camera=i===0?{x:mix(92,-117,out(p)),y:mix(14,-5,p),z:mix(1.048,1.095,p),tilt:.21,roll:-.027+.02*p,shake}:
    i===8?{x:mix(57,-125,out(p)),y:mix(20,-16,p),z:mix(1,.99,p),roll:-.012+.022*p,shake}:
    angle(f,s.start,s.end,i===2?'whip':i===1||i===5||i===6?'low':'push',i===4?38:i===5?45:-9,shake);
  const stage:Stage={place:'gate',f,cam,storm:.46,heat:i>=6?.57:i>=2&&i<4?.39:.12,dark:i===4?.23:0};
  beginStage(c,stage);
  if(i===0){
    gate(c,1335,726,.94,f,0,.11);
    for(const [j,x,y,k] of [[0,1182,741,.65],[1,1481,782,.76],[2,1592,757,.59]] as const)
      golem(c,x,y,k,f+j*17,smooth(t,18+j*11,64)*.44,0,-1);
    warriors(c,f,t);
    const h=out(ramp(t,0,70));
    const a:Rig={x:376+342*h,y:942-9*h,k:1.88,f,pose:'run',yaw:.87,dir:1,back:true,light:'#a9eaf9',power:.10};
    const hand=rig(c,31,a);
    handFlag(c,hand,a.y,1.39,f,-.43);
    const b:Rig={x:811+193*h,y:901-19*h,k:1.18,f,pose:'run',yaw:.83,dir:1,light:gold};
    const h2=rig(c,1,b);grid(c,h2[0]+71,h2[1]-61,.67,f);
    const d:Rig={x:1111+123*h,y:840-17*h,k:1.10,f:f+11,pose:'run',yaw:.77,dir:1,light:gold};
    const h3=rig(c,35,d);svgBlade(c,h3,[h3[0]+116,h3[1]-44],.69);
    radialRush(c,1309,521,f,.25+.33*h,ice);
  }else if(i===1){
    wave(c,f,t);
  }else if(i===2){
    if(f<965)wave(c,f,t);
    else partners(c,f,p,false);
  }else if(i===3){
    partners(c,f,p,true);
  }else if(i===4||i===5){
    shadowsAndSlide(c,f,i===5);
  }else if(i===6||i===7){
    finisher(c,f,i===7);
  }else{
    const leave=out(ramp(f,1315,1350)),d=out(ramp(f,CUE.gateBreak,1348));
    gate(c,1215,756,1.16,f,d,.7);
    const target:P=[1219,483];
    glow(c,target[0],target[1]+71,249,144,'#8cecff',.60);
    for(const [j,id] of [31,28,24,35,1,3,19,12,7,16].entries()){
      const u=j%5, row=Math.floor(j/5), orig=560+u*188+row*105, x=mix(orig,1311-u*42,leave*.62+row*.08),y=mix(826+row*68+(j%3)*17,674+u*20,leave*.65),k=(row?.83:.66)*(1-leave*.46);
      const h=rig(c,id,{x,y,k,f:f+j*11,pose:'run',dir:1,yaw:.83,back:true,light:j%2?gold:ice,power:.04});
      if(id===31)handFlag(c,h,y,.77,f,-.44);
      if(j%3===2)snowWake(c,x,y,f+j,.48);
    }
    radialRush(c,1228,548,f,.59,ice);
    burst(c,...target,ramp(f,CUE.gateBreak,1347),ice,27,397,114);
  }
  // Named, full-shoulder framing keeps the two leads legible during the
  // otherwise crowded close clash. Their bodies remain on the stage below.
  if(i===3){
    const intro=smooth(f,989,1001)*(1-smooth(f,1038,1048));
    opacity(c,intro,()=>{
      animeCutIn(c,byNumber[3],{x:336,y:350,width:382,height:324,f,pose:'strike',
        emotion:'focus',accent:'#ffcf74',caption:'NAM ANH'});
      animeCutIn(c,byNumber[19],{x:1582,y:350,width:382,height:324,f,pose:'air',
        emotion:'focus',accent:'#ff9cab',caption:'THIÊN LÝ'});
    });
  }
  if(i===5){
    const intro=smooth(f,1113,1123)*(1-smooth(f,1172,1186));
    opacity(c,intro,()=>{
      animeCutIn(c,byNumber[28],{x:329,y:359,width:366,height:316,f,pose:'guard',
        emotion:'focus',accent:ice,caption:'BÁ SƠN'});
      animeCutIn(c,byNumber[24],{x:1584,y:359,width:366,height:316,f,pose:'strike',
        emotion:'focus',accent:gold,caption:'MẠNH QUÂN'});
    });
  }
  finishStage(c,stage);
  if(i===0)location(c,f,750,'HỒI II   /   TỔ 1','Tiên Phong Phá Băng',gold,82);
  if(i===2){whip(c,f,s.start);whip(c,f,965,-1)}
  if(i===4||i===6)whip(c,f,s.start,-1);
}

