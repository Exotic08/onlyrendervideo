import {byNumber, teams} from '../cast';
import {angle, location, shakeAt, shot, whip} from '../direction';
import {burst, calligraphySilk, crack, drone, frostSpike, gravityOrbit, pulseRing, radialRush, sigil, slash, terminal} from '../fx';
import {C, P, PI, TAU, clip, cos, ellipse, glow, grad, label, lerpP, line, local, mix, mod, opacity, out, poly, pulse, ramp, rect, rng, shape, shard, sin, smooth, spark} from '../paint';
import {chain, crystalCage, frostKing, iceMinion} from '../props';
import {animeCutIn} from '../panels';
import {actor, handPoint, type Rig} from '../rig';
import {beginStage, finishStage, lightning, type Stage} from '../stage';
import {ACT, CUE} from '../timing';

const ice='#87ecff', aurora='#8bffd3', rose='#ff98d7', gold='#ffde92', violet='#bca7ff';
const cuts=[0,60,116,184,232,295,367,408,480,513,560] as const;
const studs=[8,10,11,17,18,21,29,32,34] as const;
const cagePoint:P=[1117,465];
const chainHeads:P[]=[[609,84],[1425,62],[581,690],[1595,663]];
const chainWebEnds:P[]=[[1043,377],[1188,371],[1046,573],[1188,573]];
const chainOff=[CUE.droneCut,CUE.droneCut+12,2386,2401] as const;
const platformRows = [
  [[[-164,1043],[84,835],[260,790],[535,756],[778,752],[933,791],[887,901],[783,964],[737,1117]],1],
  [[[714,744],[838,705],[964,697],[1036,729],[986,786],[912,814],[829,838],[751,888],[651,873],[702,823]],0],
  [[[958,761],[1107,726],[1250,725],[1380,691],[1648,683],[1922,650],[2108,663],[2174,835],[1749,893],[1564,867],[1507,818],[1374,838],[1276,930],[998,917],[949,842]],1],
] as const;

