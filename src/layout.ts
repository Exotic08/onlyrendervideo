import {chime, cues, ease, mix, push, ramp, range, response, W} from './timeline';

export const snowWidth=488, wordWidth=933, goldWidth=380, goldScale=1.11;
export const word = [
  {char:'a', left:0, w:94}, {char:'n',left:104,w:92}, {char:'i',left:230,w:38},
  {char:'m',left:302,w:141}, {char:'a',left:452,w:94}, {char:'t',left:555,w:75},
  {char:'i',left:664,w:38}, {char:'o',left:736,w:95}, {char:'n',left:841,w:92},
] as const;
export const gold = [
  {char:'n',left:0,w:92}, {char:'o',left:103,w:97}, {char:'e',left:219,w:98},
  {char:'l',left:329,w:51},
] as const;
export const knot=(gold[1].left+gold[1].w+gold[2].left)/2;
export const slots = word.filter(g=>g.char==='i').map(g=>g.left+g.w/2);
export const tip=-158, radius=26;
export const treeFall=16, starFall=14;
const slideEnd=cues.open-6;
const restingSize=.88;

export function layout(f:number) {
  const slide=ramp(f,cues.slide,slideEnd);
  const spread=mix(response(f-push,6.65,.405),1,ramp(f,321,cues.hold));
  const size=mix(1.10,restingSize,spread);
  const intro=response(f-146,10,.193);
  const snowScale=mix(1.39+.24*intro,size,slide);
  const snowW=snowWidth*snowScale;
  const gap=mix(42*1.1,(goldWidth*goldScale+94)*restingSize,spread);
  const move=slide*(gap+wordWidth*size);
  const left=(W-snowW-move)/2;
  const edge=left+snowW;
  const wordX=edge+move-wordWidth*size;
  const mid=(edge+wordX)/2;
  const base=535+size*79;
  const snowBase=535+snowScale*79+(1-slide)*67*(1-intro);
  return {slide,spread,size,snowScale,snowW,left,edge,wordX,mid,base,snowBase,gap};
}

// The leading n sets the moving edge. Each subsequent letter catches up
// independently so stems never pass one another as they leave the mask.
export function letterMotion(f:number,i:number) {
  const delay=(word.length-1-i)*.7;
  const t=range(f-delay,cues.slide,slideEnd);
  const speed=4*t*(1-t);
  const lag=(ease(t)-ramp(f,cues.slide,slideEnd))*410;
  const settle=(1-ramp(f,slideEnd-1+delay*.34,cues.open))*ramp(t,.68,.92);
  const dx=lag+settle*3.4;
  const y=-speed*(4.6+3*Math.sin(i*.82+t*5.2))+settle*1.8;
  const skew=4.35*speed-1.25*settle;
  return {dx,y,skew};
}

const levels=[1049,980,924,860,535+restingSize*79];
const offsets=[-62,36,-26,3,0];
const heights=[91,78,62,148];

// Each contact anchors the next crouch. The baseline follows a parabola
// while the drawing deforms about the feet, with a separate recovery spring.
export function hop(f:number) {
  const {hops,landings,peek}=cues;
  const index=f<hops[1]?0:f<hops[2]?1:f<hops[3]?2:3;
  const start=hops[index], end=landings[index];
  const t=range(f,start,end), arc=4*t*(1-t);
  const {mid}=layout(f);
  const entrance=1-ramp(f,peek,hops[0]-3);
  let y=mix(levels[index],levels[index+1],t)-heights[index]*arc+entrance*153;
  const x=mid+mix(offsets[index],offsets[index+1],ease(t))+[26,-23,17,-5][index]*arc;
  let angle=[-8.3,7.1,-6.6,3.7][index]*arc;
  let strain=0;
  for(let j=0;j<hops.length;j++) {
    const launch=hops[j], hit=landings[j];
    const dir=j%2?-1:1;
    const prep=ramp(f,launch-2.92,launch-1.19)*(1-ramp(f,launch-1.19,launch+.7));
    const stretch=ramp(f,launch-1,launch+1.45)*(1-ramp(f,launch+1.45,launch+5));
    const fall=ramp(f,hit-4,hit-1)*(1-ramp(f,hit-1,hit+1));
    // A quick rebound separates the preceding landing from the next wind-up.
    const age=f-hit;
    const contact=age<1?ramp(age,-.65,1):
      1-response(age-1,j===3?4.3:1.73,j===3?.276:.62);
    const recover=contact*(1-ramp(age,j===3?9:2.5,j===3?15:4));
    strain+=.126*prep-.135*stretch-.058*fall+(j===3?.132:.168)*recover;
    angle+=dir*(2.6*prep-2.1*recover);
    const lift=j===3?0:4.7*Math.sin(Math.PI*range(age,1,4))**2;
    y+=4.1*prep+2.6*recover-lift;
  }
  const after=Math.max(0,f-chime);
  y-=9*Math.sin(Math.PI*range(after,1,8))**2;
  const zoom=mix(.66,.815,ramp(f,peek,302))+
    (goldScale*restingSize-.815)*ramp(f,304,chime);
  const sy=1-strain;
  return {x,y,angle,sx:zoom/Math.sqrt(sy),sy:zoom*sy,arc,index};
}

export function evergreen(f:number,index:number) {
  const hit=cues.trees[index], age=f-hit, fall=range(age,-treeFall,0);
  const flex=age<2?ramp(age,0,2):
    (1-response(age-2,4.3,.274))*(1-ramp(age,12,17));
  const stretch=fall**2*(1-ramp(age,-1,.28));
  const sy=1+.11*stretch-.22*flex;
  const sx=.916*(1-.049*stretch+.18*flex);
  const y=-610*(1-fall**2)-8.5*Math.sin(Math.PI*range(age,2,9))**2;
  // The foliage lags behind the trunk. Keep the wide lower tier upright
  // during compression, then let its angular recoil follow the rebound.
  const lag=Math.max(0,age-1.87);
  const wobble=age<0?7*(1-ease(fall)):
    6.1*Math.sin(lag*.77)*Math.exp(-lag*.218)*(1-ramp(age,12,18));
  const angle=(index?1:-1)*wobble;
  const radians=angle*Math.PI/180;
  return {hit,age,y,sy,sx,angle,pineTip:y+tip*sy*Math.cos(radians),
    tipX:-tip*sy*Math.sin(radians)};
}

export function topper(f:number,index:number) {
  const hit=cues.stars[index], age=f-hit, fall=range(age,-starFall,0);
  const tree=evergreen(f,index), sign=index?-1:1;
  const rebound=age<0?0:Math.sin(Math.PI*range(age,0,7))**2;
  const wobble=age<0?0:Math.sin(age*.89)*Math.exp(-.23*age)*(1-ramp(age,10,16));
  const scale=1+.198*wobble;
  const x=sign*(57*(1-fall)-51*Math.sin(Math.PI*fall)+3*wobble*(1-ramp(age,4,7)))+
    tree.tipX*ramp(fall,.9,1);
  const y=tip-16-460*(1-fall**2)+ramp(fall,.92,1)*(tree.pineTip-tip)-10*rebound;
  return {hit,age,x,y,scale,angle:sign*(119*(1-ease(fall))+13*wobble)};
}
