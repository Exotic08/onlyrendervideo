import {byNumber, teams} from '../cast';
import {angle, location, shakeAt, shot, whip} from '../direction';
import {burst, crack, frostSpike, pulseRing, radialRush, sigil, slash} from '../fx';
import {C, P, PI, TAU, clip, cos, ellipse, glow, grad, label, lerpP, line, local, mix, mod, opacity, out, poly, pulse, ramp, rect, rng, shape, shard, sin, smooth, spark, star} from '../paint';
import {frostKing, hexShield, iceMinion} from '../props';
import {animeCutIn} from '../panels';
import {actor, handPoint, type Rig} from '../rig';
import {beginStage, finishStage, lightning, type Stage} from '../stage';
import {ACT, CUE} from '../timing';

const ice='#86e6ff', pale='#def8ff', gold='#ffdc85', magenta='#f0a6ff';
const shots=[0,68,126,171,242,297,349,390,465,519,565] as const;
const cuts=[0,.076,.147,.223,.294,.363,.43,.503,.575,.649,.723,.793,.871,.941,1];
const near:[P,P]=[[-520,1164],[2160,1088]],far:[P,P]=[[1100,563],[1490,550]];
const split=.63;
function mark(z:number,u:number):P{
  return lerpP(lerpP(near[0],far[0],z),lerpP(near[1],far[1],z),u);
}
const edge=(z:number)=>split+sin(z*83)*.025+cos(z*42)*.028;
const kAt=(z:number)=>mix(2.37,.53,z);
const gap=(z:number)=>z>.214&&z<.85;
const beamFrom:P=[1442,334];
const lockCorners=[[.32,.12],[.52,.48],[.65,.10],[.82,.46]] as const;

