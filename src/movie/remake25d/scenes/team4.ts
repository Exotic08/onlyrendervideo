import {byNumber,teamMembers} from '../cast';
import {angle,location,shakeAt,shot,whip} from '../direction';
import {burst,crack,frostSpike,pulseRing,radialRush,sigil,sixStarAura,terminal} from '../fx';
import {C,P,PI,TAU,arc,clip,cos,ellipse,glow,grad,label,line,local,mix,opacity,out,poly,rect,rng,shape,shard,sin,smooth,spark} from '../paint';
import {frostKing} from '../props';
import {actor,handPoint,Rig} from '../rig';
import {beginStage,finishStage,gear,lightning,Stage} from '../stage';
import {ACT,CUE,secondsToMidnightAt} from '../timing';

const AMBER='#ffda8d', ICE='#a8e9ff', PINK='#ff7fae';
const cuts=[2550,2613,2660,2722,2785,2850,2915,2976,3026,3087,ACT.climax] as const;

const punch=CUE.towerPunch, regain=CUE.iceRegrows, bellHit=CUE.towerBell, breach=CUE.ceilingBreak;
const iceMelt=(f:number)=>smooth(f,2836,2919);
const spin=(f:number)=>Math.max(0,f-2772)*.28+Math.max(0,f-2967)*.65+Math.max(0,f-bellHit)*1.20;


function student(c:C,id:number,o:Rig){actor(c,byNumber[id],{yaw:.68,light:AMBER,...o})}

