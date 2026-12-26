import {C,Point,grad,glow,path,tau,cos,sin,random,project,ground,range,shard,spark} from './paint';

export const source: Point=[776,838];
export const impact: Point=[1164,399];
const [emitterX,emitterZ]=ground(...source);

export function plaza(c:C) {
  const r=random(531);
  c.fillStyle=grad(c,0,662,0,1080,'#c5fcff','#589fe4','#344886','#0d1941');
  c.fillRect(0,662,1920,420);
  for(let z=230;z<3210;z+=84){
    for(let i=-Math.ceil(z/90);i<=Math.ceil(z/90);i++){
      const x=100*i;
      const p:Point[]=[[x,z],[x+99,z],[x+99,z+83],[x,z+83]].map(([a,b])=>project(a,0,b));
      path(c,p,grad(c,...p[0],...p[2],'#12235559','#cafaff26'), '#c2ecff6a',1);
      path(c,[p[0],p[1]],undefined,'#d1fcff69',r(1,3));
    }
  }
  for(let i=0;i<3500;i++){
    const x=r(-40,1930),y=r(690,1080),s=(y-660)*.003;
    path(c,[[x,y],[x+r(2,56)*s,y-s],[x+r(15,110)*s,y+s*r(0,5)]],r()>.35?'#b3dcff32':'#12174a42');
  }
  for(const side of [-1,1]){
    for(let i=0;i<31;i++){
      const x=960+side*r(600,1020),y=r(673,748),k=(Math.abs(x-960)-550)/400;
      const h=k*r(46,300);
      shard(c,x,y-h*.32,h*.75,-side*r(-.15,.86),r(.11,.48));
    }
    for(let j=0;j<12;j++){
      const x=960+side*r(681,1110),y=r(694,859),s=r(76,344),h=s*r(.04,.17);
      const d=new Path2D();
      d.moveTo(x-s,y); d.bezierCurveTo(x-s*.5,y-3,x-s*.42,y-h,x,y-h);
      d.bezierCurveTo(x+s*.27,y-h,x+s*.55,y,x+s,y);
      path(c,d,grad(c,x,y-h,x,y,'#edffff','#6fb6ff','#235aae44'));
    }
  }
  glow(c,888,710,960,62,'#56c6ff',.61);
  glow(c,...source,716,220,'#ff7816',.32);
  glow(c,701,954,316,262,'#ffae26',.21);
}

export function seal(c:C) {
  const floor=(x:number,z:number)=>project(x+emitterX,1,z+emitterZ);
  const polar=(a:number,d:number)=>floor(sin(a)*d,cos(a)*d);
  const r=random(71);
  c.save();c.globalCompositeOperation='lighter';
  const trace=(v:Point[],w:number,intense=false)=>{
    path(c,v,undefined,'#fc5b092e',w*4);
    path(c,v,undefined,intense?'#ffdc66':'#ffa621b0',w);
    if(intense)path(c,v,undefined,'#ffffdc',.7);
  };
  for(const d of [65,74,105,175,185,242,253,269,274,329,334,349]){
    trace(range(321).map(i=>polar(i*tau/320,d)),d%2?2.2:1,d%2===1);
  }
  for(let i=0;i<120;i++){
    const a=i*tau/120;
    trace([polar(a,331),polar(a,i%5?321:283)],1.8);
    if(i%5===0){
      const glyph=(offset:number,d:number)=>polar(a+offset*.022,d);
      trace([glyph(-3,296),glyph(0,328),glyph(3,296),glyph(0,276),glyph(-3,296)],1.8,true);
      trace([glyph(0,280),glyph(0,312)],1.8);
      trace([polar(a,247),polar(a+.26,185),polar(a+.52,247)],1);
      if(cos(a)>-.35)trace([polar(a,164),polar(a+.52,75)],1);
      spark(c,...polar(a,334),r(3,9));
    }else{
      const hook=i%2?1:-1;
      trace([polar(a,286),polar(a+.016*hook,308),polar(a-.01*hook,318),polar(a,298)],1.2);
    }
  }
  // Letter vertices lie on the plaza, so the inscription shares its foreshortening.
  const glyphs=[[[0,16],[16,0],[19,0],[19,71],[32,71],[32,78],[0,78],[0,71],[11,71],[11,15],[0,24]],
    [[0,78],[18,0],[25,0],[45,78],[36,78],[31,58],[13,58],[9,78]]];
  c.globalCompositeOperation='source-over';
  path(c,[floor(-5,-161),floor(19,-105),floor(217,-105),floor(242,-161),floor(217,-225),floor(19,-225)],
    grad(c,0,864,0,934,'#17134128','#191131a1','#17134128'),'#ffd066ad',1.5);
  const letter=(x:number,a=false)=>{
    const polygon=(points:number[][])=>points.map(([u,v])=>floor(x+u,-118-v*1.26));
    const p=new Path2D();
    for(const pt of polygon(glyphs[a?1:0]))p.lineTo(...pt);
    p.closePath();
    if(a){
      p.moveTo(...floor(x+16,-181));p.lineTo(...floor(x+29,-181));p.lineTo(...floor(x+21,-140));p.closePath();
    }
    c.strokeStyle='#5c3028';c.lineWidth=5;c.stroke(p);
    c.fillStyle='#fff9a1';c.fill(p,'evenodd');c.strokeStyle='#ffa533';c.lineWidth=1.6;c.stroke(p);
  };
  letter(35);letter(76);letter(117,true);letter(171);
  c.restore();
  glow(c,...source,300,39,'#ffc42d',.74);
  glow(c,...source,116,61,'#fffaa6',.48);
}