function tile(c:C,z1:number,z2:number,u1:number,u2:number,r1:number,r2:number,j:number,drop=0){
  const a=mark(z1,u1),b=mark(z1,u2),d=mark(z2,r1),e=mark(z2,r2);
  const depth=18+Math.max(0,1-z1)*35;
  local(c,...a,drop*.17);c.translate(-a[0]+drop*99,-a[1]+318*drop**1.49);
  poly(c,[a,b,[b[0]+4,b[1]+depth],[a[0]+4,a[1]+depth]],
    grad(c,a[0],a[1],a[0],a[1]+depth,'#386a95','#142b50','#101c3a'),'#527aad',1.35);
  poly(c,[b,e,[e[0]+4,e[1]+depth*.74],[b[0]+4,b[1]+depth]],grad(c,...b,...e,'#244467','#15426b'),'#5da3c6',1.15);
  poly(c,[a,b,e,d],grad(c,...a,...e,j%2?'#4d91b5':'#387ca8','#337399','#68bacc','#486c99'),'#a9ebf8a9',j%2?1.4:2.4);
  const p=lerpP(a,b,.18),q=lerpP(d,e,.16),w=lerpP(a,b,.81),v=lerpP(d,e,.85);
  poly(c,[p,lerpP(p,w,.54),lerpP(q,v,.71),q],'#cdf0f526');
  line(c,[p,q],'#c8feff83',1.23);
  line(c,[w,v],'#1c4f8182',1.63);
  if(j%3===1){
    const mid=lerpP(p,w,.26),tail=lerpP(q,v,.45);
    poly(c,[lerpP(p,q,.38),mid,tail,[tail[0]+17,tail[1]+10]],'#ddf9ef3d');
    line(c,[mid,tail],'#d3faff82',1.22);
  }
  c.restore();
}
function cable(c:C,u:number,from:number,to:number,f:number,isBroken:boolean){
  const r=rng(61+Math.round(u*139));
  const hanging:P[]=[];
  for(let i=0;i<=16;i++){
    const t=i/16,z=mix(from,to,t),[x,y]=mark(z,u);
    const slack=(isBroken?.07:.012)*sin(t*PI)*(137+r(0,41));
    hanging.push([x,y-(1-z)*175-30+slack+sin(f*.09+t*2)*2]);
    if(i%4===0){
      const base=mark(z,u);
      poly(c,[base,[base[0]-11+z*7,base[1]+6],[x-9+z*5,y-(1-z)*190-39],[x+4,y-(1-z)*191-38]],grad(c,x-15,y,x+4,y,'#14355e','#639dbc','#c4f9fc'),'#a6ebf3',1.3);
      spark(c,x+1,y-(1-z)*190-39,(1-z)*3+1,ice);
    }
  }
  line(c,hanging,'#0c2147',6);
  line(c,hanging,'#98d6ebaa',2.4);
}
function causeway(c:C,f:number){
  const broke=f>=CUE.bridgeBreak;
  const r=rng(869);
  rect(c,-310,490,2580,935,grad(c,0,490,0,1020,'#1c447600',[.15,'#143c65'],[.34,'#0b2047'],'#070e29'));
  glow(c,1202,810,857,192,'#2f80b8',.32);
  glow(c,525,1060,471,298,'#6238b2',.29);
  for(let j=0;j<19;j++){
    const x=r(-230,2190),y=r(657,1245),l=r(34,155),h=r(95,374);
    poly(c,[[x-l,y+h],[x-l*.77,y+64],[x-l*.09,y+2],[x+l*.45,y+61],[x+l,y+h]],grad(c,x,y,x,y+h,'#4a81a9','#1c4068','#0a1d3e'),'#81cbee38',1.3);
    poly(c,[[x-l*.09,y+2],[x+l*.45,y+61],[x+l,y+h*.71],[x+l*.25,y+h*.68],[x+l*.09,y+101]],'#6faac550');
    if(j%4===0)glow(c,x,y+34,l*2.3,h*.37,'#45b2e0',.24);
  }
  for(let i=0;i<13;i++){
    const x=r(15,1882)+sin(f*.025+i)*20,y=r(740,1234);
    glow(c,x,y,r(74,216),r(13,51),'#63aefc',.14,.09);
  }
  for(let i=cuts.length-2;i>=0;i--){
    const a=cuts[i],b=cuts[i+1]-.002,m=(a+b)/2,fractured=broke&&gap(m);
    const s1=fractured?edge(a):split,s2=fractured?edge(b):split;
    tile(c,a,b,0,s1,0,s2,i);
    if(!fractured)tile(c,a,b,s1,1,s2,1,i+2);
    else {
      const elapsed=f-CUE.bridgeBreak-(i%4)*2;
      if(elapsed<47)tile(c,a,b,s1,1,s2,1,i+2,.034+out(Math.max(0,elapsed)/48)*1.33);
      const l1=mark(a,s1),l2=mark(b,s2),j=lerpP(l1,l2,.55);
      line(c,[l1,[j[0]+7,j[1]-5],l2],'#d2fcff',2.05);
      for(let n=0;n<4;n++){
        const q=lerpP(l1,l2,n/4);
        poly(c,[q,[q[0]+10,q[1]+2],[q[0]+13-n,q[1]+19]],grad(c,...q,q[0]+20,q[1]+15,'#defcff','#4ba4c4','#15305a'));
      }
    }
  }
  cable(c,0,0,1,f,false);
  if(!broke)cable(c,1,0,1,f,false);
  else {
    cable(c,1,0,.213,f,true);cable(c,1,.853,1,f,true);
    const a=mark(.214,1),b=mark(.852,1);
    shape(c,'M'+a[0]+' '+(a[1]-130)+'Q'+(a[0]+118)+' '+(a[1]-147)+' '+(a[0]+188)+' '+(a[1]+104),undefined,'#b9dce592',2.1);
    shape(c,'M'+b[0]+' '+(b[1]-46)+'Q'+(b[0]+14)+' '+(b[1]+20)+' '+(b[0]+63)+' '+(b[1]+71),undefined,'#c2f0fa8a',1.7);
    for(const [j,z] of [.23,.32,.44,.59,.74,.82].entries()){
      const [x,y]=mark(z,.74);
      burst(c,x,y,(f-CUE.bridgeBreak-j*3)/55,ice,17,125+j*36,563+j*9);
    }
  }
}
function at(c:C,id:number,z:number,u:number,f:number,rig:Partial<Rig>={}){
  const [x,y]=mark(z,u);
  const o:Rig={x,y,k:kAt(z),f,dir:1,yaw:.66,light:'#c8f3f7',...rig};
  actor(c,byNumber[id],o);
  return o;
}
function iceVolley(c:C,f:number,aim:P,strength=1,origin:P=beamFrom){
  const age=f-ACT.t2;
  for(let i=0;i<34;i++){
    const r=rng(388+i*67);
    const start=27+(i*21)%151, dur=22+i%7,p=(age-start)/dur, next=(age-start-190)/dur;
    const t=p<=1?p:next;
    if(t<0||t>1.09)continue;
    const aim2:P=[aim[0]+r(-517,349),aim[1]+r(-111,230)],a:P=[origin[0]+r(-45,90),origin[1]+r(-62,41)];
    const h=lerpP(a,aim2,t**.81),b=lerpP(a,aim2,Math.max(0,t**.81-.02-r(.12,.29)));
    opacity(c,(1-Math.max(0,t-.9)*3)*strength,()=>{
      frostSpike(c,b,h,i%4?ice:'#c3a1f6',5+sin(i*1.8)**2*14);
      line(c,[a,b],'#99eaff4c',2+(i%3)*.65);
      if(i%6===0)spark(c,...h,4,ice);
    });
  }
}
function bolt(c:C,a:P,b:P,t:number,i=0){
  const x=out(t),h=lerpP(a,b,x),s=lerpP(a,b,clip(x-.47));
  const k=(1-t*.42);
  slash(c,a,b,clip(t*.86),'#b9f9fd',34+k*16,(i%2?-.07:.055));
  line(c,[s,h],'#c1f9ff54',31*k);
  line(c,[s,h],grad(c,...s,...h,'#82aff900','#6beefbc4','#fffdeb'),9*k);
  spark(c,...h,9*k,ice);
}
function sphere(c:C,x:number,y:number,r:number,f:number){
  glow(c,x,y,r*1.6,r*1.37,'#9db3ff',.36);
  ellipse(c,x,y,r,r,grad(c,x-r,y+r,x+r,y-r,'#38597d','#93bed0','#d9fdff','#f7fff9'),'#dcf6ff',2);
  const q=rng(778);
  for(let j=0;j<31;j++){
    const a=q(0,TAU),k=q(.13,.90)*r;
    ellipse(c,x+cos(a)*k,y+sin(a)*k,q(1,4),q(1.6,4.6),j%3?'#62a5c150':'#effbfaad');
  }
  const h=sin(f*.16)*r*.10;
  shape(c,'M'+(x-r*.82)+' '+(y-r*.39)+'Q'+x+' '+(y+70+h)+' '+(x+r*.84)+' '+(y+r*.21),undefined,'#eafdffd8',2.1);
}
function confetti(c:C,x:number,y:number,f:number){
  const t=(f-1677)/33;
  if(t<0||t>1)return;
  const r=rng(438);
  for(let i=0;i<51;i++){
    const u=x+out(t)*r(5,445),v=y+out(t)*r(-244,100)+t*t*101,a=r(0,TAU)+t*6;
    opacity(c,1-t,()=>{
      local(c,u,v,a);poly(c,[[-13,-3],[0,-6],[5,2],[-8,6]],['#ffd15e','#ff718f','#85e8ff','#ffd6a3'][i%4],'#fdf7d7',.7);c.restore();
    });
  }
}
function lightWand(c:C,o:Rig,id:number,f:number,mirror=false){
  const [x,y]=handPoint(byNumber[id],o),k=o.k,col=mirror?ice:magenta;
  glow(c,x,y,78*k,72*k,col,.27);
  if(mirror){
    local(c,x+13*k,y-10*k,-.38,k);
    poly(c,[[-5,-31],[24,-10],[24,11],[-7,31],[-19,4]],grad(c,-21,-29,24,27,'#a5f0f8','#2a5b9d','#6eccf0','#afdff4'),col,2.5);
    poly(c,[[-6,-24],[18,-8],[18,8],[-6,22],[-12,3]],undefined,'#eafaff',1.4);
    spark(c,16,-12,8,col);c.restore();
  }else{
    const a:P=[x+48*k,y-34*k];
    line(c,[[x-11*k,y+13*k],a],'#5d3b70',9*k);line(c,[[x-10*k,y+12*k],a],'#ffd8a4',3.3*k);
    local(c,...a,PI/5,k);
    shape(c,'M0-16L15 0 0 16 -15 0Z','#702f94','#ffd5f8',1.8);
    shape(c,'M0-11L10 0 0 11 -10 0Z','#ffccfd');c.restore();
    spark(c,...a,8+3*sin(f*.18)**2,magenta);
  }
}
function lantern(c:C,o:Rig,f:number){
  const [x,y]=handPoint(byNumber[26],o),k=o.k;
  local(c,x,y+13*k,sin(f*.14)*.27,k);
  shape(c,'M-7-5Q-5-16 5-16Q14-15 11-4',undefined,'#fff1af',2.25);
  shape(c,'M-12-5L17-5 22 3 17 24 -12 25 -16 2Z',grad(c,-12,-4,17,22,'#a05256','#fff1ac','#df8c44'),'#ffe4a8',1.63);
  shape(c,'M-10 9L-2 9 -2 21 -11 20Z M4 9L12 9 14 20 4 20Z','#fff0a4','#a86642',1);
  glow(c,3,13,24,25,'#ffba59',.64);c.restore();
}
function locks(c:C,t:number){
  lockCorners.forEach(([z,u],i)=>{
    const start=[409,439,473,495][i],v=smooth(t,start,start+28),p=mark(z,u),col=[magenta,ice,'#84ffc8',gold][i];
    if(v<=0)return;
    opacity(c,v,()=>{
      glow(c,...p,123,66,col,.43);
      sigil(c,...p,.37+(1-z)*.19,t*(1+i*.08),col);
      if(i===2)for(let j=0;j<5;j++)frostSpike(c,[p[0]-37+j*19,p[1]],[p[0]-30+j*17,p[1]-107*v-15*sin(j)],col,8);
      else star(c,p[0],p[1]-31*v,12*v,col,-PI/2,'#f6ffc4');
      pulseRing(c,...p,(t-start)/40,143,col,.3);
    });
  });
  if(t>489){
    const v=smooth(t,489,530),pts=lockCorners.map(([z,u])=>mark(z,u));
    const path=[pts[0],pts[1],pts[3],pts[2],pts[0]];
    opacity(c,v,()=>{
      line(c,path,'#1e9ec266',23);
      line(c,path,'#b0faff',4.5);
      line(c,path.map(([x,y])=>[x,y-12]),'#ffe1a8b8',2);
      pts.forEach(p=>spark(c,...p,11*v,gold));
    });
  }
}
function formation(c:C,f:number,phase:number,skip?:number){
  // Diagonal spacing preserves each runner's face after the outer deck falls.
  const lanes=[[2,.874,.556],[5,.763,.475],[22,.805,.271],[26,.654,.292],[4,.693,.105],[14,.531,.213],[6,.479,.149],[37,.419,.096],[33,.332,.105]] as const;
  lanes.forEach(([id,z,u],i)=>{
    if(id===skip)return;
    const run=phase===2?smooth(f,1889+i*2,1950):0;
    const step=phase===2?run*(.986-z)*.46:phase===1?.045+(f-CUE.bridgeBreak)*.00065:ramp(f,ACT.t2,ACT.t2+65)*.045;
    const v=z+step,cross=u;
    const end=(phase!==0)&&(id===33||id===37);
    at(c,id,v,cross,f+i*5,phase===1?{pose:end?'guard':'ready',dir:1,back:!end,yaw:end?.43:.76}:{
      pose:'run',dir:1,back:id!==33&&i%4!==1,yaw:id===33?.39:.76,power:phase===2?.2:0,light:phase===2?'#fff0bb':'#caecf4',
    });
  });
}
function shieldLink(c:C,hand:P,x:number,y:number,boost:number){
  for(const sign of [-1,1]){
    const arc=new Path2D();
    arc.moveTo(...hand);
    arc.quadraticCurveTo(hand[0]+203,hand[1]+sign*234,x-90,y+sign*(139+boost*27));
    shape(c,arc,undefined,'#92eaff2b',12);
    shape(c,arc,undefined,sign>0?'#a5ecffb0':'#fff2b3b8',2.4);
  }
  glow(c,...hand,96,62,ice,.38);
}

