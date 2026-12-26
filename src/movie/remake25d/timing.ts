export const MOVIE_FRAMES = 5100;
export const FPS = 30;
export const ACT = {opening:0,t1:750,t2:1350,t3:1950,t4:2550,climax:3150,finale:4350,end:5100} as const;
export const CUE = {
  glass:0, kingLand:208, clockFreeze:326, abduction:387, scarfFalls:500,
  golemCounter:917, coupleStrike:1040, gateBreak:1297,
  bridgeBreak:1490, shieldCrack:1530, shieldBoost:1623, bridgeReturn:1890,
  riftFalls:2025, droneCut:2237, cagePunch:2459, kingSwat:2490,
  towerPunch:2640, iceRegrows:2667, towerBell:3040, ceilingBreak:3116,
  shock:3240, silenceEnd:3270, resolve:3810, countdown:3900, collapse:4050,
  aurora:4320, beamHit:4338, midnight:4350, scarfReturn:4632, photoSetup:4710,
  photoTimerStart:4770, photo:4860,
} as const;
export const SHUTTER = CUE.photo;
export const TEAM_STARTS = [ACT.t1,ACT.t2,ACT.t3,ACT.t4] as const;
export type Clock = {text:string;mode:'frozen'|'ticking'|'held'|'alarm'|'gold';seconds?:number};
const pad = (n:number)=>String(n).padStart(2,'0');
export function secondsToMidnightAt(f:number){
  if(f<ACT.t1)return 300;
  if(f<ACT.t4)return 300-Math.floor(285*(f-ACT.t1)/(ACT.t4-ACT.t1-1));
  if(f<CUE.countdown)return 45-Math.floor(30*(f-ACT.t4)/(CUE.countdown-ACT.t4-1));
  return Math.max(0,15-(f-CUE.countdown)/FPS);
}
export function clockAt(f:number):Clock|null {
  if(f<ACT.t1)return {text:'23:55',mode:'frozen'};
  if(f<CUE.countdown){
    const s=f>=ACT.t4?86340+secondsToMidnightAt(f):86400-secondsToMidnightAt(f);
    return {text:f===ACT.t1?'23:55':'23:'+pad(Math.floor(s/60)%60)+':'+pad(s%60),mode:'ticking'};
  }
  if(f<ACT.finale){
    const seconds=Math.ceil(secondsToMidnightAt(f));
    return {text:'00:'+pad(seconds),mode:'alarm',seconds};
  }
  return f<ACT.finale+45?{text:'00:00',mode:'gold',seconds:0}:null;
}
export function photoCount(f:number){
  return f>=CUE.photoTimerStart&&f<CUE.photo?3-Math.floor((f-CUE.photoTimerStart)/FPS):null;
}
export const scarfOwner = (f:number):'teacher'|'snow'|'snowman' =>
  f<CUE.scarfFalls||f>=CUE.scarfReturn?'teacher':f<570?'snow':'snowman';