function lowerIce(c:C,f:number,t:number){
  const r=rng(77);
  rect(c,-249,570,2438,820,grad(c,0,571,0,1115,'#23183b00',[.17,'#203d6ab3'],'#15294f','#070c29'));
  glow(c,824,798,848,207,'#545cd1',.27);
  glow(c,1036,726,608,165,'#57aef7',.30);
  for(let i=0;i<26;i++){
    const x=r(-230,2190),y=r(618,1300),h=r(54,289),w=r(28,h*.69+50),d=r(-48,38);
    poly(c,[[x-w,y+h],[x-w*.56,y+h*.41],[x+d,y],[x+w*.39+d,y+h*.44],[x+w,y+h]],grad(c,x-w*.46,y,x+w*.7,y+h,'#619dc8','#284571','#1e2a53','#102345'),'#67a9cc57',1.6);
    poly(c,[[x+d,y],[x+w*.39+d,y+h*.44],[x+w,y+h],[x+d*.73,y+h*.57]],'#9ec3fa42');
    if(i%3===0)glow(c,x+d,y+13,w*2,h*.46,'#85a7ff',.12);
  }
  platformRows.forEach(([ps,permanent],i)=>{
    const p=permanent?0:clip((f-CUE.riftFalls)/57);
    if(!permanent&&p>=1)return;
    const pts=ps.map(([x,y]):P=>[x+p*74+(y-785)*p*.57,y+465*p*p+(x-824)*p*.32]);
    for(let j=0;j<pts.length;j++){
      const a=pts[j],b=pts[(j+1)%pts.length],h=49+(i===0?31:17)+sin(j*.63+i)*8;
      poly(c,[a,b,[b[0]+10,b[1]+h],[a[0]+6,a[1]+h*.83]],grad(c,...a,a[0]+4,a[1]+h,'#609abd','#20406b','#152544'),'#87ccea8a',1.5);
      const k=lerpP(a,b,.52);
      poly(c,[a,k,[k[0]+15,k[1]+h*.83],[a[0]+6,a[1]+h*.68]],'#bceaff43');
      line(c,[[k[0]-5,k[1]+2],[k[0]+2,k[1]+h*.48],[k[0]+21,k[1]+h*.71]],'#152b5d',2);
    }
    poly(c,pts,grad(c,829,704,782,1114,'#accae2','#6898bd','#39577e','#152a55'),'#c3ebf9',2.05);
    for(let j=0;j<pts.length;j++){
      const a=pts[j],b=pts[(j+1)%pts.length];
      if(j%2===0)poly(c,[a,b,lerpP(a,[874+p*72,886+p*410],.24)],'#d2edfc35');
      if(j%3===1)line(c,[a,lerpP(b,pts[(j+3)%pts.length],.15),lerpP(a,pts[(j+3)%pts.length],.66)],'#a6d8ef9c',1.2);
    }
  });
  const age=(f-CUE.riftFalls)/65;
  if(age>=0&&age<1){
    burst(c,975,780,age,ice,50,449,852);
    burst(c,791,833,(f-CUE.riftFalls-9)/53,'#a998ff',37,325,823);
    pulseRing(c,902,788,age,427,'#9be5ff',.28,.11);
    crack(c,950,797,185,1-clip(age*1.5),ice,538);
  }
  for(let i=0;i<16;i++)glow(c,r(-65,2000)+sin(t*.04+i)*35,r(711,1161),r(91,277),r(18,48),i%3?ice:'#b198f9',.08);
}
function caged(c:C,f:number,o:{x?:number;y?:number;k?:number;chains?:boolean;light?:number;aim?:boolean}={}){
  const {x=cagePoint[0],y=cagePoint[1],k:scale=1,chains=true,light=0}=o;
  const shift=sin(f*.06)*6;
  if(chains){
    chainHeads.forEach((a,i)=>{
      const z=chainWebEnds[i],b:P=[x+(z[0]-cagePoint[0])*scale,y+(z[1]-cagePoint[1])*scale+shift];
      const snap=chainOff[i],p=ramp(f,snap,snap+42),mid=lerpP(a,b,.56),l=scale*.69;
      if(f<snap){
        chain(c,a,b,f,i>=2?.05+.32*(1-smooth(f,ACT.t3+25,CUE.riftFalls+23)):.08,l);
      }else if(p<1){
        chain(c,a,[mix(mid[0],a[0],out(p)*.71),mix(mid[1],a[1]+214,out(p))],f,.3+p*.54,l);
        const d=167*p+250*p*p;
        opacity(c,1-p*.74,()=>chain(c,[b[0]+p*(i%2?88:-98),b[1]+d*.76],[mid[0]+p*(i%2?-27:30),mid[1]+d],f,.47+p*.36,l));
        burst(c,...mid,(f-snap)/24,i>1?gold:ice,23,110,347+i);
        spark(c,...mid,17*(1-p),i>1?gold:ice,-.34);
      }
    });
  }
  const crackLevel=f>=CUE.cagePunch?.25+.69*smooth(f,CUE.cagePunch,CUE.cagePunch+25):0;
  crystalCage(c,{x,y,k:scale,f,crack:crackLevel,light,scarf:false});
  if(o.aim){
    const co='#a7ffeb',a=sin(f*.20)*.15+.64,x1=x+13,y1=y-8;
    opacity(c,a,()=>{
      for(const s of [-1,1]){
        for(const d of [-1,1])line(c,[[x1+s*81*scale,y1+d*30*scale],[x1+s*81*scale,y1+d*62*scale],[x1+s*47*scale,y1+d*62*scale]],co,3.2);
      }
      line(c,[[x1-112*scale,y1-6],[x1+102*scale,y1-6]],co+'a5',1.4);
      glow(c,x1,y1,119*scale,53*scale,'#77ffd8',.47);
      label(c,'MẶT KÍNH NGOÀI',x1,y1-75*scale,20*scale,{color:'#b7ffef',stroke:'#111333',width:3,max:237*scale});
    });
  }
}
function runner(c:C,id:number,x:number,y:number,k:number,f:number,o:Partial<Rig>={}){
  const a:Rig={x,y,k,f,dir:1,yaw:.76,pose:'run',light:'#acedff',...o};actor(c,byNumber[id],a);return a;
}
function squad(c:C,f:number,t:number,flight=0,skip:readonly number[]=[]){
  const marks:readonly P[]=[[129,878],[254,832],[748,810],[1334,778],[1456,737],[1571,772],[1695,750],[1796,803],[1256,887]];
  for(const [i,id] of studs.entries()){
    if(skip.includes(id))continue;
    const [px,py]=marks[i],k=.62+(i%4)*.085;
    const x=px+(flight>0?flight*(20+i*4):smooth(t,0,57)*29),y=py-flight*(106+i*8)+sin(f*.14+i)*flight*13;
    runner(c,id,x,y,k,f+i*6,{back:flight<.30&&i%3!==0,pose:flight>.02?'air':'run',shadow:flight<.11,
      yaw:.69,to:'channel',blend:flight*.48,power:flight*.38,light:flight>.14?'#e4d9ff':'#a6eaff'});
  }
}
function gravityRings(c:C,x:number,y:number,k:number,f:number,force:number){
  gravityOrbit(c,x,y,k,f,force,violet,91);
}
function keyboard(c:C,x:number,y:number,k:number,f:number){
  local(c,x,y,-.075,k);
  glow(c,0,26,422,168,'#44dafa',.22);
  shape(c,'M-380-58L377-75 496 105 473 165 -471 184 -483 127Z',
    grad(c,-383,-103,384,181,'#5db7d7','#14305b','#0a173a','#1c4b72'),'#95f1ff',3);
  shape(c,'M-380-58L377-75 496 105 -483 127Z',grad(c,0,-62,0,125,'#1b3b62','#08172e','#102344'),'#8cdbeb',2.2);
  const xAt=(i:number,j:number)=>-338+i*47+(i-7)*j*1.8,jAt=(i:number,j:number)=>-31+j*32-i*.56;
  for(let j=0;j<4;j++)for(let i=0;i<15;i++){
    if(j===3&&i>4&&i<9)continue;
    const x2=xAt(i,j),y2=jAt(i,j),w=j===3&&i===4?250:31+j*2.3;
    const hit=(Math.floor((f+i*7+j*2)/4)%14)===i;
    poly(c,[[x2,y2],[x2+w,y2-.5],[x2+w+5,y2+18],[x2-4,y2+19]],
      grad(c,x2,y2,x2+w,y2+18,hit?'#a9ffff':'#25466b',hit?'#28a8c7':'#0e1d38'),hit?'#b9ffff':'#4f7f9e',1.15);
    line(c,[[x2+5,y2+4],[x2+11,y2+4]],hit?'#fffbe5':'#8cd4eab8',1.15);
  }
  for(let j=0;j<5;j++)line(c,[[-449,142+j*5],[-297,141+j*5]],j%2?'#8bd3d365':'#2f92bb89',1.1);
  c.restore();
}
// The key bed is in the same world as the two articulated work-pose arms.
// The rig supplies alternating fingertip travel and the near-hand contact.
function consoleShot(c:C,f:number){
  animeCutIn(c,byNumber[34],{x:422,y:433,width:535,height:552,f,k:2.11,
    pose:'work',emotion:'focus',light:'#8af2f1',accent:ice,caption:'ANH TÚ  /  GIẢI MÃ'});
  const op:Rig={x:888,y:886,k:3.19,f,pose:'work',dir:1,yaw:.32,light:'#9cf6ff'};
  const [x,y]=handPoint(byNumber[34],op);
  terminal(c,1417,308,1.45,f,'> PROMPT OVERDRIVE!','code',['> CẮT  XÍCH  01 / 02','> GỬI LỆNH  ▷']);
  line(c,[[1222,550],[1295,472],[1308,418]],'#99faff8c',2.2);
  // Track the working hand horizontally. The two alternating wrists hit the
  // back and front rows while the keyboard's writing plane stays level.
  keyboard(c,x+123,453,.62,f);
  actor(c,byNumber[34],op);
  glow(c,x,y,62,21,ice,.16+.23*sin(f*.39)**2);
  if(sin(f*.39)>.70)spark(c,x+26,y+7,6,ice);
}
function glider(c:C,o:Rig,f:number){
  const [x,y]=handPoint(byNumber[8],o),k=o.k*.58;
  local(c,x,y,-.10+sin(f*.12)*.12,k);c.translate(0,-104);
  const w=sin(f*.23)*24;
  poly(c,[[-246,-73],[-119,-99],[-31,-72],[-4,-55],[37,-58],[126,-116],[238,-81],[165,-62],[101,-23],[34,-12],[-89,-26]],
    grad(c,-244,-80,239,-23,'#55fbfb','#2091b9','#133351','#4dd2f2','#affcf5'),'#a9faff',2.7);
  poly(c,[[-246,-73],[-119,-99],[-93,-55],[-31,-72],[-61,-40],[-191,-59]],'#d6fdff81');
  poly(c,[[126,-116],[238,-81],[165,-62],[103,-36],[123,-68],[173,-78]],'#9ffbfa9b');
  line(c,[[-157,-71],[-25,-9],[-19,104]],'#869ebd',3);
  line(c,[[146,-76],[18,-15],[3,103]],'#d6e8e8',3);
  line(c,[[-22,104],[12,104]],'#e5feff',5.7);
  line(c,[[-32,-17],[-8,13],[23,-10]],'#427caa',4);
  shape(c,'M-32-15L-35 24 -29 49 -23 36 -20 10Z',grad(c,-34,-15,-20,50,'#ffb965','#db5361'),'#ffe7a8',1.24);
  shape(c,'M34-15L31 '+(33+w)+' 24 '+(62+w)+' 17 '+(49+w)+' 23 8Z',grad(c,19,0,34,55,'#f8bc63','#c84a70'),'#ffe7a8',1.24);
  c.restore();
}
function soldier(c:C,x:number,y:number,k:number,f:number,bound:number){
  iceMinion(c,x,y,k,f,.29*(1-bound),bound*.48,-1);
  if(bound>.04)opacity(c,bound,()=>{
    ellipse(c,x,y-k*63,61*k,14*k,undefined,'#ff86c375',9,-.18);
    ellipse(c,x,y-k*63,61*k,14*k,undefined,'#ffeaf3',2.2,-.18);
  });
}
function crystalBreaker(c:C,o:Rig,charge:number){
  const [x,y]=handPoint(byNumber[32],o);
  local(c,x,y,-.2+.14*charge,o.k*.81);
  glow(c,0,0,66,43,gold,.30+.23*charge);
  shape(c,'M-25-13L-13-20 9-18 20-8 17 9 8 15 -18 15 -26 3Z',
    grad(c,-26,-19,19,13,'#fff4d5','#e9913c','#643254','#211c4c'), '#fff7bc',1.65);
  shape(c,'M-23-12L-11-17 -7-1 -16 12 -23 4Z M-3-16L7-16 16-7 3-5Z','#fff1aa');
  shape(c,'M-8-6L3-12 11-4 4 7 -4 8Z','#9aeaff','#fff',1.3);
  for(let j=0;j<3;j++)line(c,[[8+j*3,11-j*4],[17+j,5-j*4]],'#fdf3d8',1.4);
  spark(c,3,-3,3+charge*5,'#ffefbc');
  c.restore();
}
function calligraphy(c:C,x:number,y:number,k:number,f:number,a:number){
  calligraphySilk(c,x,y,k,f,a,'#ff9bd2','THIÊN CƠ');
}
function snowboard(c:C,o:Rig,f:number,bend:number){
  const k=o.k,r=rng(888);
  local(c,o.x,o.y+5,-.16+bend*.34,k);
  shape(c,'M-93-3Q-74-12-43-6L54-7Q93-8 109-27Q107-4 72 5L-64 6Q-90 8-93-3Z',
    grad(c,-90,0,106,-7,'#4cb7d1','#0f2852','#744e7e','#fe8e84'),'#b4f5fe',1.8);
  line(c,[[-84,-2],[-38,-1],[-8,-1],[39,-3],[84,-1]],'#ffdc9c',1.35);
  for(let j=0;j<13;j++){
    const x=r(-135,-20)-r()*bend*54,y=r(-17,17),v=r(21,104);
    line(c,[[x,y],[x-v,y+r(-18,45)]],j%3?'#bbf8fda8':'#fed09d9e',1.2+r()*1.9);
    if(j%4===0)shard(c,x-v*.46,y-5,r(3,8),f*.42+j,ice,.31);
  }
  c.restore();
}
function blade(c:C,o:Rig,id:number,f:number){
  const h=handPoint(byNumber[id],o),k=o.k;
  const end:P=[h[0]+156*k,h[1]-80*k],base:P=[h[0]+33*k,h[1]-9*k];
  line(c,[[h[0]-10*k,h[1]+10*k],base],'#3f335f',13*k);
  line(c,[[h[0]-12*k,h[1]+11*k],base],'#f8c97f',3*k);
  poly(c,[base,[base[0]+57*k,base[1]-45*k],end,[end[0]-58*k,end[1]+48*k],[base[0]+16*k,base[1]+9*k]],
    grad(c,...base,...end,'#52baeb','#267ab8','#c1fcff','#f9fff0'),'#ccf7fe',1.6*k);
  line(c,[[base[0]+10*k,base[1]+1*k],[end[0]-12*k,end[1]+8*k]],'#f1ffffb6',2.2*k);
  spark(c,...end,5*k,ice,f*.01);
}
function swat(c:C,f:number,s:number){
  if(s<=0)return;
  const sweep=out(s),r=rng(642);
  const x=mix(1690,909,sweep),y=mix(488,606,sweep);
  glow(c,x+19,y-3,274,183,'#b673ff',.47);
  for(let j=0;j<8;j++){
    const a:[number,number]=[1634+j*28,378+j*32],b:[number,number]=[x-r(-5,164),y+j*11];
    const t=clip(.26+s*.61+j*.006);
    slash(c,a,b,t,j%3?'#b5e7ff':'#ff9aca',31+j*3,-.10+j*.009);
    if(j%2===0)lightning(c,...a,...b,324+j+Math.floor(f/2),'#e598ff',s*.58);
  }
  const wrist:P=[x+75,y+9];
  line(c,[[1513,487],wrist],'#151942',89);
  line(c,[[1513,472],wrist],'#604c91',52);
  line(c,[[1513,457],wrist],'#a6cfff',4);
  local(c,x,y,-.21);
  const plate=grad(c,-158,10,76,-87,'#18194c','#294979','#526baf','#9389d8','#555385');
  shape(c,'M-214 3L-157-44 -18-79 86-59 130-1 88 78 -65 109 -172 61Z',plate,'#b9e3ff',3);
  shape(c,'M-204 4L-125-34 -12-66 64-50 24-10 -83 8 -121 31Z','#afbedf');
  shape(c,'M-179 30L-89 11 -39 36 -53 72 -120 78 -166 56Z','#1a2b53','#8492b6',2);
  for(let i=0;i<4;i++){
    local(c,-60+i*26,-17+i*21,.07-i*.18);
    shape(c,'M-36-11L20-23 94-11 126 3 116 13 68 12 21 30 -37 14Z',plate,'#c0d7ef',2);
    shape(c,'M-36-10L20-23 94-10 116 1 66-3 14 12Z','#d4d4e9');
    c.restore();
  }
  c.restore();
}

