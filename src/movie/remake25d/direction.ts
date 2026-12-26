import {C,P,clip,cos,ellipse,glow,grad,label,line,mod,opacity,out,poly,ramp,rect,shape,sin,smooth} from './paint';
import {ACT,TEAM_STARTS,clockAt} from './timing';
import {byNumber,teams} from './cast';
import {type Camera} from './stage';
import {radialRush} from './fx';

export function shot(f:number,starts:readonly number[]){
  let i=starts.length-1;
  while(i>0&&f<starts[i])i--;
  const start=starts[i],end=starts[i+1]??start+95;
  return {i,start,end,t:f-start,p:ramp(f,start,end-1)};
}
export function shakeAt(f:number,cues:readonly number[],amount=26,tail=16){
  return Math.max(0,...cues.map(k=>f>=k&&f<k+tail?amount*(1-(f-k)/tail)**1.75:0));
}
export function angle(f:number,start:number,end:number,type:'push'|'low'|'wide'|'whip',bias=0,shake=0):Camera{
  const t=ramp(f,start,end),a=out(t),whip=type==='whip'?Math.max(0,1-(f-start)/9)**2:0;
  if(type==='low')return {x:bias+19*a,y:18+14*a,z:1.015+.091*a,tilt:.16+.10*a,roll:-.032+.018*a,shake};
  if(type==='push')return {x:bias-31*a,y:-21*a,z:1.005+.12*a,tilt:-.16,roll:.019-.012*a,shake};
  return {x:bias+sin(t*1.87)*33+whip*(bias>0?195:-195),y:0,z:1.01+.043*a+whip*.1,tilt:whip*.9,roll:whip*.10,shake};
}
export function whip(c:C,f:number,at:number,dir:1|-1=1){
  const t=f-at;if(t<0||t>7)return;
  const p=(1-t/8)**1.7;
  opacity(c,p,()=>{
    for(let i=0;i<12;i++){
      const y=54+i*94,x=(i*179)%1730,w=260+i*40;
      poly(c,[[x-dir*w,y],[x+dir*590,y-112],[x+dir*829,y-113],[x+dir*32,y+6]],i%3?'#559bd440':'#d1f3ff73');
    }
  });
}
export function closeMatte(c:C,col:string,y=541,fx=.88){
  rect(c,0,25,1920,y-293,grad(c,0,25,0,y-270,'#05091de3','#050a233c','#10143900'));
  rect(c,0,y+256,1920,1080-y-256,grad(c,0,y+244,0,1060,'#050c2100','#030816f1'));
  radialRush(c,960,y,19,.27*fx,col);
}
export function location(c:C,f:number,start:number,id:string,subtitle:string,col='#9defff',duration=87){
  const t=f-start;
  if(t<0||t>duration)return;
  const a=smooth(t,0,13)*(1-smooth(t,duration-20,duration)),x=99-24*(1-out(t/16)),y=111;
  opacity(c,a,()=>{
    poly(c,[[x,y-20],[x+12,y-20],[x+5,y+3],[x-7,y+3]],col);
    label(c,id,x+23,y,25,{align:'left',color:col,stroke:'#0a112b',width:4,max:684});
    label(c,subtitle,x+22,y+40,32,{align:'left',color:'#f8f6ed',stroke:'#0b1027',width:6,max:725});
    line(c,[[x,y+64],[x+121,y+64],[x+132,y+56],[x+271,y+56]],col+'a1',1.5);
  });
}
export const nameSchedule=[
  [[0,215,[31,1,35]],[215,298,[3,19]],[298,363,[16]],[363,436,[7]],[436,593,[28,24,12]]],
  [[0,297,[33,37]],[297,390,[4,14,6]],[390,465,[2,5]],[465,545,[22,26]]],
  [[0,184,[18,21,17]],[184,295,[34]],[295,367,[8,29]],[367,480,[11,10]],[480,593,[32]]],
  [[0,235,[15,30]],[235,365,[20,23,25]],[365,476,[9,13,36]],[476,551,[27]]],
] as const;
export function nameplatesAt(f:number){
  const i=TEAM_STARTS.findIndex(s=>f>=s&&f<s+600);
  if(i<0)return null;
  const t=f-TEAM_STARTS[i], part=nameSchedule[i].find(([a,b])=>t>=a&&t<b);
  if(!part)return null;
  const [from,to,numbers]=part;
  return {team:i+1,from:TEAM_STARTS[i]+from,to:TEAM_STARTS[i]+to,numbers};
}
export function credits(c:C,f:number){
  const group=nameplatesAt(f);
  if(!group)return;
  const t=f-group.from,rem=group.to-f,n=group.numbers.length;
  const w=n===1?528:n===2?479:447, gap=19, start=(1920-(w*n+gap*(n-1)))/2;
  const data=teams[group.team-1],col=data.accentColor;
  for(const [i,id] of group.numbers.entries()){
    const p=byNumber[id],a=smooth(t,i*2,11+i*2)*(1-smooth(10-rem,0,9)),x=start+i*(w+gap),y=928+(1-out(t/14))*21;
    opacity(c,a,()=>{
      poly(c,[[x+14,y],[x+w,y],[x+w-9,y+79],[x,y+79]],grad(c,x,y,x+w,y+79,'#172743f5','#091329f5','#142541f4'),col+'d2',1.55);
      poly(c,[[x+14,y+1],[x+20,y+1],[x+10,y+78],[x+3,y+78]],col);
      line(c,[[x+31,y+10],[x+w-20,y+10]],col+'a5',1.25);
      poly(c,[[x+w-55,y+10],[x+w-20,y+10],[x+w-24,y+13],[x+w-57,y+13]],col+'d0');
      label(c,p.name,x+32,y+40,28,{align:'left',color:'#fff9e7',stroke:'#081126',width:3,max:w-61});
      line(c,[[x+33,y+48],[x+83,y+48],[x+92,y+44],[x+204,y+44]],col+'70',1.05);
      label(c,String(p.number).padStart(2,'0'),x+34,y+68,14,{align:'left',color:col,weight:900,max:35});
      label(c,p.role,x+69,y+68,17,{align:'left',color:'#d4edf2',weight:700,max:w-86});
    });
  }
}
export function hud(c:C,f:number){
  const clock=clockAt(f);
  if(!clock)return;
  const {mode,text}=clock,red=mode==='alarm',gold=mode==='gold';
  const col=gold?'#ffe5a0':red?'#ff839b':'#a5eeff',x=1553,y=58,w=271,h=90;
  const a=gold?1-smooth(f,4372,4394):red?.86+.14*cos(f*.24)**2:1;
  opacity(c,a,()=>{
    if(red||gold)glow(c,x+w*.58,y+39,190,86,red?'#ff265d':'#ffae52',.46);
    poly(c,[[x+19,y],[x+w,y],[x+w-11,y+h],[x,y+h]],grad(c,x,y,x+w,y+h,'#101a30f8',red?'#351127f1':'#112943eb','#071126f7'),col+'d5',1.5);
    poly(c,[[x+18,y+1],[x+25,y+1],[x+11,y+h-1],[x+3,y+h-1]],col);
    line(c,[[x+34,y+12],[x+w-15,y+12]],col+'5e',1);
    poly(c,[[x+w-49,y+11],[x+w-15,y+11],[x+w-18,y+14],[x+w-52,y+14]],col+'bf');
    const xx=x+w*.62;
    label(c,text,xx,y+51,mode==='ticking'||mode==='held'?41:47,{color:col,face:'Consolas, monospace',stroke:'#071020',width:2.8,max:210});
    label(c,gold?'GIAO THỪA':red?'GIÂY CÒN LẠI':mode==='frozen'?'THỜI GIAN ĐÓNG BĂNG':'THÁP ĐỒNG HỒ',
      xx,y+76,14.2,{color:gold?'#fff3cb':'#d9edf4',weight:800,max:207});
    ellipse(c,x+35,y+31,5,5,col);
    ellipse(c,x+35,y+31,2.1,2.1,'#f8ffff');
    line(c,[[x+31,y+57],[x+43,y+57]],col,1.45);
    line(c,[[x+30,y+64],[x+39,y+64]],col+'b9',1.15);
    line(c,[[x+31,y+72],[x+45,y+72]],col+'76',1);
  });
}
export function floorSeam(c:C,pts:P[],f:number,from:number,active=70){
  const t=ramp(f,from,from+active);
  if(t<=0)return;
  opacity(c,.8,()=>{
    line(c,pts,'#08132d',13);
    line(c,pts,'#9cecff',2.1+t*1.7);
    for(let i=0;i<pts.length;i++){const [x,y]=pts[i];if(i%2===0)line(c,[[x,y],[x-48,y+27],[x-71,y+38]],'#7ee3ff92',1.9)}
  });
}