export function drawTeam2(c:C,f:number){
  const t=f-ACT.t2,q=shot(t,shots);
  const stage:Stage={place:'bridge',f,storm:.80,heat:.49*smooth(t,245,306),
    cam:angle(t,q.start,q.end,(['wide','push','wide','low','push','whip','low','wide','low','wide','whip'] as const)[q.i],
      [43,-72,-28,8,-52,78,-12,-5,45,0,30][q.i],shakeAt(f,[CUE.bridgeBreak,CUE.shieldCrack,CUE.shieldBoost,CUE.bridgeReturn],26,20))};
  beginStage(c,stage);
  const aim:P=[1030,537];
  if(q.i!==1&&q.i!==4)frostKing(c,{x:1537,y:303,k:q.i>=8?.49:.61,f,phase:1,
    attack:Math.max(.18,pulse(t,25,129,191),pulse(t,279,321,393))*(1-smooth(t,533,573)),dir:-1,damage:smooth(t,550,579)*.52});
  causeway(c,f);
  locks(c,t);
  if(q.i===0){
    iceMinion(c,...mark(.53,.79),.72,f,.12+.19*sin(t*.08)**2,0,1);
    iceMinion(c,...mark(.68,.92),.61,f,.14+.14*sin(t*.09)**2,0,-1);
  }

  if(q.i===0){
    formation(c,f,0,33);
    const first=at(c,33,mix(.332,.377,smooth(t,0,65)),.105,f,{pose:'run',yaw:.38,k:1.62,light:pale});
    const hand=handPoint(byNumber[33],first);
    glow(c,...hand,136,97,ice,smooth(t,39,63)*.30);
    const aim2:P=[960,737];
    iceVolley(c,f,aim2,.64);
    for(let j=0;j<3;j++)bolt(c,beamFrom,[1030+j*35,660+j*71],clip((t-34-j*8)/47),j);
    radialRush(c,1325,543,f,.27,ice,127);
  } else if(q.i===1){
    glow(c,660,513,443,262,'#4ac8fc',.19,-.37);
    glow(c,1547,391,319,82,'#60b6ff',.45,-.5);
    for(let j=0;j<6;j++){
      const x=1070+j*112-24*q.p,y=422+j*34,op=pulse(t,72+j*5,93+j*3,123+j);
      if(op>.01)opacity(c,op,()=>frostSpike(c,[x+411,y-312],[x,y],j%2?ice:'#cbb8fa',10+j%3*6));
    }
    const panel=smooth(t,68,76)*(1-smooth(t,117,126));
    opacity(c,panel,()=>animeCutIn(c,byNumber[33],{x:704,y:490,width:682,height:577,f,k:1.97,
      pose:'channel',emotion:'focus',light:'#baf5ff',accent:ice,caption:'TUẤN TÚ  /  BĂNG VỠ'}));
    radialRush(c,1170,601,f,.2,ice,92);
  } else if(q.i===2){
    formation(c,f,t<140?0:1);
    iceVolley(c,f,[1120,737],.93);
    const pos=mark(.557,.77);
    if(t>=140){
      pulseRing(c,...pos,(t-140)/35,388,ice,.38);
      crack(c,...pos,312,(1-smooth(t,161,205)),ice,621);
      glow(c,...pos,179,126,'#91e8ff',.80*(1-smooth(t,142,169)));
    }
    for(let j=0;j<6;j++){
      const progress=ramp(t,129+j*2,142+j*3);
      if(progress>0&&progress<1)bolt(c,[1540+j*23,253+j*32],mark(.63-j*.035,.84),progress,j);
    }
    radialRush(c,...pos,f,.33,ice,372);
  } else if(q.i===3){
    const retreat=out(ramp(f,CUE.shieldCrack,CUE.shieldCrack+38));
    const eye=at(c,33,.50-retreat*.055,.17,f,{k:2.09,pose:'guard',
      to:'recoil',blend:retreat*.24,glint:.52,yaw:.46,lean:-retreat*.05,light:'#96f6ff'});
    const hp=handPoint(byNumber[33],eye),sx=1370-retreat*83+sin(f*1.09)*retreat*5,sy=504+retreat*24;
    shieldLink(c,hp,sx,sy,0);
    hexShield(c,sx,sy,1.36-retreat*.08,f,retreat*.9+.1*smooth(t,177,180));
    iceVolley(c,f,[sx+158,sy],.56);
    const a=at(c,37,.554,.40,f,{pose:'ready',to:'guard',blend:retreat,k:2.05,emotion:'shock',light:'#ffe8a0'});
    for(let i=0;i<3;i++){
      const p=ramp(t,171+i*9,181+i*14);
      if(p>0&&p<1)bolt(c,[1370+i*67,327+i*45],[sx+35+i*6,sy-50+i*32],p,i);
      const start=182+i*14;
      burst(c,sx+34+i*8,sy-45+i*32,(t-start)/22,ice,11+i*5,123+i*17,234+i);
    }
    const [ax,ay]=mark(.38,.24);
    radialRush(c,ax+355,ay-222,f,.27,ice,917);
    glow(c,a.x+15,a.y-162,49,49,'#ffc781',.16);
  } else if(q.i===4){
    const about=smooth(t,249,280),strike=smooth(t,267,277),lift=sin(about*PI);
    const a=at(c,33,.484,.165,f,{k:2.09,pose:'guard',yaw:.44,glint:.48,light:'#9cf6ff',power:.33*strike});
    shieldLink(c,handPoint(byNumber[33],a),1258,515,strike);
    const z=.505+.04*about,u=.391+.014*about;
    const b=at(c,37,z,u,f,{y:mark(z,u)[1]-lift*130,
      k:2.06,pose:'ready',to:'channel',blend:.15+strike*.76+lift*.09,
      power:.28+strike*.31,shadow:lift<.07,emotion:'focus',dir:1,yaw:.47,light:'#fff4b7'});
    const h=handPoint(byNumber[37],b),sx=1258,sy=515;
    if(strike>.08)opacity(c,strike*.65,()=>hexShield(c,sx+19*strike,sy+9*strike,1.31+.13*strike,f+8,0,strike));
    hexShield(c,sx,sy,1.31+.13*strike,f,1-strike,strike);
    const sx1=lerpP(h,[sx-40,sy-8],smooth(t,267,277));
    if(strike>.04)opacity(c,strike*.72,()=>{
      line(c,[h,sx1],grad(c,...h,...sx1,'#ffdb7545','#fff2a9','#ffd779ba'),7+strike*3);
      line(c,[h,sx1],'#fff5cb91',1.4);
    });
    glow(c,...sx1,115,116,'#ffac43',.43+strike*.22);
    star(c,...sx1,23+strike*13,'#fff2ad',f*.12,'#ffb867');
    spark(c,sx1[0]-11,sx1[1]-9,8+strike*16,gold);
    glow(c,...handPoint(byNumber[33],a),86,76,'#9ff1ff',.35);
    burst(c,sx-47,sy,(f-CUE.shieldBoost)/32,gold,38,344,244);
    pulseRing(c,sx,sy,(f-CUE.shieldBoost)/29,300,gold,.75,-.2);
    radialRush(c,sx,sy,f,.38*about,gold,412);
  } else if(q.i===5){
    const jump=smooth(t,302,331),throw1=smooth(t,316,342);
    const z=.486+.087*jump;
    at(c,6,.735,.52,f,{pose:'run',k:1.03,back:true,light:'#a7f2ff'});
    const a=at(c,4,z,.157,f,{y:mark(z,.157)[1]-sin(jump*PI)*156,k:2.03,
      pose:'air',to:'strike',blend:throw1,shadow:jump>.95,emotion:t>314&&t<345?'joy':'focus',power:throw1*.28,light:'#ffeab3'});
    const b=at(c,14,z,.421,f,{y:mark(z,.421)[1]-sin(jump*PI)*104,k:1.91,
      pose:'air',to:'strike',blend:smooth(t,316,337),shadow:jump>.96,emotion:t>316&&t<347?'joy':'focus',light:'#ffc799'});
    const h=handPoint(byNumber[4],a),h2=handPoint(byNumber[14],b);
    const target:P=[1494,328],p=smooth(t,323,345),center=lerpP(h,target,p);
    if(t<346)opacity(c,1-smooth(t,340,346),()=>sphere(c,center[0],center[1]-sin(p*PI)*209-33,57-30*p,f));
    const [x,y]=h2;
    local(c,x,y,-.68,b.k);
    poly(c,[[-15,5],[13,-8],[27,-5],[16,16],[-10,12]],grad(c,-11,0,26,8,'#a53263','#ffab70','#ffe2a6'),'#fff2b7',1.6);
    line(c,[[-5,1],[4,12],[15,-4],[22,4]],'#ffeaa6',1.75);c.restore();
    confetti(c,x+22,y-35,f);
    burst(c,1524,400,(t-337)/29,'#fdd7b7',26,222,892);
  } else if(q.i===6){
    const a=smooth(t,349,380),b=pulse(t,350,365,385),z=.48+.074*a,u=.154+.212*a,[x,y]=mark(z,u);
    at(c,4,.792,.246,f,{pose:'run',k:.92,back:true,alpha:.82});
    at(c,14,.765,.515,f,{pose:'run',k:1.04,back:true,alpha:.88});
    at(c,6,z,u,f,{k:2.20,pose:'run',to:'rise',blend:b*.90,lean:b*.34,dir:1,yaw:.74,light:'#bdf5ff'});
    for(let i=0;i<6;i++)slash(c,[x-466+i*49,y-100+i*13],[x+11,y-131+i*4],.30+i*.06,ice,16,.028);
    const from:P=[1517,414],to:P=[x-209,y-225],t2=smooth(t,350,382);
    if(t2>0&&t2<1)frostSpike(c,lerpP(from,to,clip(t2-.46)),lerpP(from,to,t2),ice,21);
    radialRush(c,x+203,y-88,f,.42,ice,733);
  } else if(q.i===7){
    const d1=sin(ramp(t,394,414)*PI),d2=sin(ramp(t,414,438)*PI);
    const z1=mix(.46,.56,smooth(t,390,425)),z2=mix(.48,.62,smooth(t,413,448));
    const a=at(c,2,z1,.121,f,{pose:'reach',to:'air',blend:d1,
      y:mark(z1,.121)[1]-132*d1,k:1.83,light:'#ffe1bb',shadow:d1<.08});
    const b=at(c,5,z2,.506,f,{pose:'ready',to:'air',blend:d2,
      y:mark(z2,.506)[1]-133*d2,k:1.71,dir:1,light:'#a8fbff',shadow:d2<.08});
    lightWand(c,a,2,f);lightWand(c,b,5,f,true);
    const [x,y]=handPoint(byNumber[2],a),[u,v]=handPoint(byNumber[5],b);
    bolt(c,[x+40,y-30],mark(...lockCorners[0]),ramp(t,402,425));
    bolt(c,[u+22,v-18],mark(...lockCorners[1]),ramp(t,429,449),1);
    if(t>425)lightning(c,u,v,u+340,v-132,Math.floor(t/3),ice,.49);
  } else if(q.i===8){
    const z1=mix(.46,.57,smooth(t,466,496)),z2=mix(.58,.74,smooth(t,474,513));
    const a=at(c,22,z1,.17,f,{pose:'run',to:'guard',blend:smooth(t,478,493),k:1.92,light:'#adffe0',power:.21});
    const b=at(c,26,z2,.44,f,{pose:'run',to:'reach',blend:smooth(t,493,512),k:1.78,dir:1,light:'#ffecba'});
    lantern(c,b,f);
    const [ax,ay]=handPoint(byNumber[22],a),[bx,by]=handPoint(byNumber[26],b);
    const p1=mark(...lockCorners[2]),p2=mark(...lockCorners[3]);
    if(t>474)lightning(c,ax,ay,...p1,132+Math.floor(t/3),'#9afccb',pulse(t,474,487,521)*.65);
    if(t>483)lightning(c,bx,by,...p2,143+Math.floor(t/3),'#ffd772',pulse(t,483,503,527)*.58);
    glow(c,bx,by,121,83,'#ffc979',.37);
    pulseRing(c,...p1,(t-482)/29,230,'#85ffca',.37);
  } else {
    formation(c,f,2,q.i===10?33:undefined);
    if(q.i===9){
      const reveal=smooth(t,519,527)*(1-smooth(t,556,565));
      opacity(c,reveal,()=>animeCutIn(c,byNumber[33],{x:343,y:327,width:467,height:447,f,k:1.51,
        pose:'guard',emotion:'focus',light:'#fff2b3',accent:ice,caption:'TUẤN TÚ  /  PHẢN KÍCH'}));
    }
    const ret=ramp(f,CUE.bridgeReturn-13,CUE.bridgeReturn+3),start:P=[980,720],end:P=[1519,575];
    if(ret>0){
      const stop=lerpP(start,end,ret);
      for(let i=0;i<5;i++){
        const [z,u]=lockCorners[i%4];
        bolt(c,mark(z,u),[stop[0]+i*18,stop[1]-i*51],clip(ret+i*.023),i);
      }
      const ag=(f-CUE.bridgeReturn)/41;
      burst(c,...end,ag,gold,42,422,481);
      pulseRing(c,...start,(f-CUE.bridgeReturn+6)/52,584,ice,.31);
      glow(c,...start,331,154,ice,(1-clip(ag))*.49,-.19);
    }
    radialRush(c,1386,511,f,.25+.35*smooth(t,565,583),ice,321);
    if(q.i===10){
      const retreat=smooth(t,565,599);
      at(c,33,mix(.377,.595,retreat),.105,f,{pose:'run',yaw:.40,glint:.44,k:mix(1.62,1.15,retreat),light:'#e8fcfd'});
    }
  }
  finishStage(c,stage);
  location(c,f,ACT.t2,'TỔ 2  /  HUYỀN GIÁP HỘ THUẪN','Cầu Băng Treo',teams[1].accentColor,75);
  if(q.i===5||q.i===10)whip(c,t,q.start,1);
}