function towerDial(c:C,x:number,y:number,r:number,f:number,frozen=1){
  local(c,x,y);
  const active=smooth(f,bellHit-19,bellHit+14),col=active>.64?AMBER:ICE;
  const seconds=-secondsToMidnightAt(f);
  glow(c,0,-4,r*1.71,r*1.51,col,.30+active*.19);
  ellipse(c,12,20,r*1.135,r*1.122,'#090b22','#101a34',15);
  ellipse(c,0,0,r*1.09,r*1.09,grad(c,-r,-r,r,r,'#e3dcc0','#55496b','#9b6283','#2f395c','#9ab7cb'),col,2.6);
  ellipse(c,0,0,r*1.028,r*1.028,undefined,'#a7c4e39e',2.2);
  ellipse(c,0,0,r,r,grad(c,-r,-r,r,r,'#355778','#172c4a','#19223f','#13243b'),'#d2e6dd',2.7);
  for(const j of [.91,.86,.60,.55,.32])ellipse(c,0,0,r*j,r*j,undefined,col+(j>.79?'a3':'54'),1.8);
  for(let i=0;i<60;i++){
    const a=i*TAU/60,U=sin(a),V=-cos(a),k=i%5===0?-.16:-.066;
    line(c,[[U*r*.878,V*r*.878],[U*r*(.87+k),V*r*(.87+k)]],i%5?col+'94':'#fff5cb',i%5?1.45:4.35);
    if(i%5===0){
      ellipse(c,U*r*.96,V*r*.96,r*.021,r*.021,'#536887',col+'c3',1.4);
      label(c,['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5],U*r*.672,V*r*.677+r*.031,r*.121,{color:'#e9f2ff',face:'Georgia, serif',max:r*.38});
    }
  }
  for(const [a,h,w,colr] of [[seconds*TAU/43200,r*.48,r*.028,'#fff0cd'],[seconds*TAU/3600,r*.73,r*.018,'#dbf8ff'],[seconds*TAU/60,r*.826,r*.012,active>.5?'#ffc165':'#fc94af']] as const){
    local(c,0,0,a);
    poly(c,[[-w,r*.13],[-w*.6,-h*.78],[0,-h],[w*.7,-h*.78],[w,r*.13]],grad(c,0,-h,0,r*.13,colr,'#d8deef','#666e99'),'#1a2e46',.66);
    line(c,[[0,r*.04],[0,-h*.89]],colr,1.4);c.restore();
  }
  ellipse(c,0,0,r*.057,r*.057,'#f1dec4','#efe7c2',1.8);
  if(frozen>.015)opacity(c,frozen,()=>{
    const rt=rng(83);
    for(let j=0;j<17;j++){
      const a=rt(0,TAU),fx=cos(a),fy=sin(a),L=rt(r*.09,r*.28),r0=r*rt(.71,.98);
      const pts:P[]=[[fx*r0,fy*r0],[fx*(r0-L*.26)-fy*L*.22,fy*(r0-L*.26)+fx*L*.22],[fx*(r0-L*.72)+fy*L*.14,fy*(r0-L*.72)-fx*L*.14],[fx*(r0-L),fy*(r0-L)]];
      poly(c,[...pts,[fx*(r0-L*.09)+fy*L*.27,fy*(r0-L*.09)-fx*L*.27]],'#78cfff38');
      line(c,pts,'#aff6ffb6',1.3+rt());
    }
  });
  c.restore();
}
function deck(c:C,x:number,y:number,w:number,h:number,d=.30,lit=.0){
  const half=w*.5,z=h*d;
  const top:readonly P[]=[[x-half,y-h],[x+half-62*d,y-h],[x+half,y],[x-half-138*d,y]];
  poly(c,top,grad(c,x,y-h,x,y,'#182d48','#56779a','#2e4564'),'#abc9e1',2.5);
  poly(c,[[x-half-138*d,y],[x+half,y],[x+half-13,y+z+21],[x-half-136*d+13,y+z+21]],grad(c,x,y,x,y+z+21,'#69839f','#25394f','#101c34'),'#4b6180',1.9);
  line(c,[[x-half-138*d,y],[x+half,y]],lit>.4?'#f7c784':'#b2e2fb',2.2);
  for(let j=1;j<8;j++){
    const t=j/8,px=mix(x-half-138*d,x+half,t);
    line(c,[[px,y+5],[px+6,y+z+14]],'#9fc8e353',1.3);
    ellipse(c,px+30,y+Math.max(8,z*.53),3.1,2.3,'#0c1a32',lit>.4?'#ffc17f':'#b8e7fa',1.2);
    if(j%2)line(c,[[px,y-3],[mix(x-half,x+half-62*d,t),y-h+1]],'#d8f3fb74',.9);
  }
}
function pillar(c:C,x:number,y:number,k:number,f:number,growth:number,alpha=1){
  local(c,x,y,-.055,k);
  opacity(c,alpha,()=>{
    const r=rng(177),h=444*growth,col='#89ddff';
    if(h<5)return;
    glow(c,-17,-h*.51,153,Math.max(55,h*.69),'#5699ff',.49);
    for(let j=0;j<5;j++){
      const dx=([-94,56,-67,42,17] as const)[j],s=([-90,42,-62,33,-15] as const)[j],ht=h*r(.32,.76);
      frostSpike(c,[dx+.5,-13],[dx+s*.39,-ht],j%3?'#77cbf3':'#a3ecff',24);
    }
    const P1:P=[-5+sin(f*.057)*7,-h],P2:P=[68,-h*.656],P3:P=[65,-h*.245];
    poly(c,[[-79,-16],[-81,-h*.67],P1,P2,P3,[48,-10]],grad(c,-71,-h*.67,57,-h*.15,'#bbf8ff','#3e95c5','#2f579c','#5268ae','#28417d'),col,2.6);
    poly(c,[[-81,-h*.67],P1,[10,-h*.61],[0,-h*.21],[-24,-12],[-79,-16]],grad(c,-70,-h*.33,7,-h*.32,'#ccfaff','#63c8e2','#2869a8'),'#b1efff',1.65);
    poly(c,[P1,[27,-h*.57],[12,-h*.24],[29,-12],[48,-10],P3,P2],'#6ec7f158','#badfff',1.1);
    poly(c,[[10,-h*.61],[0,-h*.22],[-24,-12],[29,-12],[12,-h*.24],[27,-h*.57]],'#142c6b8a');
    for(let j=0;j<13;j++){
      const yy=-r(.07,.84)*h,xx=r(-57,47),l=r(12,73);
      line(c,[[xx,yy],[xx-l*.15,yy+l*.25],[xx+l*.16,yy+l*.41],[xx+l*.09,yy+l]],j%3?col+'9c':'#e1ffffbf',.9);
    }
    spark(c,18,-Math.min(h*.89,310),9+growth*5,'#a5f1ff');
  });
  c.restore();
}
function mechanism(c:C,x:number,y:number,k:number,f:number,focus=false){
  local(c,x,y,0,k);
  const t=spin(f),warm=smooth(f,2763,2860);
  glow(c,6,-45,391,268,warm>.4?'#efa465':'#66d4fc',.43);
  poly(c,[[-414,66],[-395,-313],[-282,-390],[324,-369],[390,-237],[365,68]],grad(c,-373,-384,340,62,'#6b7e9b','#222a49','#14172e','#655860'),'#c4b2aa90',2.5);
  for(const [a,b,r,q] of [[-278,-190,150,1],[268,-210,150,1],[-123,-96,130,-1],[128,-126,155,-1],[4,-293,118,1],[19,-46,98,1]] as const)
    gear(c,a,b,r,(t+(a+b)*.42)*(q<0?-1:1),focus?'#f6bb76':warm>.4?'#dca986':'#8ba2b9',q<0);
  for(const [a,b] of [[-278,-190],[268,-210],[-123,-96],[128,-126],[4,-293],[19,-46]] as const){
    ellipse(c,a,b,11,11,'#081c33','#ffdb9b',2);
    if(warm>.32)spark(c,a,b,7+sin(f*.277+a)*4,'#ffce82');
  }
  poly(c,[[-397,50],[379,51],[348,96],[-382,94]],grad(c,0,51,0,95,'#53637b','#19263a'),'#c3c6c6',1.9);
  c.restore();
}
function coloredCable(c:C,a:P,b:P,f:number,col:string,charge:number,curve=95){
  if(charge<.01)return;
  const p:P[]=Array.from({length:35},(_,i)=>{
    const t=i/34;return [mix(a[0],b[0],t),mix(a[1],b[1],t)-sin(t*PI)*curve+sin(t*26+f*.14)*sin(t*PI)*13];
  });
  opacity(c,charge,()=>{line(c,p,col+'37',16);line(c,p,col,3.6);line(c,p,'#fff2ce',1.2)});
}
function scroll(c:C,x:number,y:number,k:number,f:number,col='#ffdda1'){
  local(c,x,y,-.12+sin(f*.09)*.058,k);
  poly(c,[[-42,11],[-53,-16],[-19,-23],[42,-18],[47,14],[14,23],[-12,19]],grad(c,-42,-18,44,15,'#fbefc0','#ca9a72','#fff6c6'),col,1.7);
  for(let i=0;i<4;i++)line(c,[[-30,-9+i*6],[24-i*3,-10+i*7]],'#925961',1.1);
  ellipse(c,-49,-8,4,12,'#a76651','#f5d4a3',1.4,-.3);ellipse(c,43,-3,4.5,14,'#a76651','#f5d4a3',1.4,-.11);
  spark(c,20,11,5.5+sin(f*.23)*3,col);c.restore();
}
function wordRibbon(c:C,x:number,y:number,w:number,f:number,text:string,col:string,power:number){
  // The silk passes below the baseline. Leave the accents clear of every spark.
  const sway=sin(f*.044+x)*6;
  local(c,x,y+sway);
  opacity(c,power,()=>{
    glow(c,0,-12,w*.68,68,col,.16);
    const silk:P[]=Array.from({length:41},(_,i)=>{
      const t=i/40;
      return [(t-.5)*w,16+sin(t*TAU+f*.049)*4+(t-.5)*9];
    });
    const gleam=grad(c,-w/2,0,w/2,0,col+'00',col+'db','#fff2b3',col+'e6',col+'00');
    line(c,silk,gleam,3.5);
    line(c,silk.map(([u,v],i):P=>[u,v+sin(i*.16)*6]),gleam,1.25);
    const sweep=sin(f*.062+x)*.5+.5;
    spark(c,...silk[Math.round(sweep*40)],6,col);
    for(const d of [-1,1]){
      const u=w*.467*d;
      poly(c,[[u-8,-10],[u,-22],[u+8,-10],[u,2]],col+'8c',col,1.5);
      spark(c,u,-10,4,col);
    }
    label(c,text,0,1,34,{color:grad(c,0,-31,0,2,'#fffcf4',col),stroke:'#1b203e',width:4,max:w*.84,weight:900});
  });
  c.restore();
}
function lever(c:C,x:number,y:number,grip:P,f:number){
  // Keep the pivot bolted to the raised platform and the pommel in the glove.
  const hot=smooth(f,2999,3021);
  local(c,x,y);
  shape(c,'M-54 6L-37-56 12-67 43-29 51 10 -42 12Z',
    grad(c,-40,-29,35,12,'#968ba7','#34394d','#182c45'),'#a4d1e3',2.1);
  const dx=grip[0]-x,dy=grip[1]-y+32,len=Math.hypot(dx,dy);
  local(c,0,-32,Math.atan2(dx,-dy));
  poly(c,[[-10,0],[-8,-len],[9,-len],[11,0]],grad(c,-10,0,10,0,'#9cc1db','#5b6081','#dcac88'),'#f4d29e',1.5);
  for(const t of [.20,.76,.85])rect(c,-12,-t*len,24,7,'#fbd28a');
  ellipse(c,0,-len,22,17,grad(c,-16,-len-7,17,-len+8,'#f5a676','#8f3553','#c28466'),AMBER,2.1);
  if(hot>.02)spark(c,15,-len,hot*12,'#fce0a1');
  c.restore();
  ellipse(c,0,-32,26,24,'#2e3a54','#c4b4a8',2.7);
  ellipse(c,0,-32,12,12,'#946748',AMBER,2);
  glow(c,0,-32,88,64,AMBER,hot*.52);
  c.restore();
}
function goldenBell(c:C,x:number,y:number,k:number,f:number,rung:boolean){
  const t=(f-bellHit)/30;
  const a=rung?(sin(t*11.9)*.145*Math.exp(-t*.61)):-smooth(f,bellHit-22,bellHit)*.18;
  local(c,x,y,a,k);
  const warm=rung?.72+.24*sin(t*8.0)**2:.48;
  glow(c,0,44,220,185,'#ffaf44',warm);
  line(c,[[0,-220],[0,-64]],'#10192d',18);line(c,[[-4,-220],[-4,-74]],'#ccaf85',4.5);
  ellipse(c,0,-47,25,21,'#885034','#fbdc8f',4.3);
  shape(c,'M-16-47Q-89-43-80 9Q-82 67-126 114L-126 139Q0 169 126 139L128 116Q82 77 80 8Q87-37 16-47Z',
    grad(c,-127,21,132,39,'#d26639','#ffdda4','#d3864a','#f7b65b','#84405b','#dcb571'),'#fff0b3',3.3);
  shape(c,'M-125 113Q-26 135 128 114L126 139Q0 170-126 139Z',grad(c,-126,115,124,145,'#ac8356','#fff6c1','#cc794b','#7d4460'),AMBER,2.5);
  shape(c,'M-95 106Q-66 83-65 21Q-66-17-21-33Q-52 0-38 36Q-38 80-66 113Z','#fff7b494');
  shape(c,'M104 103Q50 83 47 17Q44-17 14-37Q82-29 70 10Q76 74 104 103Z','#6a374c68');
  ellipse(c,0,144,125,21,grad(c,-65,135,112,161,'#efbf73','#88415c','#512d48'),'#ffe7a2',2.2);
  line(c,[[11,139],[14,165]],'#b7714e',8);
  ellipse(c,15,171,17,13,'#d49367','#ffe7a3',3);
  for(const h of [7,79,97])arc(c,-1,h,Math.max(56,h*.45+64),h>69?12:8,PI*.02,PI*.98,'#fff6bda4',2.3);
  spark(c,-76,62,12*warm,'#ffec87');c.restore();
}
function towerRoof(c:C,f:number){
  const t=f<breach?0:.23+.77*smooth(f,breach,breach+14),r=rng(613);
  if(f>=breach-14&&f<breach){
    const de=smooth(f,breach-14,breach-1);
    line(c,[[620,3],[758,77],[826,54],[939,151],[1042,144],[1090,228],[1151,205],[1283,283],[1405,256]],'#5f3e70',4+de*3);
    line(c,[[620,3],[758,77],[826,54],[939,151],[1042,144],[1090,228],[1151,205],[1283,283],[1405,256]],'#f9afea',1.25+de*1.2);
  }
  if(t>.005){
    poly(c,[[511,-83],[1471,-78],[1462,169],[1389,188],[1364,268],[1269,282],[1156,255],[1002,339],[869,271],[765,298],[684,199],[548,174]],
      grad(c,909,0,1154,332,'#1c2157','#542b63','#a23b71','#271e4e'),'#dca5bc',4);
    glow(c,1104,156,581,418,'#e93480',.59*t);
    lightning(c,632,-74,1280,197,241+Math.floor(f/3),'#fc79ab',.64*t);
    for(let j=0;j<44;j++){
      const d=r(25,860),sign=r(-1,1),vy=r(22,80),xx=1082+sign*d*t,yy=188+r(-92,155)*t+vy*t*t*7;
      shard(c,xx,yy,r(6,55)*(1-t*.12),sign+t*(j%3),j%3?'#86bef2':'#ff82ac',.27+r()*.4);
    }
  }
  for(const [i,side] of [-1,1].entries()){
    local(c,960+side*187*t,-10-109*t,side*t*.10,side,1);
    poly(c,[[122,-120],[119,98],[213,207],[229,160],[337,216],[391,203],[462,289],[667,287],[1190,424],[1220,-120]],grad(c,267,-85,469,284,'#191b37','#282845','#101a34'),'#d5b0b2aa',3);
    line(c,[[119,98],[213,207],[229,160],[337,216],[391,203],[462,289],[667,287],[1190,424]],'#0c1128',10);
    line(c,[[119,98],[213,207],[229,160],[337,216],[391,203],[462,289],[667,287],[1190,424]],i?'#b9a4c5':'#89a9d4',2.2);
    for(let j=0;j<6;j++)line(c,[[254+j*163,-96],[277+j*164,117+j*42],[310+j*171,133+j*49]],'#555e879e',4.7);
    c.restore();
  }
}
function establishing(c:C,f:number){
  towerDial(c,1225,429,221,f);
  mechanism(c,851,665,.88,f);
  deck(c,983,895,1694,234,.37);
  const marks=[208,377,550,956,1090,1465,1610,1770];
  teamMembers(4).filter(p=>p.number!==15).forEach((p,i)=>{
    const x=marks[i],dir=x<1275?1:-1;
    const y=i%2?773:732,k=i%2?1.01:.91;
    student(c,p.number,{x:x-dir*(1-out((f-ACT.t4)/57))*46,y,k,f:f+3*i,
      dir,pose:'run',to:'ready',blend:smooth(f,2584,2612),yaw:.52+i%3*.11,light:ICE});
  });
  pillar(c,1295,833,1.12,f,1);
  const p=byNumber[15],o:Rig={x:625+smooth(f,2558,2610)*113,y:858,k:1.47,f,dir:1,pose:'run',to:'ready',blend:smooth(f,2596,2612),yaw:.73};
  sixStarAura(c,o.x-41,474,142,f,.87*smooth(f,ACT.t4+7,ACT.t4+29));
  actor(c,p,{...o,light:AMBER});
}
function punchShot(c:C,f:number){
  const p=byNumber[15],step=smooth(f,2617,punch),retreat=smooth(f,punch+18,2701),fr=(f-punch)/55;
  towerDial(c,1282,361,240,f);
  mechanism(c,1063,666,.72,f);
  rect(c,-164,30,2270,656,grad(c,0,0,0,745,'#0d0b2616','#1b0b2c00','#10172982'));
  deck(c,908,884,1438,172,.53);
  const hit=pulsePunch(f),x=753+step*166-retreat*116,y=834,k=2.05;
  const o:Rig={x,y,k,f,dir:1,pose:retreat>0?'strike':'ready',to:retreat>0?'recoil':'strike',blend:retreat>0?retreat:hit,
    yaw:.68,emotion:retreat>.23?'shock':'focus',power:step*(1-retreat)*.88,lean:-.07*(1-hit),light:AMBER};
  const contact=handPoint(p,o),h=1-smooth(f,punch,punch+9),regen=smooth(f,regain,2705);
  const impact=handPoint(p,{...o,x:919,pose:'strike',to:undefined,lean:0});
  const pillarX=impact[0]+122;
  if(f<punch+10)pillar(c,pillarX,840,1.26,f,.49+h*.51,.16+h*.84);
  if(regen>0){
    pillar(c,pillarX,840,1.32,f,.27+regen*.77);
    for(let j=0;j<5;j++){
      const dx=(j-2)*71;
      frostSpike(c,[pillarX+dx,840-j%2*17],[pillarX+dx*(1+regen*.67)-87*regen,823-regen*(115+j%3*49)],'#7ec6f4',16);
    }
    crack(c,pillarX,831,286,regen,'#b6edff',391);
  }
  const charge=(.52+.48*step)*(1-smooth(f,punch+28,punch+64));
  glow(c,x+8,y-281,288,333,'#ff9c34',charge*.57);
  sixStarAura(c,x-146,y-445,191+step*21,f,charge,'#ffd061');
  burst(c,...impact,fr,'#a1eaff',52,423,704);
  pulseRing(c,...impact,(f-punch)/29,359,'#ffd689',.70,-.2);
  burst(c,pillarX,737,(f-regain)/43,'#6acfff',26,213,341);
  radialRush(c,...impact,f,Math.max(0,hit-retreat)*.51+.02,ICE,234);
  student(c,30,{x:341,y:799,k:1.19,f,dir:1,pose:'guard',yaw:.66,light:ICE});
  actor(c,p,o);
  if(f>=punch-6&&f<punch+26){
    const flare=smooth(f,punch-6,punch)*(1-smooth(f,punch+6,punch+26));
    glow(c,contact[0]+50,contact[1]+12,155,90,'#ffa447',flare*.62);
    spark(c,contact[0]+19,contact[1]+3,27*flare,'#ffbf58');
  }
}
function formulaShot(c:C,f:number){
  const t=smooth(f,2727,2769),p=byNumber[30],unlock=smooth(f,2768,2784);
  towerDial(c,1283,342,242,f);
  mechanism(c,1063,750,1.12,f,true);
  deck(c,825,900,1296,184,.35);
  const o:Rig={x:529+57*t,y:845,k:1.83,f,dir:1,pose:'work',to:'reach',blend:unlock,yaw:.77,light:AMBER,power:.17+t*.48};
  student(c,15,{x:302,y:814,k:1.1,f,dir:1,pose:'guard',light:ICE,back:true});
  const hand=handPoint(p,o);actor(c,p,o);
  opacity(c,.83+t*.17,()=>terminal(c,931,446,1.60,f,'PHƯƠNG TRÌNH THỜI GIAN','formula',['ω = 2π/T','Δφ = 2π']));
  coloredCable(c,hand,[820,549],f,AMBER,t,22);
  coloredCable(c,[1120,448],[1237,475],f,AMBER,t,53);
  if(unlock>.01)spark(c,1264,537,11+unlock*15,'#ffe08a');
  arc(c,1283,342,263,263,-PI*.91,-PI*.91+TAU*unlock,'#ffdfa9b7',2.5);
}
function threeWriters(c:C,f:number,wide:boolean){
  const t=smooth(f,2785,2844),m=iceMelt(f),reveal=.42+.58*smooth(f,2785,2802);
  const xx=wide?1255:1284,yy=wide?365:341;
  towerDial(c,xx,yy,wide?227:249,f,1-m);
  mechanism(c,1160,745,wide?.98:1.03,f);
  deck(c,945,900,1430,192,.36,m);
  const vars=wide?[[20,475,844,1.48,1],[23,875,827,1.39,1],[25,1450,852,1.53,-1]] as const:
    [[20,452,850,1.68,1],[23,847,822,1.44,1],[25,1434,836,1.53,-1]] as const;
  const writers=vars.map(([id,x,y,k,d],i)=>{
    const p=byNumber[id],o:Rig={x:x-(1-t)*d*(42-i*9),y,k,f,dir:d,pose:'work',to:'reach',blend:clip(t-i*.09),yaw:id===23?.49:.60,glint:t*.31,light:AMBER,power:t*.47};
    const h=handPoint(p,o),col=i%2?'#b5f6ff':AMBER;
    coloredCable(c,[h[0],h[1]+8],[xx,yy+145-i*64],f,col,t*.8,39+i*22);
    sigil(c,o.x,y-5,.35*t+.24,f,col);
    return {p,o,h,col,d};
  });
  if(m>.015){
    burst(c,xx-124,yy+128,(f-2889)/45,'#b4efff',28,205,251);
    burst(c,xx+155,yy+80,(f-2901)/53,'#ffd995',20,183,254);
  }
  for(const [i,{p,o,h,col,d}] of writers.entries()){
    actor(c,p,o);scroll(c,h[0]+d*25,h[1]+8,.72+t*.28,f+i*4,col);
  }
  if(wide){
    wordRibbon(c,661,240,322,f,'TAM LIÊN',AMBER,1);
    wordRibbon(c,827,322,313,f,'NGÔN TỪ','#b2f1ff',1);
    wordRibbon(c,702,408,366,f,'KHAI THỜI ẤN',AMBER,1);
  }else{
    wordRibbon(c,757,342,490,f,'TAM LIÊN NGÔN TỪ',AMBER,reveal);
  }
}
function gearWork(c:C,f:number,leverClose:boolean){
  const t=smooth(f,2915,2971),pull=smooth(f,2981,3021);
  towerDial(c,1257,353,242,f,1-iceMelt(f));
  mechanism(c,928,764,1.17,f,true);
  deck(c,873,895,1472,188,.54,1);
  deck(c,1334,823,581,137,.49,1);
  // The camera pushes in on the same three performers and the same landing.
  // All three use one scale. Tuệ's extra height comes from the class roster.
  const scale=1.53;
  const levers:Rig={x:1225+65*pull,y:787,k:scale,f,dir:1,pose:'reach',to:'strike',blend:pull,
    yaw:.58,lean:-.18+.32*pull,light:AMBER,power:pull*.32};
  const tue=byNumber[36];
  lever(c,1404,777,handPoint(tue,levers),f);
  actor(c,tue,levers);
  if(leverClose)pulseRing(c,1404,745,(f-3013)/26,145,AMBER,.45);
  for(const [id,x,y,dir] of [[9,427,850,1],[13,933,849,-1]] as const){
    const o:Rig={x:x+t*(id===9?16:-18),y,k:scale,f,dir,
      pose:'work',to:'strike',blend:sin((f-2915)*.088+id)**2*.41,
      yaw:id===9?.43:.55,glint:t*.43,power:t*.17,light:id===9?ICE:AMBER};
    const p=byNumber[id],hand=handPoint(p,o);
    actor(c,p,o);
    local(c,...hand,dir*(-.42+sin(f*.19+id)*.26),dir*1.04,1.04);
    shape(c,'M-24-4L29-4 32-11 44-14 49-10 37-6 37 6 49 10 44 14 31 10 29 4 -24 4 -32 8 -42 3 -42-3 -30-8Z',
      grad(c,0,-11,0,8,'#bfd9ed','#4f6e99','#d8ac90'),'#ddfaff',1.25);
    spark(c,43,0,6+Math.abs(sin(f*.31+id))*7,'#ffd068');
    c.restore();
  }
}
function bellShot(c:C,f:number,breachShot:boolean){
  const t=smooth(f,3026,bellHit),a=smooth(f,bellHit,3074), falling=smooth(f,breach-2,breach+35);
  towerDial(c,556,374,234,f,Math.max(0,1-iceMelt(f)));
  mechanism(c,677,845,.68,f,true);
  towerRoof(c,f);
  deck(c,938,898,1674,153,.5,1);
  const bellX=breachShot?1448:1142,bellY=breachShot?370:366;
  goldenBell(c,bellX+falling*60,bellY-falling*73,breachShot?1.16:1.45,f,f>=bellHit);
  if(!breachShot){
    const p=byNumber[27],o:Rig={x:761+t*75,y:844,k:1.88,f,dir:1,yaw:.74,pose:'ready',to:'reach',blend:t,light:AMBER,power:.51*t};
    actor(c,p,o);const hand=handPoint(p,o);
    line(c,[hand,[901+sin(f*.126)*19,hand[1]-129],[bellX-13,bellY+167]],'#392e45',8);
    line(c,[hand,[901+sin(f*.126)*19,hand[1]-129],[bellX-13,bellY+167]],AMBER,2.6);
    for(let i=0;i<3;i++)pulseRing(c,bellX,bellY+116,(f-bellHit-i*7)/58,476,'#ffe3aa',.51);
    burst(c,bellX,bellY+137,(f-bellHit)/65,'#ffcc66',38,380,479);
    if(a>.06)coloredCable(c,[bellX-124,bellY+161],[638,427],f,AMBER,a*.82,71);
  }else{
    for(const [id,x,y,k,d] of [[27,607,814,1.48,1],[36,1474,832,1.53,-1],[13,331,851,1.55,1]] as const){
      student(c,id,{x:x-falling*d*113,y,k,f,dir:d,pose:'ready',to:'recoil',blend:falling,yaw:.63,emotion:falling>.06?'shock':'focus'});
    }
    if(f>=breach-8){
      const u=f<breach?smooth(f,breach-8,breach-1)*.32:.61+.39*smooth(f,breach,breach+19);
      frostKing(c,{x:1118-u*57,y:-142+417*u,k:.94+.19*u,f,phase:2,attack:.62+.27*u,alpha:.64+u*.36,staff:false});
      radialRush(c,1060,349,f,u*.71,'#f0c9ff',931);
      burst(c,1091,375,(f-breach)/50,'#e58aff',48,610,429);
      pulseRing(c,1080,342,(f-breach)/26,705,'#ecadff',.49,-.10);
    }
  }
}

export function drawTeam4(c:C,f:number){
  const s=shot(f,cuts),i=s.i,p=i===0||i===5||i===6?'wide':i===1||i===9?'low':i===3||i===7||i===8?'push':'whip';
  const stage:Stage={place:'tower',f,cam:angle(f,s.start,s.end,p,i%3===1?-23:13,shakeAt(f,[punch,regain,bellHit,breach],34,19)),
    storm:i>=9?.91:.27,heat:i<3?.22:i>=9?.46:.76,dark:i===2?.10:i>=8?.07:0};
  beginStage(c,stage);
  switch(i){
    case 0:establishing(c,f);break;
    case 1:case 2:punchShot(c,f);break;
    case 3:formulaShot(c,f);break;
    case 4:threeWriters(c,f,false);break;
    case 5:threeWriters(c,f,true);break;
    case 6:gearWork(c,f,false);break;
    case 7:gearWork(c,f,true);break;
    case 8:bellShot(c,f,false);break;
    case 9:bellShot(c,f,true);break;
  }
  finishStage(c,stage);
  location(c,f,ACT.t4,'TỔ 4   /   THÁP ĐỒNG HỒ','Phá Ấn Thời Quang',AMBER,68);
  if(i===2||i===4||i===6||i===9)whip(c,f,s.start,i%2?-1:1);
}
const pulsePunch=(f:number)=>smooth(f,2628,punch);
