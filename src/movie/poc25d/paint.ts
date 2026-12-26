export type C = CanvasRenderingContext2D;
export type Point = [number, number];
export type Ink = string | CanvasGradient;
export const pi = Math.PI, tau = 2*pi, sin = Math.sin, cos = Math.cos;
export const range = (n:number) => Array.from({length:n}, (_,i)=>i);
export function random(seed:number) {
  return (a=0,b=1) => {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return a+(b-a)*seed/4294967296;
  };
}
export function tone(hex:string, dest:string, t:number){
  return '#'+[1,3,5].map(i=>{
    const n = parseInt(hex.slice(i,i+2),16);
    return Math.round(n+(parseInt(dest.slice(i,i+2),16)-n)*t).toString(16).padStart(2,'0');
  }).join('');
}
export function surface(w:number,h:number) {
  const el = document.createElement('canvas');
  el.width=w; el.height=h;
  return el.getContext('2d')!;
}
export function stops(g:CanvasGradient,...colors:(string|[number,string])[]){
  colors.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(colors.length-1),v));
  return g;
}
export function grad(c:C,x:number,y:number,u:number,v:number,...colors:(string|[number,string])[]){
  return stops(c.createLinearGradient(x,y,u,v),...colors);
}
export function path(c:C,d:string|Point[]|Path2D,fill?:Ink,stroke?:Ink,w=1) {
  let p:Path2D;
  if(typeof d==='string') p=new Path2D(d);
  else if(Array.isArray(d)){
    p=new Path2D();
    for(const pt of d) p.lineTo(...pt);
    if(fill)p.closePath();
  } else p=d;
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
export function oval(c:C,x:number,y:number,a:number,b:number,fill?:Ink,stroke?:Ink,w=1,angle=0){
  const p=new Path2D();p.ellipse(x,y,a,b,angle,0,tau);path(c,p,fill,stroke,w);
}
export function local(c:C,x:number,y:number,angle:number,sx=1,sy=sx){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);
}
export function glow(c:C,x:number,y:number,a:number,b:number,col:string,power:number,angle=0){
  local(c,x,y,angle,a,b);
  c.globalCompositeOperation='lighter';c.globalAlpha*=power;
  c.fillStyle=stops(c.createRadialGradient(0,0,0,0,0,1),col,[.23,col+'b0'],[.56,col+'37'],col+'00');
  c.fillRect(-1,-1,2,2);c.restore();
}
export function spark(c:C,x:number,y:number,r:number,col='#ff912b',rot=0){
  glow(c,x,y,2*r,2*r,col,.68);
  glow(c,x,y,3*r,.09*r,col,.8,rot);
  local(c,x,y,rot,r);
  path(c,'M-1.6 0Q-.06-.04 0-1Q.05-.05 1.6 0Q.05.04 0 1Q-.05.04-1.6 0','#ffffef');
  c.restore();
}
export function shard(c:C,x:number,y:number,size:number,a:number,k=.32,lit=false){
  local(c,x,y,a,size*k,size);
  const col=lit?'#ffc170':'#63daff';
  path(c,'M0-1L.88.13.32.79-.65.36Z',grad(c,-.6,-.3,.75,.1,'#14397d',col,'#0c1550'),col,.028);
  path(c,'M0-1L.08.2-.65.36Z',grad(c,0,-1,0,.34,'#ffffff','#8aeaff29'));
  path(c,'M.08.2L.88.13.32.79Z','#131a54aa');
  path(c,'M-.65.36L.08.2.88.13 0-1',undefined,'#eeffff',.026);
  c.restore();
}

// Pinhole camera. World Y is up, Z is distance from the lens, in cm.
export const lens=1080, eye=114, pitch=Math.atan(122/lens);
const cp=cos(pitch), sp=sin(pitch);
export function project(x:number,y:number,z:number):Point {
  const s=lens/(z*cp+(y-eye)*sp);
  return [960+x*s,540+(z*sp-(y-eye)*cp)*s];
}
export function ground(u:number,v:number):Point {
  const z=eye*(lens*cp+(v-540)*sp)/((v-540)*cp-lens*sp);
  return [(u-960)*(z*cp-eye*sp)/lens,z];
}
export function anchor(u:number,v:number,height:number){
  const [x,z]=ground(u,v);
  const [tx,ty]=project(x,height,z);
  return {x,z,u,v,h:v-ty,lean:tx-u};
}
