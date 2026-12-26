import {PHOTO_ROWS,byNumber,roster,teacher} from '../cast';
import {angle,whip} from '../direction';
import {burst,dofBokeh,fireworks,pulseRing} from '../fx';
import {C,H,P,PI,TAU,W,arc,clip,cos,ellipse,glow,grad,label,line,local,mix,mod,opacity,out,poly,
  radial,ramp,rect,rng,shape,shard,sin,smooth,spark,star,surface} from '../paint';
import {photoCamera,snowman} from '../props';
import {actor,castShadow,handPoint,looseScarf,type Pose,type Rig} from '../rig';
import {beginStage,clockFace,finishStage,type Stage} from '../stage';
import {CUE,photoCount,scarfOwner} from '../timing';

const ink='#172537', ice='#b6ebfc', gold='#fff0bb', amber='#ffd277';
const finale=CUE.midnight, snap=CUE.photo;
const reveal=4414, descend=4477, landing=4530, handoff=4594, rush=4645;
const teacherVisible=(f:number)=>scarfOwner(f)==='teacher';

const fireworkCues=[
  [4358,559,313,'#ffd178',74,278],
  [4394,1555,276,'#fb839b',87,303],
  [4430,1261,180,'#58e5cf',87,300],
  [4465,1710,377,'#f694a4',76,264],
] as const;
function aurora(c:C,f:number,amount=1){
  opacity(c,amount,()=>{
    for(let j=0;j<3;j++){
      const col=['#36d5d2','#8cf2cb','#f6ae86'][j],phase=f*.009+j*1.2;
      for(let i=0;i<123;i++){
        const x=-125+i*18,y=251+sin(i*.047+phase)*66+j*45, dx=cos(i*.037+phase)*52-51;
        const dy=67+sin(i*.19+j*1.8)**2*74;
        line(c,[[x,y],[x+dx,y-dy]],grad(c,x,y,x+dx,y-dy,col+'00',col+(j===0?'16':'11'),col+'00'),16);
      }
    }
  });
}
function festiveSky(c:C,f:number,scale=1){
  aurora(c,f,scale*.82);
  for(const [at,x,y,col,dur,size] of fireworkCues){
    const t=f-at;
    if(t<0&&t>-19){
      const p=ramp(t,-19,0),q=1-p,y1=y+q*q*415+q*56,x1=x+q*46,len=26+q*94;
      const tail=grad(c,x1,y1,x1+7,y1+len,'#fff8de',col,col+'00');
      shape(c,'M'+x1+' '+y1+'Q'+(x1+12)+' '+(y1+21)+' '+(x1+16)+' '+(y1+len),undefined,tail,2.8);
      spark(c,x1,y1,5.2,col);
    }
    opacity(c,scale,()=>fireworks(c,x,y,t/dur,col,at,84,size));
  }
}
function snowSteps(c:C,x:number,y:number,k:number,t:number,seed=942){
  if(t<.015)return;
  const r=rng(seed);const count=Math.ceil(12*t);
  for(let i=0;i<count;i++){
    const dx=r(-90,90)*k,dx2=sin(i*.7)*35*k,dy=r(-25,14)*k;
    const w=(i>5?1.2:r(3,13))*k,h=w*.44;
    opacity(c,t*(.29+i/count*.36),()=>ellipse(c,x+dx+dx2,y+dy,w,h,i%2?'#fff8df':'#b9e9f3',undefined,0,r(-.24,.3)));
  }
}
function roundOrnaments(c:C,x:number,y:number,k:number,f:number,row:number){
  local(c,x,y,0,k);
  for(let j=0;j<8;j++){
    const a=j/7,wobble=sin(a*PI)*21,xx=-105+a*210,yy=wobble+j%2*4;
    const col=(j+row)%3===1?'#f7ac77':(j+row)%3===2?'#58e3d4':'#ffd383';
    glow(c,xx,yy,19,19,col,.23+.17*sin(f*.046+j)**2);
    ellipse(c,xx,yy,2.8,4,col,'#fff1ca',.65);
  }
  c.restore();
}
function paperStar(c:C,x:number,y:number,k:number,f:number,col=amber,angleRadians=0){
  const a=angleRadians+sin(f*.026+x*.005)*.11;
  glow(c,x,y,k*1.78,k*1.6,col,.31);
  star(c,x,y,k,grad(c,x-k,y-k,x+k,y+k,'#fff2b8',col,'#bf634c'),a-PI/2,'#ffe9c6');
  const p:P[]=Array.from({length:5},(_,i)=>[x+cos(a-PI/2+i*TAU/5)*k*.6,y+sin(a-PI/2+i*TAU/5)*k*.6]);
  p.forEach(v=>line(c,[[x,y],v],'#fff7d785',.65));
}
function streetLight(c:C,x:number,y:number,k:number,f:number,side=1){
  local(c,x,y,0,side*k,k);
  ellipse(c,0,-1,32,6,'#253c5e');
  shape(c,'M-11-15H8L11 0H-14ZM-5-204H5L4-13H-6Z',
    grad(c,-11,0,11,0,'#201c37','#5b5a6b','#1b344d'),'#a4c5cd',1.1);
  shape(c,'M0-194Q48-207 51-234H40Q29-217 0-222Z',
    grad(c,0,-222,47,-251,'#131c38','#777584','#20314b'),'#b6ced0',1.2);
  poly(c,[[30,-241],[39,-252],[61,-250],[72,-239],[64,-210],[40,-209]],grad(c,34,-240,70,-206,'#fff1b2','#ecad62','#ac5f54'),'#edce9b',1.4);
  line(c,[[47,-247],[47,-210],[60,-210],[61,-245]],'#71616c',1.2);
  poly(c,[[29,-240],[50,-261],[73,-239]],grad(c,30,-241,66,-253,'#244462','#525b75','#17293b'),'#b4bbc8',1.2);
  glow(c,51,-226,57,77,'#f6b866',.43);
  spark(c,53,-226,7.3+1.5*sin(f*.05+x*.064),'#ffd181');
  c.restore();
}
function plazaLight(c:C,f:number,photo=false){
  glow(c,966,793,930,215,'#f0ae68',photo?.24:.18);
  glow(c,268,830,435,153,'#eccd9d',.20);
  glow(c,1720,763,525,174,'#36b2da',.17);
  streetLight(c,122,837,1.18,f,1);
  streetLight(c,1800,823,1.11,f,-1);
  roundOrnaments(c,286,586,1.0,f,1);
  roundOrnaments(c,1573,585,1.02,f,2);
  for(const [x,y,k,a] of [[266,470,12,.17],[1657,457,14,-.13],[1605,367,9,-.29],[377,368,7,.51]] as const){
    line(c,[[x,y-51],[x,y-k]],'#fee7ca78',1.0);
    paperStar(c,x,y,k,f,amber,a);
  }
}
function midnightTower(c:C,f:number){
  const cam=angle(f,finale,reveal,'push',0);
  const o:Stage={place:'reunion',f,cam,heat:.72,storm:.35,suppressClockTower:true};
  beginStage(c,o);
  festiveSky(c,f,1.18);
  c.save();c.transform(1,.015,-.075,1,66,0);
  const x=955,y=524;
  const wall=grad(c,502,207,1356,901,'#21405a','#172d49','#3c4b61','#172c49','#223048');
  const roof=grad(c,526,72,1317,116,'#6986ac','#263b5f','#131c39','#4b6986');
  const r=rng(729);
  poly(c,[[532,254],[1354,248],[1354,1126],[532,1145]],wall,'#8faec0',2.4);
  poly(c,[[1354,249],[1462,325],[1469,1095],[1354,1126]],grad(c,1354,267,1460,366,'#4a5b70','#293d5b','#142846'),'#a1b7cb',2);
  poly(c,[[470,252],[934,-114],[1370,244],[1350,266],[509,276]],roof,'#b6d2db',3.6);
  poly(c,[[934,-114],[1177,237],[688,254]],grad(c,692,99,1194,219,'#4c6c8b','#26394e','#344e6e'),'#9abbcb78',2.0);
  poly(c,[[942,-111],[1369,245],[1176,235]],'#0e2842','#6d96b0',1.3);
  for(let j=0;j<13;j++){
    const yy=284+j*66, off= j%2*31;
    line(c,[[535,yy],[1352,yy-9],[1464,yy+38]],j%3?'#9cabbd41':'#b3cee8a5',j%3?2.25:3.5);
    for(let i=0;i<9;i++){
      const xx=561+i*93+off, yy1=yy+r(-1,8);
      if(xx<1348)line(c,[[xx,yy1],[xx+r(-2,2),yy1+59]],'#0e294762',2);
    }
  }
  for(const xx of [618,1291]){
    shape(c,'M'+(xx-23)+' 1102V726Q'+xx+' 663 '+(xx+30)+' 725V1098Z',grad(c,xx-30,714,xx+31,1072,'#7083af','#344d73','#182f52'),'#b0c8d3',2.4);
    line(c,[[xx,714],[xx,1100]],'#abbcca',2.25);
  }
  for(const [a,b] of [[521,280],[1313,263],[1420,313]]){
    for(let i=0;i<6;i++){
      const u=a+i*7,h=r(18,44)*(1-smooth(f,4358,4412));
      if(h>1)poly(c,[[u-6,b],[u+8,b-2],[u+3,b+h]],grad(c,u,b,u,b+h,'#d8f6ff','#7eb2d8','#d0edfa6b'),'#e7faff7d',.8);
    }
  }
  glow(c,x,y,269,259,amber,.46);
  ellipse(c,x+2,y+12,216,214,'#142136','#80a4ba',8);
  ellipse(c,x,y,204,203,grad(c,x-180,y-155,x+174,y+185,'#f4dbac','#6d708e','#c9a484','#463449'),amber,2.9);
  for(let i=0;i<24;i++){
    const a=i*TAU/24,co=cos(a),si=sin(a);
    ellipse(c,x+188*co,y+187*si,3.9,3.9,i%2?'#f3bd88':'#f4eac0','#775969',.6);
  }
  clockFace(c,x,y,175,0,'#ffdf9d',true);
  spark(c,x,y-151,22*(1-smooth(f,4372,4414))+6,'#ffd782');
  const melt=out(ramp(f,4351,4410));
  opacity(c,1-melt,()=>{
    const icicles:readonly P[]=[[x-168,y-79],[x-130,y-148],[x-64,y-185],[x+19,y-190],[x+85,y-173],[x+128,y-137],[x+172,y-86]];
    for(const [u,v] of icicles)poly(c,[[u-18,v],[u+12,v-9],[u+7,v+28],[u-2,v+56],[u-10,v+18]],grad(c,u,v,u+4,v+49,'#ecfaffd9','#88d1f594','#64abd643'),'#d4f7ffd9',1.65);
    shape(c,'M797 445L830 460 825 495 846 522 856 567 885 580 890 622 919 652M830 460L859 434 859 410M856 567L831 587 829 614M1130 467L1108 481 1117 505 1084 525 1063 521 1034 542M1117 505L1155 515 1171 499',undefined,'#d6f8ffae',2.5);
  });
  for(let i=0;i<35;i++){
    const a=r(0,TAU),d=r(147,211)+r(0,303)*melt,yy=y+sin(a)*d+melt*melt*r(29,129),xx=x+cos(a)*d;
    const k=(1-melt)*r(3,15);
    if(i%3===0)shard(c,xx,yy,k,a+melt*3,'#9ae2fc',.48);
    else if(melt>.04)opacity(c,(1-melt)*.86,()=>spark(c,xx,yy,k*.37,'#ffd987'));
  }
  pulseRing(c,x,y,(f-finale)/55,361,'#ffcb8b',.92);
  c.restore();
  finishStage(c,o);
}
function releaseLight(c:C,x:number,y:number,k:number,f:number,v:number){
  if(v<=0)return;
  opacity(c,v,()=>{
    glow(c,x,y,114*k,151*k,'#fbd08d',.47);
    for(let i=0;i<3;i++){
      const r=115+12*i,a=f*.068+i*TAU/3;
      arc(c,x,y-8,r*k,31*k,a,a+PI*.85,i%2?'#9cf4e491':'#fce3a6c4',1.7*k,i%2?.41:-.35);
      const u=x+cos(a)*r*k,v=y+sin(a)*43*k;
      spark(c,u,v,(4.3+sin(f*.11+i)*1.4)*k,i%2?'#65efd8':'#ffc762');
    }
  });
}
function thawWide(c:C,f:number){
  const aerial=f>=descend;
  const t=aerial?ramp(f,descend,landing):ramp(f,reveal,descend);
  const o:Stage={place:'reunion',f,cam:aerial?{x:-24*t,y:-66+47*t,z:1.03+.057*t,roll:-.022+ .017*t}:{x:19-44*t,y:14-23*t,z:1.036+.036*t,roll:.012-.02*t},heat:.88,storm:.44};
  beginStage(c,o);
  festiveSky(c,f,.96);
  plazaLight(c,f);
  if(!aerial){
    const k=ramp(f,reveal,descend);
    for(const [id,x,y,s,d] of [[18,270,962,1.68,1],[15,613,898,1.26,1],[31,1289,931,1.62,-1],[33,1655,973,1.93,-1]] as const){
      actor(c,byNumber[id],{x,y,k:s,f,pose:'ready',to:'wave',blend:smooth(k,.22,.87),dir:d,yaw:.27,emotion:'joy',lean:-.035,light:'#c2f0f3'});
    }
    for(let i=0;i<6;i++){
      const r=rng(911+i*47);
      burst(c,r(405,1530),r(671,943),(f-reveal+i*4)/68,'#eab470',12,138,841+i);
    }
  }else{
    const x=1021,y=432+out(t)*232,k=.88+.47*t;
    releaseLight(c,x+2,y-158,k,f,.82);
    actor(c,teacher,{x,y,k,f,scarf:false,pose:'air',to:'reach',blend:smooth(t,.2,.98),emotion:'soft',yaw:.31,dir:1,light:gold,shadow:false});
    for(let i=0;i<12;i++){
      const u=i/11,angle=f*.078+u*TAU*1.7,d=(14+u*69)*k;
      if(u>.22&&u<.74)continue;
      opacity(c,.93-u*.57,()=>spark(c,x+cos(angle)*d,y-100-u*218+sin(angle)*d*.31,(1-u)*4.6+1.6,i%3===0?'#88f6e9':'#ffd888',angle*.4));
    }
  }
  finishStage(c,o);
  whip(c,f,reveal,1);
}
function snowmanHand(x:number,y:number,k:number,reach:number,f:number):P{
  const a=-.25-reach*.48+sin(f*.09)*.2;
  return [x+k*(29+65*cos(a)+27*sin(a)),y+k*(-79+65*sin(a)-27*cos(a)-sin(f*.19)*3*reach)];
}
function snowmanWithScarf(c:C,x:number,y:number,k:number,f:number,reach:number,step=0){
  const dy=step===0?0:Math.max(0,sin(f*.74))*step;
  castShadow(c,x,y,k,.44);
  if(step>0)snowSteps(c,x-step*1.8,y,k,.58,111+Math.floor(f/3));
  snowman(c,x,y-dy,k,f,1,reach);
  if(!teacherVisible(f)){
    const [hx,hy]=snowmanHand(x,y-dy,k,reach,f);
    looseScarf(c,hx-10*k,hy+5*k,k*.64,f,-.18+sin(f*.13)*.16);
  }
}
function landingShot(c:C,f:number){
  const t=ramp(f,landing,handoff),land=4552,fall=1-smooth(f,landing,land);
  const o:Stage={place:'reunion',f,heat:1,storm:.40,cam:{x:14-44*t,y:-15*t,z:1.02+.072*t,roll:-.022+t*.014}};
  beginStage(c,o);
  festiveSky(c,f,.58);plazaLight(c,f);
  const x=1073,y=850-186*fall,k=1.72;
  castShadow(c,x,850,k,.73-fall*.53,1.03);
  releaseLight(c,x,y-165,k*.65,f,(1-smooth(f,4555,4592))*.96);
  pulseRing(c,x,849,(f-land)/34,223,'#ffe4a5',.32);
  burst(c,x,839,(f-land)/32,'#ffe7b8',26,187,271);
  actor(c,teacher,{x,y,k,f,pose:fall>0?'air':'joy',to:'joy',blend:fall>0?1-fall:smooth(f,land,4590),dir:-1,yaw:.52,emotion:'soft',lean:-.04,scarf:false,light:gold,shadow:false});
  for(const [i,id] of [24,31,15,18,33,19,22].entries()){
    const xx=i<3?297+i*119:1307+(i-3)*133,yy=i<3?706+i*22:711+(i%3)*19,sc=.79+i%3*.08;
    const run=out(ramp(f,4537+i*2,4595));
    actor(c,byNumber[id],{x:xx+(i<3?-129:134)*(1-run),y:yy+19*run,k:sc,f,pose:'run',to:'joy',blend:smooth(run,.91,1),yaw:.68,dir:i<3?1:-1,emotion:'joy',light:'#ffeab4'});
  }
  const run=smooth(f,4549,4594),sx=345+419*run,sy=862+32*run;
  snowmanWithScarf(c,sx,sy,1.16+.22*run,f,.66,17*sin(PI*run));
  finishStage(c,o);
}
function exchangeShot(c:C,f:number){
  const t=ramp(f,handoff,rush),transfer=CUE.scarfReturn,offer=smooth(f,4599,4620);
  const o:Stage={place:'reunion',f,heat:1,storm:.22,cam:{x:8-22*t,y:-15-19*t,z:1.01+.043*t,roll:.015-.011*t}};
  beginStage(c,o);
  plazaLight(c,f);
  const x=1189,y=985,k=2.45, sx=737+37*offer, sy=933, sk=2.35;
  glow(c,994,551,472,338,'#f1b063',.24);
  const teacherRig:Rig={x,y,k,f,pose:'ready',to:'reach',blend:offer*(1-smooth(f,transfer+4,rush)),dir:-1,yaw:.51,lean:.045,emotion:'soft',scarf:teacherVisible(f),light:gold};
  castShadow(c,sx,sy,sk,.70);
  snowman(c,sx,sy,sk,f,1,offer);
  if(!teacherVisible(f))actor(c,teacher,teacherRig);
  if(!teacherVisible(f)){
    const [hx,hy]=snowmanHand(sx,sy,sk,offer,f),[tx,ty]=handPoint(teacher,teacherRig);
    const pass=smooth(f,4619,transfer-5), tie=smooth(f,transfer-6,transfer-1);
    const px=mix(mix(hx-8,tx+19,pass),x-12,tie),py=mix(mix(hy+6,ty+6,pass),y-436,tie);
    looseScarf(c,px,py,mix(1.64,1.26,tie),f,mix(-.23,.17,pass)-.67*tie);
  }
  const bond=1-smooth(f,transfer,transfer+26);
  if(f>=transfer){
    glow(c,x-62,y-440,254,130,'#ffd288',bond*.59);
    burst(c,x-85,y-457,(f-transfer)/28,'#ffd27d',24,181,41);
    actor(c,teacher,teacherRig);
  }
  finishStage(c,o);
}
function classmatesRush(c:C,f:number){
  const t=ramp(f,rush,CUE.photoSetup),o:Stage={place:'reunion',f,heat:.94,storm:.34,
    cam:{x:-16+55*t,y:-25+20*t,z:1.06-.055*t,roll:-.018+.017*t}};
  beginStage(c,o);plazaLight(c,f);
  // Leave clear lanes on both sides of Mai as each rank closes in.
  const wings=roster.filter(p=>p.number!==24);
  for(let row=0;row<3;row++){
    const size=[.67,.82,.98][row],stride=[98,107,119][row];
    for(let j=0;j<12;j++){
      const p=wings[row*12+j],dir=j<6?1:-1,slot=j%6;
      const travel=smooth(f,rush+row*2+slot,rush+53+slot);
      const x=960-dir*(153+slot*stride+row*22+(1-travel)*(118-slot*14));
      const y=616+row*165+(slot%2)*9-47*(1-travel);
      if(travel<.88)snowSteps(c,x,y,size,(1-travel)*.6,p.number);
      actor(c,p,{x,y,k:size*(.83+.17*travel),f:f+j,dir,yaw:mix(.69,.26,travel),
        pose:'run',to:j%3===0?'wave':'joy',blend:smooth(travel,.27,.96),emotion:'joy',relaxed:travel>.43,light:j%2?gold:ice});
    }
  }
  actor(c,byNumber[24],{x:956,y:591,k:.65,f,pose:'wave',dir:-1,yaw:.23,emotion:'joy',light:gold});
  actor(c,teacher,{x:956,y:877,k:1.31,f,pose:'joy',to:'wave',blend:.45,dir:1,yaw:.18,emotion:'joy',scarf:true,light:gold});
  snowman(c,1062,944,.75,f,-1,.44);
  finishStage(c,o);
}

