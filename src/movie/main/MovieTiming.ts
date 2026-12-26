export const MOVIE_FPS = 30;
export const MOVIE_FRAMES = 7650;
export const MIDNIGHT = 6450;
export const COUNTDOWN_START = MIDNIGHT - 15 * MOVIE_FPS;
export const HUD_GONE = 6720;
export const SHUTTER = 7260;
export function clockAt(f:number){
  if(f>=HUD_GONE)return null;
  if(f>=MIDNIGHT)return {time:'00:00',mode:'gold'} as const;
  if(f>=COUNTDOWN_START)return {time:'00:'+String(Math.ceil((MIDNIGHT-f)/MOVIE_FPS)).padStart(2,'0'),mode:'danger'} as const;
  if(f>=4650)return {time:'23:59:45',mode:'stalled'} as const;
  if(f>=1050){
    const seconds=55*60+Math.floor(285*(f-1050)/3599);
    return {time:'23:'+String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0'),mode:'mini'} as const;
  }
  return {time:'23:55',mode:'frozen'} as const;
}
