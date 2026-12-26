import {actor,type Emotion,type Pose} from './rig';
import type {Person} from './cast';
import {type C,type P,grad,glow,label,line,local,poly,rng,sin,spark} from './paint';

/** Configuration for an angled anime action inset. x and y are its screen-space centre. */
export type AnimeCutInOptions={
  x:number;y:number;width:number;height:number;f:number;
  k?:number;angle?:number;dir?:1|-1;pose?:Pose;emotion?:Emotion;
  light?:string;accent?:string;caption?:string;seed?:number;
};
const accents=['#71eaff','#ffd37b','#ff86c4','#a88cff'];

/** A clipped full-actor cut-in with a lit manga border and speed-line backing. */
export function animeCutIn(c:C,p:Person,o:AnimeCutInOptions){
  if(o.width<120||o.height<130)return;
  const {x,y,width:w,height:h,f}=o,accent=o.accent??accents[p.number%accents.length];
  local(c,x,y,o.angle??-.045);
  const cut=Math.min(w*.095,Math.max(12,h*.065));
  const frame:P[]=[[-w*.5+cut,-h*.5], [w*.5,-h*.5], [w*.5-cut,h*.5],[-w*.5,h*.5]];
  const inner:P[]=[[-w*.5+cut+8,-h*.5+8],[w*.5-8,-h*.5+8],
    [w*.5-cut-8,h*.5-8],[-w*.5+8,h*.5-8]];

  poly(c,frame,'#0a1231eb',accent+'68',6);
  poly(c,inner,grad(c,0,-h*.5,0,h*.5,'#1a3760','#0b1530','#111535'));
  const inset=c.createLinearGradient(-w*.4,-h*.24,w*.5,h*.42);
  inset.addColorStop(0,'#40e9ff1f');inset.addColorStop(.47,'#ad87ff12');inset.addColorStop(1,'#ffc36918');
  poly(c,inner,inset);
  c.save();
  c.beginPath();c.moveTo(inner[0][0],inner[0][1]);for(let i=1;i<inner.length;i++)c.lineTo(inner[i][0],inner[i][1]);c.closePath();c.clip();
  const rays=rng((o.seed??p.number*103+71)+Math.floor(f/2));
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<15;i++){
    const fromX=-w*.18+rays(-w*.34,w*.34),fromY=-h*.38+rays(-h*.10,h*.14);
    const len=rays(w*.24,w*.61),slant=rays(-h*.08,h*.12);
    line(c,[[fromX,fromY],[fromX+len,fromY+slant]],
      i%4===0?'#fff4d784':accent+'48',i%5===0?2.3:1.15);
  }
  for(let i=0;i<7;i++){
    const px=-w*.39+i*w*.14,py=-h*.26+i*2;
    poly(c,[[px,py],[px+w*.22,py-h*.11],[px+w*.25,py-h*.105],[px+w*.03,py+3]],'#b9f8ff0a');
  }
  c.restore();
  glow(c,w*.22,-h*.17,w*.32,h*.5,accent,.18,-.14);
  const characterScale=Math.min(o.k??1.7,w*.0048,h*.004);
  actor(c,p,{x:0,y:h*.45,k:characterScale,f,pose:o.pose??'channel',
    dir:o.dir??1,yaw:.46,emotion:o.emotion??'focus',light:o.light??accent,
    scarf:true,power:.24,glint:.34,shadow:false});
  c.restore();

  poly(c,[[-w*.5+cut,-h*.5],[w*.5,-h*.5],[w*.5-3,-h*.5+7],
    [-w*.5+cut+2,-h*.5+7]],accent+'b5');
  poly(c,[[w*.5-cut,h*.5],[ -w*.5,h*.5],[-w*.5+3,h*.5-7],
    [w*.5-cut-2,h*.5-7]],'#fff0c465');
  line(c,[[-w*.5+20,h*.5-17],[-w*.5+20,h*.5-7],
    [w*.5-cut-17,h*.5-7]],accent+'d1',1.4);
  if(o.caption){
    const capW=Math.min(w*.75,Math.max(132,o.caption.length*17));
    poly(c,[[w*.5-capW-13,h*.5-51],[w*.5-cut-9,h*.5-51],
      [w*.5-cut-15,h*.5-16],[w*.5-capW-19,h*.5-16]],'#07132ce8',accent+'8a',1.1);
    label(c,o.caption,w*.5-capW/2-15,h*.5-27,18,
      {color:'#f9fcff',weight:800,max:capW-20,stroke:'#081326',width:2});
  }
  for(const [i,s] of [[0,1],[1,-1]] as const){
    const px=i?w*.5-17:-w*.5+18,py=-h*.5+19+i*13;
    spark(c,px,py,2.2,accent,s*.2);
  }
  c.restore();
}