const orientation:Record<number,1|-1>={0:1,15:1,31:1,18:-1,16:-1,37:1,24:-1};
export const PHOTO_WINDOW={x:22,y:217,w:1876,h:754} as const;
export const PHOTO_BLOCKS=PHOTO_ROWS.flatMap((numbers,row)=>Array.from(numbers).map((number,column)=>{
  const tag={number,row,column,dir:orientation[number]??(column%3===0?-1:1) as 1|-1,
    yaw:number===0?.05:.035+(number%5)*.033};
  const offset=number===0?0:sin(number*17.8)*5;
  if(row===0)return {...tag,x:176+column*130.5+offset,y:652+(column%3)*2.1,k:1.10,pose:(column===0||column===12?'photoWave':'photo') as Pose};
  if(row===1)return {...tag,x:(column<=5?238+column*144.4:960+(column-5)*126)+offset,
    y:762+(column%3)*2.6,k:1.145,pose:'photo' as Pose};
  return {...tag,x:150+column*134.5+offset,y:901+(column%3)*4.6,k:1.218,pose:'photo' as Pose};
}));
export const photoBlocks=PHOTO_BLOCKS;
function riser(c:C){
  const a=99,b=1798,y=652;
  poly(c,[[a-17,y-10],[b+9,y-14],[b+55,y+16],[a-45,y+20]],grad(c,0,y-18,0,y+16,'#9dcdde','#436783','#769cb1'),'#c7e7e6',1.45);
  poly(c,[[a-45,y+20],[b+55,y+16],[b+55,y+43],[a-45,y+52]],grad(c,0,y+17,0,y+49,'#44647c','#193a54'),'#85b6c9',1.4);
  line(c,[[a-41,y+22],[b+52,y+18]],'#c9e8e78e',1.2);
  for(let i=0;i<17;i++)line(c,[[a+i*103,y+22],[a-3+i*103,y+48]],'#263f57a7',1.1);
}
function safePoseFrame(f:number,n:number){
  // Preserve the pose while choosing an eye-open sample at the exposure.
  return f>=snap-1&&sin(f*.136+n*.9)>.991?f+5:f;
}
function arrange(c:C,f:number,captured=false){
  const still=captured?snap-1:f;
  const t=smooth(still,CUE.photoSetup,4773),o:Stage={place:'reunion',f:still,heat:1,storm:.18,quiet:captured,
    cam:{x:0,y:0,z:1,roll:0}};
  beginStage(c,o);
  aurora(c,still,.53);
  plazaLight(c,still,true);
  const bursts:readonly [number,number,number,string,number][]=[
    [4774,356,285,'#ffd179',882],[4806,1562,317,'#73e8e4',914],
    [4837,1266,244,'#ff9fbb',946],[4850,505,356,'#dba4ff',978],
  ];
  for(const [at,x,y,col,seed] of bursts)
    fireworks(c,x,y,(still-at)/54,col,seed,58,244);
  dofBokeh(c,still,.42,1207);
  riser(c);
  for(const b of PHOTO_BLOCKS){
    if(b.column===0&&b.row>0){
      const edge=b.row===1?610:732;
      rect(c,55,edge,1808,69,grad(c,0,edge,0,edge+69,'#b4e7f1','#496981','#213654','#6d889d'));
      line(c,[[55,edge+4],[1863,edge+4]],'#ffe4ad',2.7);
      for(let j=0;j<22;j++)ellipse(c,76+j*83,edge+13,3,3,'#ffe2a2');
    }
    const p=b.number===0?teacher:byNumber[b.number],v=b.number;
    const a=captured?1:smooth(still,4704+b.column%4*5+b.row*4,4763+(b.column%3)*5);
    const startX=960+(b.x-960)*.976, y=b.y+17+(v%3)*2;
    const bx=mix(startX,b.x,a),by=mix(y,b.y,a),lean=(1-a)*.07*(b.dir===1?1:-1);
    const dir:1|-1=a<.67?(b.x<960?1:-1):b.dir;
    actor(c,p,{x:bx,y:by,k:b.k*(.91+a*.09),f:safePoseFrame(still,v),pose:b.pose,
      dir,yaw:mix(.65,b.yaw,smooth(a,.34,.95)),emotion:'joy',lean,scarf:true,relaxed:true,
      light:b.column%3===0?'#fff1bc':b.row===0?'#dcf5f1':'#ffe4ac',glint:b.number%4===0?.27:.14});
  }
  finishStage(c,{...o,bars:!captured});
  if(!captured)glow(c,1403,351,343,124,'#f7bf82',t*.06);
}
function deviceTimer(c:C,x:number,y:number,n:number|null,f:number){
  if(n===null)return;
  local(c,x,y,-.09);
  const phase=mod(f-CUE.photoTimerStart,30)/30;
  const col='#ffdf9c';
  glow(c,0,0,84,61,'#ffae63',.24);
  shape(c,'M-37-44L35-44 43-33 43 37 -40 37 -48 27 -48-34Z',
    grad(c,-47,-42,41,41,'#153449f5','#233955eb','#101f34f5'),'#dfc9ab',2.0);
  ellipse(c,-2,-3,32,32,undefined,'#ffe4a167',1.5);
  arc(c,-2,-3,32,32,-PI/2,-PI/2+TAU*(1-.92*phase),col,2.2);
  label(c,String(n),-2,17,50,{color:'#fff1c7',face:'Consolas, monospace',stroke:'#253a51',width:1.45});
  line(c,[[17,38],[22,55],[52,61]],'#ffe8b0b3',1.35);
  c.restore();
}
function setting(c:C,f:number){
  if(f<4742){arrange(c,f);}
  else if(f<4770){
    const o:Stage={place:'reunion',f,heat:1,storm:.17,cam:angle(f,4742,4770,'low',-11),dark:.05};
    beginStage(c,o);plazaLight(c,f);
    // Cut behind the camera as the snowman presses the self-timer.
    for(const b of PHOTO_BLOCKS){
      const p=b.number===0?teacher:byNumber[b.number];
      actor(c,p,{x:mix(960,b.x,.53),y:598+(b.y-652)*.59,k:b.k*.53,f,pose:b.pose,dir:b.dir,yaw:b.yaw,emotion:'joy',scarf:true,relaxed:true,light:gold});
    }
    glow(c,1231,762,319,209,'#ffcc99',.15);
    const p=smooth(f,4742,4768), y=1082-smallBounce(p)*15;
    snowman(c,941+p*38,y+19,2.11,f,1,.65+.35*p);
    photoCamera(c,1209,y,2.26,f,null);
    finishStage(c,o);return;
  }else arrange(c,f);
  const p=smooth(f,4709,4741),button=f>=4770?photoCount(f):null;
  const x=1798+p*9,y=1042-p*3;
  snowman(c,1890,1039,.64,f,-1,.31+.48*p);
  photoCamera(c,x,y,.70+.06*p,f,null);
  deviceTimer(c,1768,142,button,f);
}
const smallBounce=(p:number)=>sin(PI*p);
let exposed:HTMLCanvasElement|undefined;
function exposedFrame(){
  if(!exposed){
    const g=surface(W,H);
    g.lineJoin='round';g.lineCap='round';
    arrange(g,snap-1,true);
    exposed=g.canvas;
  }
  return exposed;
}
function eveningBackdrop(c:C,f:number){
  rect(c,0,0,W,H,grad(c,0,0,W,H,'#0c233d','#26334f','#4f485c','#563b4a','#21293f'));
  glow(c,231,201,431,485,'#8dcedd',.53,-.37);
  glow(c,1510,650,607,448,'#e78068',.38,-.32);
  glow(c,1664,206,549,434,'#ffad66',.32,.61);
  glow(c,398,953,501,283,'#d6af7f',.29);
  const r=rng(439),p=f-snap;
  for(let j=0;j<45;j++){
    const z=r(.22,1),x0=r(-70,W+75),y0=r(-50,H+81),d=r(13,82)*z;
    const x=x0+sin(p*.021+j*14)*14*z,y=mod(y0+p*.27*z,H+116)-55;
    const col=j%4===1?'#8de9e4':j%4===2?'#efa591':'#ffc178';
    if(j%2===0)glow(c,x,y,d*2.2,d*1.64,col,.18+(j%3)*.055);
    ellipse(c,x,y,d,d*(.78+j%3*.11),grad(c,x-d,y-d,x+d,y+d,col+'34',col+'0a'),col+'2e',1.3);
  }
  const branch=grad(c,0,0,330,450,'#0b293f','#2a4f5b','#15324762');
  opacity(c,.74,()=>{
    for(const dir of [-1,1]){
      local(c,dir===1?-42:1959,dir===1?931:134,dir===1?-1.1:1.76,dir,1);
      for(let k=0;k<27;k++){
        const x=k*12,d=95+sin(k*.12)*55,h=k*.65;
        shape(c,'M'+x+' '+(5+h)+'Q'+(x+d*.44)+' '+(-d*.84+h)+' '+(x+d)+' '+(-d+h),undefined,branch,3.0+(k%4)*.52);
        if(k%3===0)line(c,[[x+6,5+h],[x+d*.6,-d*.51+h],[x+d*.8,-d*.59+h]],'#bdced060',1.25);
      }
      c.restore();
    }
  });
  for(let i=0;i<102;i++){
    const z=r(.11,1),x=mod(r(0,W)+sin(p*.013+i)*36*z-p*.31*z,W+25),y=mod(r(-59,H+91)+p*(.49+z*1.46),H+88)-41;
    const rr=r(.53,3)*z;
    opacity(c,r(.1,.72),()=>ellipse(c,x,y,rr,rr*.81,i%3?'#f4fbf4':'#ffe9c8'));
  }
}
function emboss(c:C,x:number,y:number,k:number,col:string){
  local(c,x,y,0,k);
  for(let i=0;i<6;i++){
    c.save();c.rotate(i*TAU/6);
    line(c,[[0,0],[0,-18]],col,1.3);
    line(c,[[-4,-9],[0,-12],[4,-9]],col,.95);
    c.restore();
  }
  c.restore();
}
function polaroid(c:C,f:number){
  const p=smooth(f,snap+1,snap+43), q=f-snap;
  eveningBackdrop(c,f);
  const photo=exposedFrame();
  const w=mix(W,1516,p),h=mix(H,609.32,p),border=33*p,top=35*p,bottom=148*p;
  c.save();
  c.translate(W/2+sin(q*.041)*10*p,H/2-24*p+cos(q*.043)*6*p);
  c.rotate((-.025*easeIn(p)+sin(q*.038)*.006*p));
  const left=-w/2-border,right=w/2+border,upper=-h/2-top,lower=h/2+bottom;
  c.shadowColor='#080a21b9';c.shadowBlur=28*p;c.shadowOffsetX=18*p;c.shadowOffsetY=22*p;
  rect(c,left,upper,right-left,lower-upper,grad(c,left,upper,right,lower,'#fffaea','#fff8e9','#f2e4d3'));
  c.shadowBlur=0;c.shadowColor='transparent';
  line(c,[[left+1,lower-1],[left+1,upper+1],[right-1,upper+1],[right-1,lower-1]],'#fffdf7',1.5*p);
  line(c,[[left+1,lower-1],[right-1,lower-1]],'#cbb8a9',1.5*p);
  const src=PHOTO_WINDOW;
  c.drawImage(photo,src.x*p,src.y*p,mix(W,src.w,p),mix(H,src.h,p),-w/2,-h/2,w,h);
  const r=rng(915);
  if(p>.6){
    opacity(c,p,()=>{
      rect(c,-w/2,-h/2,w,h,grad(c,-w/2,-h/2,w/2,h/2,'#f3c98312','#f9d6ac00','#edbb8110'));
      shape(c,'M'+(-w/2-.8)+' '+(-h/2-.8)+'H'+(w/2+.8)+'V'+(h/2+.8)+'H'+(-w/2-.8)+'Z',undefined,'#d1b5aa',1.34);
      for(let i=0;i<160;i++)ellipse(c,r(left+4,right-4),r(h/2+4,lower-4),r(.32,1.05),r(.25,.8),'#b989712a');
      const y=h/2+62;
      line(c,[[-534,y-14],[-402,y-14]],'#cfa877',1.5);
      line(c,[[402,y-14],[534,y-14]],'#cfa877',1.5);
      emboss(c,-557,y-14,.72,'#ad7765');
      emboss(c,557,y-14,.72,'#ad7765');
      label(c,'MERRY CHRISTMAS 11A1',0,y,46,{face:'Georgia, "Times New Roman", serif',color:'#6d3c46',weight:800,max:728});
      label(c,'— Chúc Cô Mai và cả lớp một mùa Giáng sinh rực rỡ!',0,y+52,29,{color:'#533643',weight:700,max:1130});
    });
  }
  c.restore();
  if(q<9){
    // One exposure, with a monotonic tail from the same flash.
    rect(c,0,0,W,H,'rgba(255,252,238,'+(1-q/9)**2.6+')');
  }
}
const easeIn=(v:number)=>v*v*(3-2*v);
export function drawFinale(c:C,f:number){
  if(f<reveal)midnightTower(c,f);
  else if(f<landing)thawWide(c,f);
  else if(f<handoff)landingShot(c,f);
  else if(f<rush)exchangeShot(c,f);
  else if(f<CUE.photoSetup)classmatesRush(c,f);
  else if(f<snap)setting(c,f);
  else polaroid(c,f);
}