export function drawTeam3(c:C,f:number){
  const t=f-ACT.t3,q=shot(t,cuts);
  const stage:Stage={place:'rift',f,storm:.76,heat:q.i===8?.47:.11,cam:angle(t,q.start,q.end,
    (['wide','low','push','push','whip','wide','low','whip','push','low','wide'] as const)[q.i],
    [31,-16,-84,-75,55,11,38,56,-32,6,31][q.i],shakeAt(f,[CUE.riftFalls,CUE.droneCut,CUE.cagePunch,CUE.kingSwat],q.i>=8?32:24,18))};
  beginStage(c,stage);
  if(q.i!==3&&q.i!==4)frostKing(c,{x:q.i===2?1591:q.i===9?1566:1640,y:q.i===9?361:327,k:q.i===0?.40:q.i===1?.46:q.i===9?.68:.53,f,
    phase:1,dir:1,attack:q.i===9?pulse(f,CUE.kingSwat-15,CUE.kingSwat+3,CUE.kingSwat+27):.10+.18*sin(f*.13)**2,staff:q.i!==9});
  lowerIce(c,f,t);
  if(q.i===4||q.i===8)iceMinion(c,q.i===4?1630:276,q.i===4?818:891,.84,f,
    .16+.13*sin(f*.091)**2,q.i===8?.22:0,q.i===4?-1:1);
  if(q.i!==3)caged(c,f,q.i===2?{x:1323,y:435,k:1.32,aim:t>126}:q.i===8?{x:1261,y:474,k:1.45}:q.i===9?{x:1172,y:451,k:1.20}:{});

  if(q.i===0){
    squad(c,f,t,0,[18,17]);
    const a=runner(c,18,mix(374,417,smooth(t,0,58)),878,1.94,f,{back:false,yaw:.69,light:'#cbf3ff'});
    runner(c,17,812,886,1.38,f,{pose:'guard',yaw:.68,glint:.48});
    const h=handPoint(byNumber[18],a);
    terminal(c,h[0]+101,h[1]-35,.76,f,'PHƯƠNG LINH', 'map');
    if(t>34)lightning(c,h[0]+157,h[1]-63,1070,440,391,'#a7ffeb',smooth(t,37,55)*.5);
    radialRush(c,1203,586,f,.29,ice,382);
  }else if(q.i===1){
    const flight=out(ramp(f,CUE.riftFalls+3,CUE.riftFalls+38));
    squad(c,f,t,flight,[21]);
    const lift=sin(clip(flight)*PI*.64)*173;
    const z=runner(c,21,434+flight*66,858-lift,2.28,f,{pose:'recoil',to:'channel',blend:flight,shadow:false,
      dir:1,yaw:.67,emotion:'focus',power:.63*flight,light:'#eacbff'});
    const h=handPoint(byNumber[21],z);
    gravityRings(c,z.x+34,z.y-203,1.12,f,smooth(t,67,103));
    gravityRings(c,961,803-flight*137,1.00,f+5,flight);
    gravityRings(c,1105,767-flight*104,.86,f+10,flight);
    if(t>82)terminal(c,h[0]+109,h[1]-93,.71,f,'F = ma','formula',['ĐẢO TRỌNG LỰC']);
    radialRush(c,796,784,f,.43,violet,669);
  }else if(q.i===2){
    const m=runner(c,18,375,880,2.24,f,{pose:'work',to:'reach',blend:smooth(t,126,165),yaw:.83,light:'#ceefff'});
    const h=handPoint(byNumber[18],m);
    terminal(c,h[0]+119,h[1]-46,1.03,f,'ĐỊNH VỊ MỤC TIÊU','map');
    const sp=runner(c,17,825,867,1.86,f,{pose:'guard',glint:.41+pulse(t,135,156,175)*.58,yaw:.65,
      light:'#e0cbff'});
    const hs=handPoint(byNumber[17],sp);
    terminal(c,hs[0]+81,hs[1]-123,.73,f,'THIÊN NHÃN','radar');
    const p=smooth(t,122,152);
    line(c,[[h[0]+191,h[1]-52],[h[0]+281,h[1]-60],[1322,436]],'#6cefc491',1.7+1.2*p);
    glow(c,1319,437,171,116,'#74f5c9',.3*p);
    if(p>.70)for(let j=0;j<3;j++)pulseRing(c,1319,435,mod((t+10*j)*.033,1),97,aurora,.64,-.31);
  }else if(q.i===3){
    consoleShot(c,f);
    pulseRing(c,1261,452,(t-218)/20,135,ice,.42);
    radialRush(c,1115,675,f,.25,ice,927);
  }else if(q.i===4){
    const set=[[-450,686],[73,472],[-85,220],[359,783],[295,571]] as const;
    const a:Rig={x:425,y:883,k:2.36,f,pose:'work',yaw:.32,light:'#aaf3ff'};
    const h=handPoint(byNumber[34],a);
    terminal(c,h[0]+161,458,1.08,f,'DRONE CONTROL','code',['> XÍCH 01','> XÍCH 02']);
    keyboard(c,h[0]+89,563,.44,f);
    actor(c,byNumber[34],a);
    glow(c,...h,53,17,ice,.27);
    set.forEach(([sx,sy],i)=>{
      const start=234+i*7,end=(i%2?CUE.droneCut+12:CUE.droneCut)-ACT.t3;
      const p=out(ramp(t,start,end)),tar=lerpP(chainHeads[i%2],chainWebEnds[i%2],.56);
      const x=mix(sx,tar[0],p),y=mix(sy,tar[1],p)-sin(p*PI)*(71+i*19);
      const k=mix(1.58-i*.13,.50,p),u=f+i*12;
      drone(c,x,y,k,u,1);
      line(c,[[x-237*(1-p*.6),y+68*(1-p*.55)],[x,y]],
        grad(c,x-170,y+31,x,y,'#38b7ed00','#a5f9ffb9'),k*3.14);
      if(f>=CUE.droneCut-4+i*2)for(let j=0;j<3;j++){
        const a=f*.66+j*TAU/3;
        line(c,[[x+cos(a)*8,y+sin(a)*8],[x+cos(a)*20,y+sin(a)*20]],'#dffff9',1.6);
      }
    });
    radialRush(c,1055,373,f,.48,ice,212);
  }else if(q.i===5){
    const p=smooth(t,294,318),d=smooth(t,310,351),pos=mix(711,905,p*.37+d*.63);
    const a=runner(c,8,pos,751-sin(mix(.13,.87,d)*PI)*106,1.48,f,{pose:'air',to:'reach',blend:.82,dir:1,yaw:.68,shadow:false,
      lean:-.29+sin(t*.15)*.07,light:'#b8f7ff',power:.11});
    glider(c,a,f);
    const quill=runner(c,29,389+173*d,874-40*sin(d*PI),2.23,f,{pose:'reach',to:'channel',blend:d*.76,
      yaw:.74,shadow:d<.12,light:'#ffe0b5',power:.28*d});
    const [x,y]=handPoint(byNumber[29],quill);
    local(c,x+19,y-29,-.57,quill.k*.78);
    shape(c,'M-6 19L33-28 47-32 42-5 28 6 1 24Z',grad(c,-5,22,45,-31,'#883f7c','#fff5d6','#fc98ce'),'#ffe1d6',1.65);
    line(c,[[-3,22],[40,-25]],'#ffd5e7',1.4);c.restore();
    const bind=smooth(t,316,337);
    soldier(c,1748,767,.97,f+23,bind);soldier(c,1570,823,1.17,f+13,bind);soldier(c,1361,795,1.36,f,bind);
    const silkX=mix(x+305,1251,bind),silkY=mix(y-7,707,bind);
    if(bind>.01)opacity(c,bind,()=>{
      const tip:P=[silkX-(155+105*bind)*1.55,silkY+1.55*(sin(f*.017)*(64+8*bind)-sin(f*.022)*6)];
      const trail=new Path2D();trail.moveTo(x+55,y-128);
      trail.quadraticCurveTo(x+135,y-84,...tip);
      shape(c,trail,undefined,'#ff89ce80',11);shape(c,trail,undefined,'#fff5fb',2.1);
    });
    calligraphy(c,silkX,silkY,1.55,f,bind);
    glow(c,x+27,y-46,107,71,rose,bind*.38);
    opacity(c,pulse(t,300,308,345),()=>label(c,'SKY RAID GO!',1226,281,38,{face:'Consolas, monospace',color:'#c6fcff',stroke:'#102044',width:5,max:443}));
    radialRush(c,1229,474,f,.32,ice,766);
  }else if(q.i===6){
    const p=smooth(t,353,405),v=pulse(t,356,379,405),x=mix(367,655,p),y=mix(913,853,p);
    const a=runner(c,11,x,y,2.42,f,{pose:'guard',to:'rise',blend:.35*v,lean:v*.26,yaw:.78,
      shadow:true,light:'#fff4ab',dir:1});
    snowboard(c,a,f,v);
    const b=runner(c,10,1044+167*p,852-48*p,1.78+q.p*.12,f,{pose:'run',to:'strike',blend:.76*smooth(t,391,412),
      dir:1,yaw:.83,light:'#a8fcff'});
    blade(c,b,10,f);
    for(let i=0;i<5;i++)slash(c,[x-435-i*39,y-18+i*7],[x+36,y-36],.39+i*.066,'#a3ebff',16,.04);
    radialRush(c,1123,556,f,.47,ice,891);
  }else if(q.i===7){
    const p=smooth(t,408,447);
    const board=runner(c,11,432+163*p,894-63*p,2.06,f,{pose:'guard',to:'reach',blend:.42*p,yaw:.86,lean:.25,
      light:'#ffe2a2'});
    snowboard(c,board,f,.69);
    const swing=pulse(t,413,435,453)+.7*pulse(t,437,452,465);
    const z=runner(c,10,884+241*p,864-73*p-sin(p*PI*.83)*136,1.94,f,{pose:'air',to:'strike',blend:swing*.93,
      dir:1,yaw:.81,power:swing*.66,shadow:false,light:'#afffff'});
    blade(c,z,10,f);
    slash(c,[754,716],[1434,369],(f-chainOff[2]+7)/27,'#84f8ff',54,.06);
    slash(c,[1418,711],[813,373],(f-chainOff[3]+8)/28,'#ffd6ad',49,-.08);
    burst(c,883,626,(f-chainOff[2])/33,ice,26,239,616);
    burst(c,1414,618,(f-chainOff[3])/32,'#ffdb9b',25,191,615);
    radialRush(c,1050,525,f,.47,ice,622);
  }else if(q.i===8){
    const jump=smooth(t,463,508),windup=smooth(t,467,487),impact=smooth(t,492,509);
    const target:P=[1074,445+sin(f*.06)*6], catchUp=smooth(t,487,509);
    const a:Rig={x:mix(535,856,jump),y:mix(900,807,jump)-sin(jump*PI*.82)*120,k:2.27,f,
      pose:'air',to:'strike',blend:impact,dir:1,yaw:.88,shadow:false,lean:-.12*windup,power:.35+impact*.39,light:'#ffdfae',
    };
    const hand=handPoint(byNumber[32],a);
    a.x+=catchUp*(target[0]-hand[0]);
    a.y+=catchUp*(target[1]-hand[1]);
    if(f>=CUE.cagePunch)crack(c,...target,112,smooth(f,CUE.cagePunch-2,CUE.cagePunch+5),ice,534);
    actor(c,byNumber[32],a);
    crystalBreaker(c,a,.37+.63*impact);
    const h=handPoint(byNumber[32],a);
    glow(c,...h,102+60*impact,53+34*impact,'#f79d60',.15+impact*.22,-.36);
    radialRush(c,...target,f,.59,'#f8d9b1',217);
    slash(c,[616,701],target,(t-481)/33,'#ffe7ac',51,.05);
    burst(c,...target,(f-CUE.cagePunch)/27,gold,36,303,627);
    pulseRing(c,...target,(f-CUE.cagePunch)/34,243,ice,.51,-.26);
  }else if(q.i===9){
    const recoil=out(ramp(f,CUE.kingSwat,CUE.kingSwat+23)),strike=smooth(f,CUE.kingSwat-9,CUE.kingSwat+12);
    const pos=mix(800,366,recoil),py=824+recoil*48-sin(recoil*.88*PI)*111;
    const z=runner(c,32,pos,py,2.27,f,{pose:'strike',to:'recoil',blend:Math.max(.22,recoil),
      dir:1,yaw:.71,lean:-recoil*.32,emotion:recoil>.25?'hurt':'shock',shadow:false,light:'#c5aaf7',power:.10});
    crystalBreaker(c,z,1-recoil*.78);
    if(strike>.01)swat(c,f,strike);
    const h=handPoint(byNumber[32],z);
    glow(c,h[0],h[1],154,93,'#908bff',.20*recoil);
    burst(c,1110,581,(f-CUE.kingSwat)/26,'#dca2ff',35,374,543);
    pulseRing(c,1110,581,(f-CUE.kingSwat)/36,414,violet,.62,.09);
    for(let i=0;i<4;i++)slash(c,[1198+i*95,386+i*49],[pos+10-i*39,py-143+i*32],
      clip((f-CUE.kingSwat-1+i*2)/25),'#dff0ff',23+i*4,-.11);
    radialRush(c,1110,581,f,.49,violet,298);
  }else{
    const struggle=smooth(t,563,583);
    const down=runner(c,32,402,886,1.61,f,{pose:'down',to:'rise',blend:struggle*.71,yaw:.87,dir:1,emotion:'hurt',light:'#b8d6fa'});
    crystalBreaker(c,down,.11);
    runner(c,11,735,902,1.51,f,{pose:'kneel',to:'guard',blend:struggle*.24,yaw:.70,dir:-1,light:'#ffdea3'});
    runner(c,18,177,878,1.36,f,{pose:'recoil',to:'ready',blend:struggle,dir:1,yaw:.69,light:'#deccff'});
    runner(c,10,1064,873,1.49,f,{pose:'guard',yaw:.69,dir:1,back:true,light:'#a9f4ff'});
    runner(c,29,1299,815,1.16,f,{pose:'guard',yaw:.72,dir:1,back:true,light:'#d2f5ff'});
    const p=smooth(t,564,591);
    glow(c,1472,285,276,130,'#a39bff',.19+p*.39,-.39);
    if(t>583)lightning(c,1710,285,1388,139,735+Math.floor(f/2),violet,p*.46);
    radialRush(c,1424,407,f,.2+.23*p,ice,898);
  }
  finishStage(c,stage);
  location(c,f,ACT.t3,'TỔ 3  /  THIÊN CƠ KHÔNG KÍCH','Khe vực Lâu Đài Băng',teams[2].accentColor,88);
  if(q.i===4||q.i===7||q.i===9)whip(c,t,q.start,q.i===9?-1:1);
}

