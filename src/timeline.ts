export const W = 1920, H = 1080, FPS = 30, FRAMES = 360;

// Absolute frame numbers are shared by the artwork, the sound cues, and the tests.
export const cues = {
  chill: 66, cover: 110, clear: 140, reveal: 156, slide: 180, open: 225,
  trees: [241, 248], stars: [255, 262],
  peek: 257, hops: [264, 277, 290, 304], landings: [272, 285, 299, 318],
  hold: 333,
} as const;

// The sides respond as the final crouch releases, never during the approach.
export const push = cues.hops[3]-1;
export const chime = cues.landings[3];

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: number, b: number, p: number) => a + (b-a)*p;
export const range = (f: number, a: number, b: number) => clamp((f-a)/(b-a));
export const ease = (v: number) => v*v*(3-2*v);
export const ramp = (f: number, a: number, b: number) => ease(range(f,a,b));
export const mod = (v: number, n: number) => ((v%n)+n)%n;
export const seq = (n: number) => Array.from({length:n}, (_,i)=>i);

// Underdamped step, parameterized by the first peak and falloff in frames.
// Evaluated analytically so that a single frame renders the same as playback.
export function response(age:number, peak:number, decay:number) {
  if(age<=0)return 0;
  const w=Math.PI/peak;
  return 1-Math.exp(-age*decay)*(Math.cos(w*age)+decay/w*Math.sin(w*age));
}

export function camera(f:number) {
  const progress=range(f,0,FRAMES-1);
  const zoom=1+.04*mix(progress,ease(progress),.26);
  let x=0,y=0;
  for (const [hit,amp,side] of [[cues.trees[0],2.9,-1],[cues.trees[1],3.2,1],[chime,3.7,-1]]) {
    const age=f-hit;
    if(age<0||age>=6)continue;
    const impulse=amp*Math.exp(-age*.57);
    x+=side*impulse*.36*Math.cos(age*2.1-.75);
    y+=impulse*Math.cos(age*2.46);
  }
  return {zoom,x,y};
}
// Integer hash, independent of mount and evaluation order during parallel render.
export function noise(i: number, seed=0) {
  let h = Math.imul(i+23, 0x72b271f7) ^ Math.imul(seed+5, 0x846ca68b);
  h = Math.imul(h^(h>>>16), 0x7feb352d);
  h = Math.imul(h^(h>>>15), 0x846ca68b);
  return ((h^(h>>>16))>>>0) / 4294967296;
}

export const weather = (f: number) => ({
  cold: ramp(f,cues.chill,102),
  frost: ramp(f,70,105),
  gale: ramp(f,76,cues.cover)*(1-ramp(f,cues.clear-1,cues.reveal+4)),
  white: ramp(f,94,cues.cover)*(1-ramp(f,cues.clear-1,cues.reveal)),
});
