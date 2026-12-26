import {byNumber,roster} from '../cast';
import {angle,closeMatte,location,shakeAt,shot,whip} from '../direction';
import {beam,burst,crack,dofBokeh,drone,frostSpike,groundSeal,pulseRing,radialRush,sigil,sixStarAura,terminal} from '../fx';
import {C,P,PI,TAU,arc,clip,cos,ellipse,glow,grad,label,lerpP,line,local,mix,mod,opacity,out,poly,radial,ramp,rect,rng,shape,shard,sin,smooth,spark} from '../paint';
import {crownStars,crystalCage,frostKing} from '../props';
import {actor,handPoint,Rig} from '../rig';
import {beginStage,finishStage,lightning,Stage} from '../stage';
import {ACT,CUE} from '../timing';

const ICE='#83ebff', GOLD='#ffd683', WHITE='#fff4c1', PINK='#ff679e';
const strike=CUE.shock, rescue=CUE.resolve, launch=CUE.aurora, impact=CUE.beamHit;
const SOURCE:P=[831,820], GOAL:P=[1305,409], ICE_CAGE:P=[593,315];
const cuts=[3150,3209,3275,3346,3424,3495,3540,3622,3700,3761,3810,3874,3944,4017,4080,4140,4200,4270,4349] as const;
type Block = {id:number;x:number;y:number;k:number;d:1|-1;near:boolean;alt:number};
const foreground:Block[]=[
  {id:31,x:242,y:990,k:2.15,d:1,near:true,alt:4},
  {id:34,x:499,y:896,k:1.52,d:1,near:true,alt:3},
  {id:16,x:292,y:753,k:.86,d:1,near:true,alt:2},
  {id:18,x:1667,y:961,k:2.03,d:-1,near:true,alt:1},
  {id:15,x:1429,y:882,k:1.46,d:-1,near:true,alt:0},
  {id:33,x:1757,y:761,k:1.04,d:-1,near:true,alt:5},
  {id:37,x:1550,y:733,k:.87,d:-1,near:true,alt:6},
];
const broad:Block[]=roster.filter(s=>!foreground.some(v=>v.id===s.number)).map((s,i)=>{
  const d:1|-1=i<15?1:-1,row=Math.floor(i%15/5),j=i%5;
  const x=d===1?306+76*j+row*33:1016+95*j+row*45;
  return {id:s.number,x:x+(s.number%3-1)*7,y:659+row*42+sin(j*.8+i*.22)*13+(d===-1?11:0),
    k:.44+row*.12+(s.number%4)*.025,d,near:false,alt:s.number%7};
});
const lineup=[...foreground,...broad].sort((a,b)=>a.y-b.y);
const ray=(c:C,a:P,b:P,f:number,intensity:number,seed:number,col=GOLD,spread=78)=>{
  if(intensity<.008)return;
  const r=rng(seed),p: P[]=Array.from({length:36},(_,i)=>{
    const t=i/35,U=sin(t*PI),d=1-t;
    return [mix(a[0],b[0],t)+U*(cos(t*11+f*.099)*41+spread*d),
      mix(a[1],b[1],t)+U*(sin(t*9+f*.071)*44-spread*d*.41)];
  });
  opacity(c,intensity,()=>{
    line(c,p,col+'26',19);line(c,p,col+'8e',6.5);line(c,p,'#fff0b9',2.1);
    for(let i=3;i<35;i+=7){
      const q=mod(i+f*.22,34)|0;if(q>0)spark(c,p[q][0],p[q][1],2.5+r(0,4),col,r(-.6,.7));
    }
  });
};
function drift(c:C,f:number,y:number,spread=1,col=ICE,alpha=1){
  const r=rng(421);
  opacity(c,alpha,()=>{
    for(let i=0;i<18;i++){
      const u=mod(r(-120,2050)-f*(.40+r(.02,1.73))*spread,2140)-110,v=y+r(-100,118);
      const k=r(37,148)*spread,l=r(3,16)*spread;
      glow(c,u,v,k,l,col,(i%4+1)*.07,-.09);line(c,[[u-k*.78,v+5],[u+k*.49,v-3]],col+'41',.95);
    }
  });
}
function compression(c:C,f:number,y:number,amt:number){
  if(amt<=.015)return;
  opacity(c,amt,()=>{
    rect(c,-225,0,2330,510,grad(c,0,0,0,510,'#120b2deb','#100b2800'));
    rect(c,-235,y-95,2380,267,grad(c,-235,y-67,2115,y+74,'#11112c77','#0e0929c3','#36204b85','#160f2a92'));
    const r=rng(4082);
    for(let j=0;j<32;j++){
      const s=mod(r(-230,2160)-f*(.65+r(.22,3.37)),2360)-230,v=y+r(-131,167);
      line(c,[[s-r(11,74),v+2],[s+r(22,96),v-7]],j%3?'#e6e5ff59':'#9b83ed95',r(.8,2.7));
    }
  });
}
function battlefield(c:C,f:number,attack=0,damage=0,low=false){
  const fallen=smooth(f,impact,4349);
  const k=low?1.17:1.05;
  const bX=1315,bY=low?342:f>=4017?367:305;
  const throwOff=fallen*138;
  if(f<impact){
    glow(c,bX-49,bY+65,560,392,'#c32679',.25+attack*.31);
    const bolts=[[1078,185,555,408],[1502,286,1967,137],[1209,310,1222,-45],[1713,493,1855,645]] as const;
    for(const [i,[a,b,d,e]] of bolts.entries()){
      const k=.20+sin(f*.195+i*1.19)**2*(.25+attack*.31);
      if(k>.28)lightning(c,a,b,d,e,791+i*41+Math.floor(f/(i%2?7:10)),PINK,k);
    }
  }
  frostKing(c,{x:bX+throwOff,y:bY-fallen*119,k:k-fallen*.12,f,phase:2,attack,damage,alpha:1-fallen*.79,staff:false});
  const heat=smooth(f,3550,3678)*(.65+.35*sin(f*.08)**2)+fallen*.32;
  const cage={x:ICE_CAGE[0],y:ICE_CAGE[1]+fallen*89,k:.73+attack*.032,f,crack:.66+damage*.31,scarf:false,light:clip(heat)};
  crystalCage(c,{...cage,split:fallen,alpha:1-fallen});
  if(fallen>0)crystalCage(c,{...cage,teacherOnly:true,alpha:fallen});
  if(f>impact)burst(c,ICE_CAGE[0],ICE_CAGE[1],(f-impact-3)/38,'#a0ebff',32,345,511);
  if(f<3275){
    for(let j=0;j<7;j++){
      const r=rng(838+j*33),x=r(144,1840),y=r(590,765),h=r(20,96);
      const rt=smooth(f,3150+j*5,3218+j*4);
      frostSpike(c,[x,y],[x+r(-38,41)*rt,y-h*rt],j%2?'#75d7f9':'#b196ed',r(8,18));
    }
  }
}
function earlyBattle(c:C,f:number,build:boolean){
  const a=smooth(f,3154,3237),t=smooth(f,3209,3239);
  const q=clip((strike-f)/24);
  battlefield(c,f,a*.94,0,true);
  const r=rng(782);
  for(let i=0;i<23;i++){
    const x=r(180,1761),y=r(60,363),p=mod((f-3142)*r(.013,.025)+r(),1);
    if(p>.22)shard(c,x+p*r(-211,196),y+p*p*530,r(10,57)*(1-p*.65),p*4+r(-.83,.81),i%5?'#7db2f0':'#ba75e9',.33);
  }
  const scouts=build?[[16,302,951,1.89,1],[31,765,984,2.25,1],[33,1503,932,1.88,-1],[18,1664,1032,1.71,-1]] as const:
    [[31,246,997,2.33,1],[18,1640,1018,2.18,-1],[34,505,873,1.43,1],[33,1415,840,1.41,-1]] as const;
  for(const [id,x,y,k,d] of [...scouts].sort((a,b)=>a[2]-b[2])){
    const lift=build?smooth(f,strike,strike+22):0,s=sin(lift*PI),travel=out(lift);
    actor(c,byNumber[id],{x:x-d*(travel*144+s*54),y:y-s*(93+(id%5)*17),k,f,dir:d,
      pose:'guard',to:'recoil',blend:smooth(f,3239,3255),emotion:lift>0?'shock':'focus',yaw:.90,back:id===31||id===18,
      light:lift>.01?'#f2acdc':'#adf5ff',lean:d*(.025*(id%4)-.065)-lift*(id%2?.18:.30)});
  }
  const x=1133-t*46,y=494-t*73;
  if(t>.01){
    const b=.48+.52*sin(f*.252)**2;
    glow(c,x,y,410,189,'#d2277f',t*b*.74,-.15);glow(c,x,y,290,116,'#ab65ff',t*.39);
    glow(c,x,y,163,55,'#ff385b',t*.82);
    for(let i=0;i<4;i++)pulseRing(c,x,y,mod(i*.26+(f-3211)*.027,1),209+(1-q)*110,PINK,.41,-.22);
    spark(c,x,y,19+t*46,'#ff4d77',-.19);
  }
  if(f>=strike){
    for(let i=0;i<4;i++)pulseRing(c,x,y,(f-strike-i*3)/39,1270+i*91,i%2?'#c4abff':'#ff82b6',.49,-.05);
    burst(c,x,y,(f-strike)/51,'#d186ff',49,842,117);
  }
  radialRush(c,x,y,f,build?t*.7:a*.18,PINK,622);
}
function fallenActor(c:C,b:Block,f:number,change:number){
  const p=byNumber[b.id],age=ramp(f,strike+(b.alt%4)*3,strike+61+(b.alt%4)*4);
  const getUp=clip(change-(b.alt%5)*.069),direction=b.d;
  const spring=sin(age*PI),travel=out(age),pulse=1+sin(f*.101+b.id*1.23)*.021;
  const x=b.x-direction*(travel*(b.near?59+b.alt*15:30+b.alt*6))*Math.max(.40,1-getUp*.63);
  const y=b.y+travel*(b.near?22:17)-spring*(b.near?100:60);
  const pose:Rig['pose']=age<.36?'recoil':age<.81?'recoil':'down';
  const warm=smooth(f,3698+b.alt*5,3774+b.alt*7);
  actor(c,p,{x,y,k:b.k*pulse,f,dir:direction,yaw:.64+b.alt%3*.12,
    pose,to:age<.36?'air':getUp<.01?'down':getUp<.59?'rise':'channel',
    blend:age<.36?smooth(age,0,.34):getUp<.01?smooth(age,.28,.78):getUp<.59?getUp/.59:clip((getUp-.45)/.52),
    emotion:getUp>.30?'focus':age>.58?'hurt':'shock',back:age<.18&&b.alt%2===0,
    shadow:true,lean:age<.76?direction*ramp(age,.24,.74)*.42:sin(f*.09+b.alt)*.023,
    light:warm>.5?GOLD:'#a0cfff',power:warm*getUp*.24});
  if(warm>.1&&b.near&&getUp<.50)glow(c,x+direction*17,y-26,b.k*83,b.k*30,'#f3a32f',warm*.42);
}
function classGround(c:C,f:number,shapeState=0,storm=1){
  battlefield(c,f,.20+sin(f*.032)**2*.24);
  rect(c,-140,644,2200,320,grad(c,0,617,0,949,'#9c9fff00','#a7baff35','#596da077','#1416342a'));
  // Fracture detail belongs to the ice plane, so bodies naturally occlude it.
  crack(c,954,953,541,.28+(1-storm)*.33,'#98d6f6',718);
  for(const b of lineup)fallenActor(c,b,f,shapeState);
  for(let j=0;j<3;j++)pulseRing(c,1090,488,(f-strike-j*5)/107,1195+j*32,'#c3b9fb',.48,-.16);
  drift(c,f,866,1.22,'#c5e4fe',storm*.56);
  compression(c,f,612,storm*.53);
}
function snowDetail(c:C,f:number,alarm:boolean){
  const cover=alarm?.39:.56,w=smooth(f,3691,3770);
  const p0=alarm?byNumber[34]:byNumber[16],other=alarm?byNumber[16]:byNumber[33];
  glow(c,375,440,465,255,alarm?'#ff657f':'#5482e8',cover);
  rect(c,-270,596,2460,525,grad(c,0,587,0,1083,'#739bea08','#91bbeb75','#d3f6ef94','#0b1a36'));
  crack(c,939,797,487,.78,alarm?'#ffd3c3':'#c0eefd',931);
  const xr=alarm?1327:1433;
  actor(c,other,{x:xr,y:838,k:alarm?1.94:1.63,f,dir:-1,pose:'down',yaw:.82,emotion:'hurt',light:'#b0d5ff',lean:.12});
  actor(c,p0,{x:629,y:898,k:3.65,f,dir:1,pose:'down',to:'rise',blend:alarm?0:smooth(f,3477,3535)*.13,
    emotion:'hurt',yaw:.82,lean:.035,light:alarm?'#ffc6cc':'#ace5ff',glint:alarm?.04:.24});
  for(const [i,et] of [[22,320],[7,1548],[37,1607]] as const)actor(c,byNumber[i],{x:et,y:739-(i%3)*18,k:.74+i%3*.2,f,dir:i===22?1:-1,pose:'down',yaw:.81,emotion:'hurt',light:'#a3d5ff'});
  drift(c,f,891,1.31,alarm?'#e9c6e8':'#ecf9ff',.75);
  if(alarm){
    const p=sin((f-CUE.countdown)*PI/30)**12;
    glow(c,490,767,305,121,'#f52a55',p*.18);
    pulseRing(c,811,817,mod((f-CUE.collapse)/30,1),209,'#ff92aa',.26,-.19);
    if(w>.1){ray(c,[1801,512],[850,784],f,w*.52,117,GOLD,124);spark(c,905,805,9+12*w,'#ffda67')}
  }
}
function desperation(c:C,f:number){
  closeMatte(c,ICE,528,1);
  const a=.44+.24*sin(f*.16),t=smooth(f,3495,3539);
  glow(c,1052,543,701,322,'#356bb6',a);
  // Keep the fallen hero, supporting arm and shoulders inside one angled panel.
  const frame:P[]=[[194,218],[1742,115],[1640,904],[109,972]];
  poly(c,frame,grad(c,245,180,556,939,'#151531','#30528a','#22395e','#b8eaff'),ICE,5);
  c.save();
  c.beginPath();frame.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
  radialRush(c,1020,517,f,.65,'#aceaff',781);
  glow(c,974,432,527,346,'#76baff',.44);
  actor(c,byNumber[33],{x:579-23*t,y:862,k:4.55+t*.36,f,dir:1,pose:'down',
    to:'rise',blend:.09*t,yaw:.66,emotion:'hurt',light:'#b3eaff',glint:.29});
  c.restore();
  rect(c,-250,742,2470,380,grad(c,0,742,0,1098,'#6facf600','#6aa6dd20','#bdd8ee84','#112746d7'));
  drift(c,f,897,1.2,'#a5eaff',.9);
  for(let j=0;j<4;j++)pulseRing(c,1259,619,mod((f-3493)*.021+j*.18,1),177,'#94d6f9',.34,-.27);
}
function touch(c:C,f:number,close=false,reprise=false){
  const start=reprise?4080:close?3622:3540,t=smooth(f,start,start+47),warm=reprise?.72+.27*t:.38+t*.59;
  const x=close?981:reprise?1172:1110,y=close?549:reprise?508:519,k=close?2.24:reprise?1.57:1.45;
  glow(c,1555,467,449,391,'#3d99de',.31);
  glow(c,x+154,y-25,448,320,'#db8837',warm*.51);
  if(close){
    compression(c,f,620,.42);closeMatte(c,'#eedba5',534,.54);
  }
  crystalCage(c,{x,y,k,f,crack:.81+wobble(f)*.09,light:warm,scarf:false});
  const target:P=[x+37*k,y-18*k];
  ray(c,target,[x+kr(k),y+243*k],f,warm*.69,529,GOLD,31);
  pulseRing(c,target[0],target[1],mod((f-start)*.022,1),121*k,'#ffe1a6',.53,-.17);
  glow(c,...target,186*k,29*k,'#ffa845',warm*.51,-.41);
  spark(c,...target,18+warm*19,'#ffbf4b',-.23);
  if(close)line(c,[[x+116*k,y-76*k],[x+111*k,y+3*k],[x+113*k,y+21*k]],'#d8f7ffb5',3);
  if(!close){
    fallenActor(c,{id:18,x:249,y:995,k:1.79,d:1,near:true,alt:6},f,0);
    fallenActor(c,{id:31,x:1629,y:977,k:1.64,d:-1,near:true,alt:4},f,0);
  }
}
const kr=(k:number)=>-142*k;
const wobble=(f:number)=>sin(f*.12)*.5+.5;
function hope(c:C,f:number,baton:boolean){
  const t=smooth(f,3697,3809),warm=.29+t*.7;
  classGround(c,f,0,1-t*.69);
  const source:P=[ICE_CAGE[0]+40,ICE_CAGE[1]-10],k=out(ramp(f,3700,3776));
  const touchPoint:P=baton?[1021,746]:[1257,869],at=lerpP(source,touchPoint,k);
  ray(c,source,at,f,.94,883,'#ffd26a',110);
  glow(c,...at,163,104,'#ffa64a',warm*.51);
  spark(c,...at,19+warm*14,'#ffcb68');
  if(k>.22){
    for(let i=0;i<6;i++){
      const d=foreground[i];
      const pt:P=[d.x+d.d*21,d.y-42];
      ray(c,at,lerpP(at,pt,smooth(f,3732+i*4,3781+i*4)),f,warm*.68,883+i*17,i%2?'#fcdf91':'#ffe8a3',23+i*6);
    }
  }
  for(let j=0;j<4;j++)pulseRing(c,at[0],at[1],(f-3742-j*9)/58,147+j*92,'#ffde91',.39,-.1);
}
function smallGroup(c:C,f:number,second=false){
  const p=smooth(f,second?4140:3810,second?4199:3872);
  battlefield(c,f,.3);
  crack(c,1098,862,418,.52,GOLD);
  const actors=second?[[16,455,967,1.94,1],[34,777,885,1.42,1],[18,1412,953,2.02,-1],[37,1610,812,1.11,-1]] as const:
    [[31,368,963,1.98,1],[15,1155,884,1.45,-1],[33,1467,933,1.69,-1],[24,649,869,1.11,1]] as const;
  for(const [id,x,y,k,d] of [...actors].sort((a,b)=>a[2]-b[2])){
    const t=clip(p+(id%3)*.07),rise=t<.59?'rise':'channel';
    const o:Rig={x:x+(d*21*t),y,k,f,dir:d,pose:t<.59?'down':'rise',to:rise,
      blend:t<.59?t/.59:clip((t-.59)/.41),yaw:.78,emotion:t>.14?'focus':'hurt',power:t*.35,light:t>.10?GOLD:ICE,glint:t*.6};
    const h=handPoint(byNumber[id],o);
    if(id===15)crownStars(c,x+88,y-276,1.26,f);
    actor(c,byNumber[id],o);
    if(t>.08){
      ray(c,[ICE_CAGE[0]+43,ICE_CAGE[1]+8],h,f,t*.81,501+id,'#ffd977',100+(id%6)*10);
      pulseRing(c,x+17,y-9,mod(t+(id%6)*.12,1),198,'#ffda8e',.32);
      spark(c,...h,8+t*14,'#ffc760');
    }
  }
  glow(c,817,823,620,205,'#ff9f36',p*.29);
}
function forge(c:C,f:number,link=false){
  const t=smooth(f,3873,3978),actualWarm=clip(t+.18);
  battlefield(c,f,.28);
  glow(c,872,825,636,188,'#ef9b2d',actualWarm*.49);
  sigil(c,867,834,.68+(link?.31:.24)*t,f,'#ffda8e',undefined,.31);
  const actors=link?[[18,468,902,1.95,1],[37,715,816,1.35,1],[15,1351,883,1.80,-1]] as const:
    [[34,551,922,1.93,1],[31,342,986,2.32,1],[33,1535,924,1.67,-1],[16,144,844,1.13,1]] as const;
  for(const [id,x,y,k,d] of [...actors].sort((a,b)=>a[2]-b[2])){
    const o:Rig={x:x+d*t*36,y,k,f,dir:d,pose:'rise',to:'channel',blend:clip(t+.31),yaw:.77,glint:t*.5,power:t*.54,light:GOLD};
    const h=handPoint(byNumber[id],o);
    if(id===15)crownStars(c,x+104,y-288,1.19,f);
    ray(c,h,[865+t*21,824-t*23],f,actualWarm*.91,448+id,id%2?GOLD:ICE,56);
    actor(c,byNumber[id],o);
    if(id===34){terminal(c,h[0]+42,h[1]+18,.69+t*.25,f,'11A1 / LINK','code',['> HỘI TỤ CỰC QUANG']);drone(c,703,372,1.28,f);drone(c,829,446,.93,f+11)}
    if(id===18)terminal(c,h[0]-28,h[1]+65,.94,f,'GIAO ĐIỂM','map');
  }
  pulseRing(c,881,823,mod((f-CUE.resolve)/42,1),628,'#ffe4a4',.31);
}
export const auroraNames=[1,3,7,12,16,19,24,28,31,35,2,4,5,6,14,22,26,33,37,8,10,11,17,18,21,29,32,34,9,13,15,20,23,25,27,30,36];
function nameRibbons(c:C,f:number,a:number){
  // Two narrow light-ribbon tracks carry one roster third at a time. Names
  // breathe in groups of six or seven so they remain legible above the cast.
  const page=Math.max(0,Math.min(2,Math.floor((f-4203)/45)));
  const ids=auroraNames.slice(page*13,Math.min(auroraNames.length,(page+1)*13));
  const phase=(f-4203-page*45)/45,fade=smooth(phase,0,.13)*(1-smooth(phase,.83,1));
  const cols=['#ffd48e','#83f3f3'];
  for(let row=0;row<2;row++){
    const names=ids.filter((_,i)=>i%2===row),y=72+row*48,freq=f*.031+row*1.2,
      x0=69+row*34,x1=1518-row*42,col=cols[row];
    const path:P[]=Array.from({length:50},(_,i)=>{
      const t=i/49,x=mix(x0,x1,t);
      return [x,y+11*sin(t*PI)+sin(freq+t*TAU)*5];
    });
    opacity(c,a*fade,()=>{
      line(c,path,col+'28',39);line(c,path,'#0b1029f2',32);
      names.forEach((id,i)=>{
        const t=(i+.5)/names.length,x=mix(x0,x1,t),ny=y+11*sin(t*PI)+sin(freq+t*TAU)*5;
        const pulse=1;
        spark(c,mix(x0,x1,i/names.length),ny,3.2,col,t*.7);
        label(c,byNumber[id].name,x,ny+7,22*pulse,{color:'#fff7df',stroke:'#1b2945',width:3,max:(x1-x0)/names.length-18});
      });
    });
  }
}
function litFormation(c:C,f:number){
  const u=smooth(f,4020,4305),full=smooth(f,launch,launch+9),detach=smooth(f,impact,4350);
  const source:P=[SOURCE[0]+11*sin(f*.078),SOURCE[1]+8*sin(f*.08)],target:P=[GOAL[0]+detach*80,GOAL[1]-detach*65];
  battlefield(c,f,.50+.22*u,detach);
  glow(c,1070,812,1033,216,'#ed9a32',.40+full*.31);
  rect(c,-228,655,2402,423,grad(c,0,647,0,1060,'#ffe0a000','#8be9ff34','#da97c260','#a97a636e'));
  groundSeal(c,949,916,1.93,f,'#ffd984','11A1');
  sigil(c,943,866,1.07+u*.26,-f*.81,'#6cf9f5',undefined,.32);
  for(let j=0;j<4;j++)pulseRing(c,951,861,mod((f-4213+j*6)/39,1),651,'#ffdb82',.30);
  const rig=(b:Block):Rig=>{
    const move=1-u,front=b.near,asym=b.alt%5;
    const x=b.x-b.d*(move*(front?51:19))+sin(f*.069+b.alt*.81)*(front?5.15:2.23);
    const y=b.y+move*17+(front?sin(f*.073+b.alt)*2.4:0),power=(front?.38:.25)+full*(front?.3:.38);
    return {x,y,k:b.k,f:f+asym*3,dir:b.d,yaw:front?.73+asym*.037:.62+asym*.038,pose:front&&b.id===34?'work':'channel',
      to:b.id===15?'strike':b.id===18?'reach':b.id===31?'guard':b.id===16?'guard':b.alt%3===0?'strike':'reach',
      blend:front?.19+asym*.086+.17*full:.24+b.alt*.024,back:b.id===33&&full<.5,light:front&&b.d===1?'#ffe4a8':'#caffff',lean:(asym-1.8)*.069+b.d*.015,power,glint:full*.43+.27};
  };
  for(const b of lineup.filter(k=>!k.near)){
    const o=rig(b),p=byNumber[b.id],h=handPoint(p,o);
    ray(c,h,source,f,u*(b.alt%2?.34:.24),82+b.id,b.alt%3===0?ICE:GOLD,31+b.alt*19);
    actor(c,p,o);
  }
  const light=rng(173);
  for(let j=0;j<30;j++){
    const a=light(0,TAU), len=light(40,352)*(u+.3), t=mod(f*.061+light(),1);
    const x=source[0]+cos(a)*len*t,y=source[1]+sin(a)*len*.54*t-t*t*124;
    line(c,[[x,y],[x+cos(a)*14,y+sin(a)*9]],j%3?'#ffdd9aa4':'#b3fcffad',light(1.05,3.1));
  }
  if(full>.006)beam(c,source,lerpP(source,target,Math.min(1,full+.035)),f,full*(1-detach*.58),311);
  for(const b of lineup.filter(k=>k.near)){
    const o=rig(b),p=byNumber[b.id],h=handPoint(p,o);
    if(b.id===15){
      crownStars(c,o.x-85*b.d,o.y-262,1.37,f);
      sixStarAura(c,o.x+b.d*87,o.y-208,142,f,.40+full*.48);
    }
    ray(c,h,source,f,Math.max(.43,.56+u*.21-detach*.32),998+b.id,b.alt%2?GOLD:ICE,32+b.alt*15);
    actor(c,p,o);
    if(b.id===34)terminal(c,h[0]+14,h[1]+8,.64,f,'11A1 / LINK','radar');
    spark(c,...h,4+o.k*2+full*7,b.d===1?'#ffbc48':'#8df6f7',b.d*.13);
  }
  drone(c,458,331,1.19,f);drone(c,514,419,.81,f+14);
  if(full>.014){
    radialRush(c,source[0],source[1],f,full*.39,'#f8eaba',985);
    for(let j=0;j<3;j++)pulseRing(c,target[0],target[1],(f-launch-j*6)/41,333,GOLD,.51,-.125);
    spark(c,...source,27+full*40,'#ffc249');
  }
  burst(c,target[0],target[1],(f-impact)/39,'#ffe593',54,605,5701);
  if(detach>.004){
    glow(c,target[0],target[1],543,197,'#ffcf47',.77);
    pulseRing(c,target[0],target[1],(f-impact)/26,670,'#fff0b6',.53,-.16);
    lightning(c,target[0],target[1],ICE_CAGE[0]+38,ICE_CAGE[1],831,'#ffdb63',.66);
    burst(c,ICE_CAGE[0],ICE_CAGE[1]+51,(f-impact)/39,'#9fecff',34,287,2254);
  }
  if(u>.35)dofBokeh(c,f,.35+.38*u,713);
}

