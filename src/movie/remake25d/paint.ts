export type C = CanvasRenderingContext2D;
export type P = readonly [number, number];
export type Ink = string | CanvasGradient | CanvasPattern;
export const W = 1920, H = 1080, TAU = Math.PI * 2, {sin,cos,abs,atan2,hypot,PI} = Math;
export const clip = (n:number, a=0, b=1) => Math.min(b, Math.max(a, n));
export const mix = (a:number, b:number, t:number) => a+(b-a)*t;
export const ramp = (f:number,a:number,b:number) => clip((f-a)/(b-a || 1));
export const ease = (t:number) => t*t*(3-2*t);
export const smooth = (f:number,a:number,b:number) => ease(ramp(f,a,b));
export const out = (t:number) => 1-(1-clip(t))**3;
export const mod = (x:number,n:number) => (x%n+n)%n;
export const pulse = (f:number,a:number,b:number,d:number) => smooth(f,a,b)*(1-smooth(f,b,d));
export const lerpP = (a:P,b:P,t:number):P => [mix(a[0],b[0],t),mix(a[1],b[1],t)];
export function rng(seed:number) {
  let s = seed|0;
  return (a=0,b=1) => {
    s = (Math.imul(1664525,s)+1013904223)|0;
    return a+(b-a)*(s>>>0)/4294967296;
  };
}
export function tint(a:string,b:string,t:number) {
  if (!/^#[0-9a-f]{6}$/i.test(a)||!/^#[0-9a-f]{6}$/i.test(b)) return a;
  return '#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),clip(t))).toString(16).padStart(2,'0')).join('');
}
export function surface(w:number,h:number) {
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  return canvas.getContext('2d')!;
}
const paths = new Map<string,Path2D>();
export function shape(c:C,d:string|Path2D,fill?:Ink,stroke?:Ink,w=1) {
  let p:Path2D;
  if(typeof d==='string'){
    p=paths.get(d)??new Path2D(d);
    if(paths.size<2048&&!paths.has(d))paths.set(d,p);
  }else p=d;
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke&&w>0){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
export function poly(c:C,pts:readonly P[],fill?:Ink,stroke?:Ink,w=1){
  if(pts.length<2)return;
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(stroke&&w>0){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
export const line=(c:C,pts:readonly P[],col:Ink,w=1)=>poly(c,pts,undefined,col,w);
export function ellipse(c:C,x:number,y:number,rx:number,ry:number,fill?:Ink,stroke?:Ink,w=1,rot=0){
  if(rx<=0||ry<=0)return;
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke&&w>0){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
export function arc(c:C,x:number,y:number,a:number,b:number,s:number,e:number,col:Ink,w=1,rot=0){
  if(a<=0||b<=0)return;
  c.beginPath();c.ellipse(x,y,a,b,rot,s,e);c.strokeStyle=col;c.lineWidth=w;c.stroke();
}
type Stop = string|readonly [number,string];
function stops(g:CanvasGradient,colors:Stop[]){
  colors.forEach((v,i)=>typeof v==='string'?g.addColorStop(i/Math.max(1,colors.length-1),v):g.addColorStop(v[0],v[1]));
  return g;
}
export const grad=(c:C,x:number,y:number,u:number,v:number,...colors:Stop[])=>stops(c.createLinearGradient(x,y,u,v),colors);
export const radial=(c:C,x:number,y:number,r:number,...colors:Stop[])=>stops(c.createRadialGradient(x,y,0,x,y,r),colors);
export function rect(c:C,x:number,y:number,w:number,h:number,fill:Ink){
  c.fillStyle=fill;c.fillRect(x,y,w,h);
}
export function local(c:C,x:number,y:number,a=0,sx=1,sy=sx){
  c.save();c.translate(x,y);if(a)c.rotate(a);if(sx!==1||sy!==1)c.scale(sx,sy);
}
export function opacity(c:C,a:number,fn:()=>void){
  if(a<=0)return;c.save();c.globalAlpha*=clip(a);fn();c.restore();
}
export function glow(c:C,x:number,y:number,rx:number,ry:number,col:string,power=1,a=0){
  if(power<=0||rx<=0||ry<=0)return;
  local(c,x,y,a,rx,ry);c.globalCompositeOperation='lighter';c.globalAlpha*=clip(power);
  rect(c,-1,-1,2,2,radial(c,0,0,1,col,[.2,col+'a0'],[.56,col+'30'],col+'00'));c.restore();
}
export function spark(c:C,x:number,y:number,r:number,col='#ffe894',rot=0){
  if(r<.2)return;
  glow(c,x,y,r*3,r*1.6,col,.62,rot);
  local(c,x,y,rot,r);
  shape(c,'M-1.6 0Q-.12-.09 0-1.1Q.09-.09 1.6 0Q.09.08 0 1.1Q-.1.08-1.6 0Z','#fffbe4');
  c.restore();
}
export function star(c:C,x:number,y:number,r:number,col:Ink,rot=-PI/2,edge?:Ink){
  poly(c,Array.from({length:10},(_,i)=>{
    const a=rot+i*PI/5,k=i%2?r*.45:r;return [x+cos(a)*k,y+sin(a)*k] as const;
  }),col,edge,Math.max(1,r*.07));
}
export function shard(c:C,x:number,y:number,r:number,a:number,col='#69dfff',aspect=.38){
  if(r<.5)return;
  local(c,x,y,a,r*aspect,r);
  shape(c,'M0-1L.96.11.33.91-.74.34Z',grad(c,-.77,-.52,.76,.53,'#252e6c',col,'#141b47'),col,.032);
  shape(c,'M0-1L.07.2-.74.34Z',grad(c,0,-1,0,.4,'#efffff',col+'23'));
  shape(c,'M.07.2L.96.11.33.91Z','#061633a8');
  shape(c,'M-.74.34L.07.2.96.11 0-1',undefined,'#ecffff',.025);c.restore();
}
export function label(c:C,value:string,x:number,y:number,size:number,options:{
  color?:Ink;weight?:number;align?:CanvasTextAlign;face?:string;stroke?:Ink;width?:number;max?:number;
}={}){
  c.save();c.font=(options.weight??800)+' '+size+'px '+(options.face??'"Be Vietnam Remake", "Be Vietnam Remake1", "Be Vietnam Remake2", "Segoe UI", sans-serif');
  c.textAlign=options.align??'center';c.textBaseline='alphabetic';
  if(options.stroke){c.strokeStyle=options.stroke;c.lineWidth=options.width??3;c.strokeText(value,x,y,options.max??2000)}
  c.fillStyle=options.color??'#f3faff';c.fillText(value,x,y,options.max??2000);c.restore();
}
