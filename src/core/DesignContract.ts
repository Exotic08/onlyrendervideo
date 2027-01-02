export const SPEC = {width: 1920, height: 1080, fps: 30, totalFrames: 8518, durationSec: 283.904} as const;
export const PALETTE = {
  bgDeep: '#102f38', bgSurface: '#f4efdf', inkPrimary: '#183f45', inkMuted: '#677b76',
  accentPrimary: '#a63c2f', accentGlow: '#dfb878', shadowRgba: 'rgba(9,30,33,.3)',
  paper: '#e4d8bd', white: '#fffdf3', blue: '#194e69', leaf: '#718472',
} as const;
export const FONTS = {display: 'Cormorant', lyricSerif: 'Cormorant', uiSans: 'BeVietnam', technicalMono: 'BeVietnam'} as const;
export const TYPE_SCALE = {heroPx: 150, primaryLyricPx: 56, captionPx: 24, microCodePx: 18} as const;
export const SPRINGS = {crispSnap: {damping: 24, stiffness: 145}, tactileSettle: {damping: 30, stiffness: 72}, slowCinemaDolly: {damping: 100, stiffness: 28}};
export const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export type SceneKind = 'opening' | 'album' | 'blueprint' | 'chorus' | 'film' | 'closing';
export type SceneSpec = {
  id: string; index: number; startFrame: number; endFrame: number; kind: SceneKind;
  title: string; kicker: string; photos: number[]; clip?: number; variation: number;
};
export type SceneProps = {scene: SceneSpec};
export const photoPath = (n: number) => `assets/source/school-${String(n).padStart(2, '0')}.jpg`;
export const clipPath = (n: number) => `assets/source/clip-${String(n).padStart(2, '0')}.mp4`;
