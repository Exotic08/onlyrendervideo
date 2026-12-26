import {byNumber, roster, teacher} from '../cast';
import {angle,closeMatte,location,shakeAt,shot,whip} from '../direction';
import {burst,crack,frostSpike,pulseRing,radialRush,sigil} from '../fx';
import {type C,type P,PI,TAU,clip,cos,ellipse,glow,grad,label,line,local,mix,opacity,out,poly,pulse,radial,ramp,rect,rng,shape,shard,sin,smooth,spark} from '../paint';
import {chain,crystalCage,flag,frostKing,snowman} from '../props';
import {actor,castShadow,handPoint,looseScarf,type Rig} from '../rig';
import {beginStage,finishStage,lightning,type Camera,type Stage} from '../stage';
import {CUE,scarfOwner} from '../timing';

const skyIce='#b6ebff', blue='#64dcff', rim='#ffe0a2', violet='#b08afa';
const cuts=[0,68,150,237,298,360,432,498,570,628,679] as const;

function crownCastle(c:C,x:number,y:number,k:number,heat=0){
  local(c,x,y,0,k);
  glow(c,5,-135,400,275,heat>.4?'#6f86ff':'#4c6dbf',.45);
  const r=rng(996);
  for(let i=0;i<11;i++){
    const u=(i-5)*42+r(-7,7), h=91+171*(1-Math.abs(i-5)/7)**2+r(7,52),d=r(23,46);
    const tip=u-d*.2;
    poly(c,[[u-d,0],[u-d,-h+d*1.25],[tip,-h],[u+d,-h+d*1.4],[u+d,0]],
      grad(c,u-d,-h,u+d,0,'#5a92c6','#263f6a','#0c1939','#224065'),skyIce+'67',1.33);
    poly(c,[[tip,-h],[tip+8,-h+d*1.75],[tip+11,0],[u+d,0],[u+d,-h+d*1.4]],'#101d47a8');
    for(let j=0;j<4;j++){
      const v=-h+48+j*29;if(v>-12)break;
      const b=u-d*.58+r(-4,4);
      poly(c,[[b-5,v+18],[b-5,v+2],[b,v-7],[b+4,v+2],[b+4,v+18]],i%3===1?'#aee7ff96':'#6bc1f093','#b5deec57',.8);
      line(c,[[u-d,v+22],[u+d,v+23]],'#83bded4d',1.1);
    }
    line(c,[[u-d,-h+d*1.23],[tip,-h],[tip-4,-h-19]],'#b9f6ffe5',1.3);
  }
  shape(c,'M-48 2L-46-70-27-102 0-122 28-101 45-68 49 2Z',grad(c,-51,-64,49,-10,'#10284d','#28689f','#112143'),'#9de7ff78',2.1);
  shape(c,'M-24 1V-57Q-19-78 0-96Q19-76 24-57V1Z','#060e2b','#91dcffaf',1.8);
  glow(c,0,-42,61,69,'#429ffc',.39);
  c.restore();
}
function glassFront(c:C,f:number){
  if(f>=69)return;
  const p=ramp(f,4,66),r=rng(2439),center:P=[1090,510],n=19;
  for(let i=0;i<n;i++){
    const a=TAU*i/n+r(-.045,.045),b=TAU*(i+1)/n+r(-.03,.03);
    const d=95+r(10,126),x=cos(a),y=sin(a),len=1460,sep=out(p)*r(320,1470);
    local(c,center[0]+x*sep,center[1]+y*sep+f*f*.09,p*(i%2?.57:-.46));
    opacity(c,(1-p)**.67,()=>{
      poly(c,[[x*d,y*d*.64],[cos(b)*(d+39),sin(b)*(d+39)*.64],[cos(b)*len,sin(b)*len*.72],[x*len,y*len*.72]],
        grad(c,0,0,x*len,y*len,i%4===1?'#132557f1':'#214b77f2',i%3?'#539ecda9':'#84cdf8d3','#0c1737f8'),'#c4f5ffd3',1.8+i%4);
      poly(c,[[x*d,y*d*.64],[x*len,y*len*.72],[cos(b)*len,sin(b)*len*.72]],'#c5faff16');
      line(c,[[x*124,y*83],[x*288-55,y*179],[x*361-126,y*226],[x*557-159,y*344]],'#e7ffffac',1.7);
      line(c,[[x*284-55,y*179],[x*309-122,y*177],[x*355-187,y*214]],'#63d6ffac',1.2);
    });
    c.restore();
  }
  opacity(c,(1-p)*.78,()=>{
    crack(c,...center,1110,.8,skyIce,142);
    glow(c,...center,279,80,blue,.84);
  });
  burst(c,...center,ramp(f,1,63),blue,55,1135,145);
}
function frozenCrown(c:C,f:number,x=397,y=401,k=1){
  const p=out(ramp(f,CUE.clockFreeze,CUE.clockFreeze+20));
  if(p<=0)return;
  local(c,x,y,0,k);
  crack(c,9,-1,160,p,skyIce,339);
  glow(c,0,1,152,142,'#6edcff',p*.46);
  for(let i=0;i<16;i++){
    const a=TAU*i/16,r=88+sin(i*3)*15;
    frostSpike(c,[cos(a)*r*.52,sin(a)*r*.72],[cos(a)*(r+35*p),sin(a)*(r+57*p)],i%3?'#a9edff':'#d8faff',6+p*9);
  }
  spark(c,3,-6,6+p*7,'#84ddff');
  c.restore();
}
function freezeRay(c:C,f:number,from:P,to:P){
  const p=pulse(f,CUE.clockFreeze-9,CUE.clockFreeze,CUE.clockFreeze+29),d=out(ramp(f,CUE.clockFreeze-9,CUE.clockFreeze));
  if(p<=0)return;
  const hit:P=[mix(from[0],to[0],d),mix(from[1],to[1],d)];
  opacity(c,p,()=>{
    line(c,[from,hit],blue+'37',64);line(c,[from,hit],skyIce+'75',31);line(c,[from,hit],'#e5feff',6);
    lightning(c,...from,...hit,116+Math.floor(f/4),blue,p*.73);
    spark(c,...hit,12+p*27,blue);
  });
}
function clockInsert(c:C,f:number,t:number){
  const x=995,y=486,k=.96+t*.0027;
  local(c,x,y,-.082,k);
  poly(c,[[-347,-311],[255,-392],[356,-268],[322,367],[-381,470]],grad(c,-390,-335,359,405,'#303c6a','#243962','#17213e'),'#8cb9e3be',3);
  poly(c,[[254,-392],[394,-291],[435,244],[322,367],[356,-268]],grad(c,256,-290,446,260,'#6a98c1','#203d67','#172345'),'#9be6ff7f',1.8);
  for(let i=0;i<6;i++){
    const v=-312+i*137;
    line(c,[[-354,v+34],[280,v-32],[402,v+15]],'#99c9ed74',2.9);
    line(c,[[-353,v+44],[280,v-22],[404,v+26]],'#0a1733ad',6.5);
  }
  const r=rng(528);
  for(let i=0;i<35;i++){
    const a=i*TAU/35,q=296+r(-22,38),u=cos(a)*q,v=sin(a)*q;
    poly(c,[[u,v],[u+r(-18,32),v+r(13,53)],[u+r(23,57),v+r(-20,36)]],i%3?'#9ac5e729':'#c2e6ff4a');
  }
  ellipse(c,0,1,264,264,'#0a1735','#99cded',11);
  const radius=235, sec=55*60-Math.max(0,CUE.clockFreeze-f)*.072;
  glow(c,0,0,307,281,blue,.36);
  ellipse(c,0,0,radius,radius,grad(c,-154,-207,177,184,'#1d577b','#132a51','#0c1d3b'),'#b3f2fc',8);
  for(const d of [213,202,164,149,105,21])ellipse(c,0,0,d,d,undefined,d<149?'#67d2ef6b':'#a1e9fcbd',d>200?3.4:1.9);
  for(let j=0;j<60;j++){
    const a=j*TAU/60,dx=sin(a),dy=-cos(a),n=j%5?192:172;
    line(c,[[dx*208,dy*208],[dx*n,dy*n]],j%5?'#8adff6':'#effcff',j%5?2:6);
    if(j%5===0){
      local(c,dx*153,dy*153,a);
      poly(c,[[0,-11],[6,0],[0,9],[-6,0]],'#4b90ad','#a5eafb',1.5);
      c.restore();
    }
  }
  for(const [a,l,w,h] of [[(11+sec/3600)*TAU/12,107,12,'#f4fbff'],[sec*TAU/3600,169,7,skyIce],[sec*TAU/60,186,2.7,'#f89fb9']] as const){
    local(c,0,0,a);
    poly(c,[[0,-l],[w,-l*.75],[w*.68,32],[-w*.67,32],[-w,-l*.75]],grad(c,-w,-l,w,32,h,'#64b2cc'),h,1.25);
    c.restore();
  }
  ellipse(c,0,0,15,15,'#dbf7fe','#eaedba',2.8);
  if(f>=CUE.clockFreeze){
    frozenCrown(c,f,0,0,2.46);
    const p=out(ramp(f,CUE.clockFreeze,CUE.clockFreeze+22));
    for(let i=0;i<16;i++){
      const u=-292+i*33,v=-273+sin(i*.57)*12;
      frostSpike(c,[u,v],[u+13*sin(i*.6),v+19+p*r(33,102)],'#c2f3ff',8+r(4,15));
    }
  }
  if(f>CUE.clockFreeze&&f<CUE.clockFreeze+26){
    const p=(f-CUE.clockFreeze)/26;
    burst(c,-30,17,p,blue,44,369,338);
    pulseRing(c,0,0,p,389,skyIce,1);
  }
  c.restore();
  freezeRay(c,f,[1760,884],[x+27,y-17]);
}
function abductionBeam(c:C,x:number,y:number,u:number,v:number,p:number,f:number){
  if(p<=0)return;
  local(c,x,y,Math.atan2(v-y,u-x));
  const d=Math.hypot(v-y,u-x),w=11+54*p;
  opacity(c,p,()=>{
    poly(c,[[0,-w],[d,-w*1.8],[d,w*1.55],[0,w]],grad(c,0,-w*1.8,0,w*1.55,'#4ddffd00','#459ddfa6','#b7f6ffce','#357ad74a','#398dca00'));
    line(c,[[0,0],[d,0]],'#a9f4ffaa',4);
    const r=rng(381);
    for(let i=0;i<24;i++){
      const n=((r(0,1)+f*(.009+i%5*.001))%1),y=sin(n*TAU*2+i)*w*r(.12,1.16);
      line(c,[[n*d,y],[(n+.06)*d,y+r(-9,9)]],i%3?'#a1e7ffab':'#e9faff',i%6?1.2:2.3);
    }
  });
  c.restore();
}
function standardBearer(c:C,leader:Rig,k:number){
  const [x,y]=handPoint(byNumber[31],leader),a=.29+sin(leader.f*.09)*.035;
  // The shaft runs through her palm and leans out ahead of her eyeline.
  flag(c,x+sin(a)*58*k,y-cos(a)*58*k,k,leader.f,a);
  actor(c,byNumber[31],leader);
}
function lowCast(c:C,f:number,light=0){
  const f1=out(ramp(f,156,208))*.85;
  const leader:Rig={x:207+f1*19,y:1005,k:2.04,f,pose:'guard',dir:1,back:true,yaw:.87,scarf:true,light:'#b8eaff'};
  standardBearer(c,leader,1.39);
  actor(c,byNumber[33],{x:572-f1*17,y:866,k:1.04,f,pose:'guard',dir:1,back:true,yaw:.88,scarf:true,light:'#a7f6ff'});
  actor(c,byNumber[18],{x:1657+f1*27,y:1006,k:1.62,f,pose:'guard',dir:-1,back:true,yaw:.73,scarf:true,light:light>.45?'#fce4a5':'#b9edff'});
}
function eyesMontage(c:C,f:number,t:number){
  const reps=[31,33,18,15],pos=[285,735,1185,1635],colors=['#ffc582','#97eaff','#bda3fe','#fff0aa'];
  const poses=['ready','reach','channel','strike'] as const;
  closeMatte(c,blue,508,.46);
  for(const [i,id] of reps.entries()){
    const x=pos[i], y=814+[8,-9,14,0][i], k=(2.22+.08*sin(t*.048+i))/byNumber[id].height,a=out(ramp(t,i*2,22+i*2));
    const panel:P[]=[[x-173,188],[x+259,176],[x+173,876],[x-259,888]];
    c.save();
    poly(c,panel,grad(c,x-148,191,x+130,846,'#10193ded','#234267dc','#0b122dec'));
    c.clip();
    glow(c,x+28,444,219,290,colors[i],.42);
    const dir=i<2?1:-1;
    for(let j=0;j<22;j++){
      const v=183+((j*103+i*17+t*3)%751);
      line(c,[[x-dir*278,v],[x+dir*(63+sin(j)*140),v-109]],colors[i]+(j%3?'29':'52'),j%3?1.6:3.3);
    }
    const offset=[-33,-45,8,52][i]+dir*(1-a)*31;
    actor(c,byNumber[id],{x:x+offset,y,k,f,pose:poses[i],yaw:.67+i%2*.11,dir,
      emotion:'focus',light:colors[i],glint:.52+i%2*.43});
    const a1=out(ramp(t,8+i*6,27+i*6));
    glow(c,x+dir*31,259,123,4,colors[i],sin(a1*PI)*.65,-.10);
    c.restore();
    line(c,[...panel,panel[0]],colors[i]+'c9',3.5);
    line(c,[[x-173,190],[x+105,183]],colors[i],7);
  }
  radialRush(c,961,465,f,.34,'#ccf6ff');
}
function formation(c:C,f:number,t:number){
  const charge=ramp(t,28,71),r=rng(4521);
  for(let i=0;i<37;i++){
    const row=Math.floor(i/13),slot=i%13,n=row===2?11:13;
    const p=roster[i],side=(slot<(n-1)*.50?1:-1) as 1|-1;
    const spread=[82,110,133][row],initial=960+(slot-(n-1)*.5)*spread+(row===1?28:0);
    const dy=[728,820,942][row]+r(-16,14),x=mix(initial,1083,charge*(.11+row*.07))+charge*side*(row===2?32:16);
    const y=dy-charge*(38+row*29),base=[.40,.59,.87][row]*r(.88,1.10);
    const z=charge*(.10+.04*row),start=22+(p.number%7)*2,commit=smooth(t,start,start+13);
    actor(c,p,{x,y,k:base*(1-z),f:f+i,pose:'ready',to:'run',blend:commit,dir:side,back:row>0&&slot>=2&&slot<=n-3,yaw:.63+.25*r(),light:slot%3===0?'#ffd5a4':'#b1ecff',power:.18*commit});
    if(commit>.6&&i%4===0)burst(c,x-side*11,y,(f+i*3)%31/31,'#b7edff',6,63,235+i);
  }
  radialRush(c,1111,429,f,.45*charge,'#d1edff');
}
function snowmanHand(f:number,k:number,reach:number):P{
  const a=-.25-reach*.48+sin(f*.09)*.2;
  return [(29+cos(a)*65+sin(a)*27)*k,(-79+sin(a)*65-cos(a)*27-sin(f*.19)*3*reach)*k];
}
function snowmanGrip(f:number):P{
  const rise=smooth(f,570,607),bend=.63*(1-rise);
  const [hx,hy]=snowmanHand(f,2.57,.30+.62*rise);
  return [mix(844,718,rise)+cos(bend)*hx-sin(bend)*hy,926+sin(bend)*hx+cos(bend)*hy];
}
export function drawOpening(c:C,f:number){
  const s=shot(f,cuts),{i,t,p}=s, shake=shakeAt(f,[CUE.kingLand,CUE.clockFreeze,CUE.abduction],37,22),cam:Camera=
    i===0?{x:-44*p,y:p*33,z:mix(1.32,1.017,out(p)),roll:.036*(1-p),shake}:
    i===2?{x:22*p,y:58-44*out(p),z:1.014+.10*p,roll:-.031+p*.008,shake}:
    i===9?{z:1}:
    i===10?{x:mix(36,-38,p),y:mix(19,-6,p),z:mix(1.086,1.010,out(p)),shake}:
    angle(f,s.start,s.end,i===1?'wide':i===3||i===5?'low':'push',i===4?9:i===9?0:-13,shake);
  const stage:Stage={place:'plaza',f,cam,storm:.72+smooth(f,68,153)*.51,heat:.04,dark:i===9?.50:i===7?.21:0,quiet:i===9,
    suppressClockTower:i===4};
  beginStage(c,stage);
  if(i!==4&&i!==7&&i!==9){
    crownCastle(c,1252,645,i===6?1.61:1.1, .52);
  }
  if(i<=1){
    const electric=f<75?.14:pulse(f,111,130,163);
    opacity(c,.82,()=>lightning(c,292,87,1400,499,667+Math.floor(f/12),'#ae8bff',electric));
    if(i===1){
      lowCast(c,f);
      actor(c,teacher,{x:1015,y:827,k:.94,f,pose:'ready',scarf:true,dir:1,yaw:.72,light:rim});
      glow(c,1247,480,422,174,'#6943b8',.57);
      const n=smooth(f,85,144);
      for(let j=0;j<11;j++)frostSpike(c,[160+j*163,580+sin(j)*37],[134+j*163,581+sin(j)*37-n*(33+j%4*13)],'#9ae9ff',5+n*11);
      radialRush(c,1242,472,f,.29+.32*n,'#d2dcff');
    }else{
      const standard:Rig={x:291,y:979,k:1.29,f,pose:'guard',dir:1,back:true,yaw:.85,light:'#99ecff',emotion:'focus'};
      standardBearer(c,standard,1.38);
      actor(c,byNumber[33],{x:1657,y:1010,k:1.43,f,pose:'guard',dir:-1,back:true,yaw:.75,light:'#bdeeff'});
      radialRush(c,1103,502,f,.32,skyIce);
    }
  }else if(i===2){
    const fall=ramp(f,150,CUE.kingLand),lift=(1-fall**2)*684,rebound=sin(ramp(f,CUE.kingLand,233)*PI)*26;
    const kingX=1220+sin(f*.042)*16,kingY=362-lift+rebound, land=ramp(f,CUE.kingLand,262);
    castShadow(c,kingX,862,5.3,.7*(.35+fall*.65));
    glow(c,kingX,478-lift,471,300,'#7e56f7',.54);
    frostKing(c,{x:kingX,y:kingY,k:1.08,f,phase:1,attack:.10+fall*.52-rebound*.012});
    if(f>165)lightning(c,916,-42,kingX,kingY+260,795+Math.floor(f/6),'#a69eff',.35+fall*.25);
    if(f>=CUE.kingLand){
      pulseRing(c,kingX,853,land,780,blue,.36);
      burst(c,kingX,822,land,skyIce,58,767,447);
      crack(c,kingX,845,398,smooth(f,208,230),skyIce,559);
    }
    lowCast(c,f,fall);
    radialRush(c,kingX,454,f,Math.min(.66,fall*.64),'#c7d6ff');
  }else if(i===3){
    const rev=pulse(f,237,263,304),x=1004,y=397+13*sin(f*.06);
    glow(c,x,471,583,407,'#534df0',.53);
    frostKing(c,{x,y,k:1.77,f,phase:1,attack:smooth(f,252,298)*.51});
    const start:P=[1354,255],target:P=[294,387];
    if(rev>.06){
      lightning(c,...start,...target,Math.floor(f/3)+113,'#72ddff',.41*rev);
      for(let j=0;j<8;j++)shard(c,1241+cos(j*TAU/8+f*.034)*127,324+sin(j*TAU/8+f*.034)*75,15+j%3*9,f*.049+j,'#bbefff',.46);
    }
    radialRush(c,x,y,f,.24+rev*.31,'#a8c5ff');
    closeMatte(c,violet,556,.72);
  }else if(i===4){
    clockInsert(c,f,t);
  }else if(i===5){
    const cap=smooth(f,CUE.abduction,431),x=916+184*cap,y=667-230*cap, scale=1.24+.13*cap;
    const from:P=[1240,202],to:P=[x,y+151];
    frostKing(c,{x:1434,y:389,k:.58,f,phase:1,attack:.44,alpha:.86});
    castShadow(c,916,810,2.16,1-cap*.51);
    abductionBeam(c,...from,...to,smooth(f,CUE.abduction-17,CUE.abduction+9)*(.87-cap*.13),f);
    if(f<CUE.abduction)actor(c,teacher,{x,y:y+146,k:1.245,f,pose:'guard',dir:1,yaw:.26,emotion:'shock',scarf:true,light:rim});
    else crystalCage(c,{x,y,k:scale,f,scarf:scarfOwner(f)==='teacher',teacherOnly:f<CUE.abduction+3,light:0});
    if(f>=CUE.abduction){
      const q=ramp(f,CUE.abduction,CUE.abduction+51);
      pulseRing(c,x,y+76,q,319,blue,.46,-.21);
      burst(c,916,791,q,skyIce,41,239,812);
    }
    actor(c,byNumber[31],{x:349,y:977,k:1.49,f,pose:'reach',dir:1,back:true,yaw:.79,light:'#b4efff'});
    actor(c,byNumber[33],{x:1583,y:983,k:1.15,f,pose:'ready',dir:-1,back:true,yaw:.83,light:'#a9e6ff'});
  }else if(i===6){
    const lift=out(p),x=mix(1100,1251,lift),y=mix(449,328,lift),k=mix(1.42,.91,lift);
    const reach=[x,y-19] as const;
    abductionBeam(c,1251,-29,x,y+234,smooth(f,432,446)*.71,f);
    for(const [j,dx,dy] of [[0,449,51],[1,-505,-67],[2,234,-207],[3,-274,-251]] as const)
      chain(c,[x+dx,y+dy],[reach[0]+(j%2?1:-1)*91*k,reach[1]+(j<2?67:-66)*k],f,.72-lift*.53,.68);
    crystalCage(c,{x,y,k,f,scarf:scarfOwner(f)==='teacher'});
    burst(c,x,y+110,((f-432)%53)/53,blue,16,154,658);
    radialRush(c,1235,315,f,.38+.17*p,skyIce);
  }else if(i===7){
    const drop=ramp(f,CUE.scarfFalls,543),cx=738-p*219,cy=358-p*50,cageScale=.85-p*.18;
    const [targetX,targetY]=snowmanGrip(570),drift=drop*.52+out(drop)*.48;
    // Mai's collar sits 44 local units above the cage centre.
    const dx=mix(cx+23*cageScale,targetX,drift),dy=mix(cy+sin(f*.06)*6-44*cageScale,targetY,drop**1.67);
    const k=mix(.93,2.36,out(drop)),angleFall=.10+sin(2*PI*drop)*.79*(1-drop);
    const fall=f<CUE.scarfFalls?0:1;
    glow(c,1021,856,601,125,'#4a96e9',.54);
    crystalCage(c,{x:cx,y:cy,k:cageScale,f,scarf:scarfOwner(f)==='teacher',alpha:.93});
    closeMatte(c,blue,697,.71);
    if(fall){
      const contact=out(ramp(f,543,558))*.88;
      castShadow(c,dx,dy+12,k*.84,contact,1.65);
      looseScarf(c,dx,dy,k,f,angleFall);
      glow(c,dx,dy,126,82,'#f7bb65',.26+.21*contact);
      if(f>=543)burst(c,dx,dy+7,ramp(f,543,570),skyIce,27,236,101);
      const r=rng(826);
      for(let i=0;i<29;i++){
        const a=r(-2.9,-.21),d=r(14,201)*(1-drop*.55),u=dx+cos(a)*d,v=dy+sin(a)*d*.57;
        if(i%3===0)spark(c,u,v,r(2,5)*(.35+drop*.65),'#ffe499');
        else line(c,[[u,v],[u-19,v+sin(f*.3+i)*16]],'#efd2998a',1.5);
      }
    }
  }else if(i===8){
    const rise=smooth(f,570,607), x=mix(844,718,rise),y=926,k=2.57,bend=.63*(1-rise),reach=.30+.62*rise;
    castShadow(c,x,y,k,1.02,1.13);
    local(c,x,y,bend);snowman(c,0,0,k,f,1,reach);c.restore();
    const [sx,sy]=snowmanGrip(f),grip=smooth(f,570,580);
    if(scarfOwner(f)==='snowman')looseScarf(c,sx,sy,mix(2.36,1.26,rise),f,.10-(.28+.11*sin(f*.12))*grip);
    const h=smooth(f,580,620);
    glow(c,sx,sy,106,68,'#f7bd50',.32);
    if(h>.05){
      pulseRing(c,1268,468,1-h,167,skyIce,.74);
      spark(c,1284,341,12+9*sin(h*PI),'#8be9ff');
    }
    crystalCage(c,{x:1285,y:339,k:.49,f,scarf:false,alpha:.76});
    actor(c,byNumber[31],{x:1552,y:942,k:1.4,f,pose:'ready',dir:-1,back:true,yaw:.97,light:'#a9eaff'});
  }else if(i===9){
    eyesMontage(c,f,t);
  }else{
    crystalCage(c,{x:1250,y:327,k:.68,f,scarf:false});
    abductionBeam(c,1250,45,1250,478,.31,f);
    for(const dir of [-1,1])chain(c,[1250+dir*239,375],[1250+dir*57,378],f,.25,.62);
    formation(c,f,t);
    snowman(c,79,961,1.05,f,1,.78);
    const [hx,hy]=snowmanHand(f,1.05,.78);
    if(scarfOwner(f)==='snowman')looseScarf(c,79+hx,961+hy,.70,f,.18);
  }
  finishStage(c,stage);
  if(i===0)glassFront(c,f);
  if(i===1)location(c,f,68,'HỒI I   /   23:55','Biến cố tại quảng trường',skyIce,82);
  if(i===3)location(c,f,237,'HÀN BĂNG MA ĐẾ','Băng Vương', '#badcff',74);
  if(i===9)whip(c,f,628);
  if(i===10)whip(c,f,679,-1);
}