export function drawClimax(c:C,f:number){
  const s=shot(f,cuts),i=Math.min(17,s.i),detail=i===3||i===5||i===7||i===13||i===14;
  const isWide=i===2||i===4||i===8||i===9||i===16||i===17;
  const mode=detail?'push':i===0||i===1||i===10?'low':isWide?'wide':'whip';
  const camera=angle(f,s.start,s.end,mode,i%3===1?21:i%3===2?-22:0,shakeAt(f,[strike,strike+8,launch,impact],46,22));
  if(i>=13){
    const dolly=smooth(f,4017,4338);
    camera.x=11-19*dolly;camera.y=-8;camera.z=.967+.038*dolly;
    camera.tilt=.20;camera.roll=-.025+.019*dolly;
    camera.shake=Math.min(camera.shake??0,17);
  }
  const stage:Stage={place:'eclipse',f,cam:camera,heat:i<6?.08:i<10?.40:i<13?.54:i===13?.24:.79,
    storm:i<6?.99:i<10?.78:i<16?.66:.52,dark:i===2?.22:i===3||i===4||i===5?.32:i===13?.25:i===17?.035:.065};
  beginStage(c,stage);
  switch(i){
    case 0:case 1:earlyBattle(c,f,i===1);break;
    case 2:case 4:classGround(c,f,0,.98);break;
    case 3:snowDetail(c,f,false);break;
    case 5:desperation(c,f);break;
    case 6:touch(c,f);break;
    case 7:touch(c,f,true);break;
    case 8:case 9:hope(c,f,i===9);break;
    case 10:smallGroup(c,f);break;
    case 11:case 12:forge(c,f,i===12);break;
    // Hope leads into the first uninterrupted stand. Keep the fallen bodies
    // out of the red countdown so the class never collapses a second time.
    case 13:case 14:case 15:case 16:case 17:litFormation(c,f);break;
  }
  finishStage(c,stage);
  if(i===0)location(c,f,ACT.climax,'HỒI III   /   NHẬT THỰC BĂNG','Hàn Băng Ma Đế',PINK,53);
  if(i>=13)nameRibbons(c,f,smooth(f,4203,4210)*(1-smooth(f,4339,4347)));
  if(i===1||i===4||i===8||i===12||i===16)whip(c,f,s.start,i%2?1:-1);
}
