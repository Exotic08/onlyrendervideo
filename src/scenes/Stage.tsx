import type {ReactNode} from "react";
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from "remotion";
import beats from "../data/beats.json";
import corrections from "../data/master-cues.json";

export const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
export const progress = (f: number, start: number, span: number) =>
  Math.max(0, Math.min(1, (f - start) / span));
export const enter = (f: number, start: number, span: number) =>
  1 - (1 - progress(f, start, span)) ** 3;

type Scene = "S01" | "S02" | "S03" | "S04" | "S05" | "S06" | "S07" | "S08" |
  "S09" | "S10" | "S11" | "S12" | "S13" | "S14" | "S15" | "S16";

// Keep the stem map intact. The four replacement cues are in seconds in the final mix.
const master: Record<string, number> = corrections;
export const hits = beats.impactBeats.map((event) => {
  const start = beats.scenes.find((scene) => scene.id === event.sceneId)!.startFrame;
  return (event.id in master ? Math.round(master[event.id] * beats.fps) : event.frame) - start;
});
export const cue = (oneBased: number) => hits[oneBased - 1];

const props = {
  // The original filenames of the knitted scarf and the crystal burst are swapped.
  scarf: "ice_shards", ice: "scarf", shield: "energy_shield", seal: "magic_circle",
};

type Prop = {kind: keyof typeof props; x: number; y: number; size: number;
  angle?: number; pitch?: number; yaw?: number; opacity?: number};
export const Cutout = ({kind, x, y, size, angle = 0, pitch = 0, yaw = 0, opacity = 1}: Prop) => {
  if (size <= 0 || opacity <= 0) return null;
  return <Img name={kind} src={staticFile(`cutouts/${props[kind]}.png`)} style={{
    position: "absolute", width: size, height: size, left: x - size / 2, top: y - size / 2, opacity,
    transform: `perspective(1600px) rotateX(${pitch}deg) rotateY(${yaw}deg) rotateZ(${angle}deg)`,
  }}/>;
};

// Matte paths in the 768 × 432 storyboard coordinate system. The near edge
// grows into frame as the camera moves, keeping the source behind it covered.
const mattes: Partial<Record<Scene, {path: string; origin: string}>> = {
  S01: {origin: "48% 100%", path: "M276 362 L288 340 279 337 304 305 293 302 316 261 307 261 330 221 319 221 343 172 336 173 354 138 348 138 383 52 418 136 412 136 436 174 426 173 449 222 439 220 452 250 474 294 464 294 493 339 473 342 484 369 274 368Z"},
  S02: {origin: "50% 100%", path: "M0 242L65 230 104 277 147 432H0ZM768 192 699 161 672 215 688 223 657 302 650 432H768Z"},
  S03: {origin: "31% 83%", path: "M109 389L127 343 121 307 142 322 166 148 231 72 305 150 325 322 348 308 340 407 125 414Z"},
  S04: {origin: "49% 100%", path: "M0 265L126 248 200 289 198 380 0 421ZM768 231L642 258 593 298 591 382 768 432Z"},
  S05: {origin: "75% 82%", path: "M245 432L321 390 506 330 557 306 692 257 768 235V432Z"},
  S06: {origin: "53% 95%", path: "M0 372L198 328 118 418 0 432ZM406 432L573 340 649 300 768 247V432Z"},
  S07: {origin: "50% 100%", path: "M0 352L107 419 227 421 310 405 382 399 470 421 646 403 768 352V432H0Z"},
  S08: {origin: "6% 98%", path: "M0 0H102L77 58 50 189 32 302 136 432H0Z"},
  S09: {origin: "0% 100%", path: "M0 0H115L82 99 44 291 143 432H0Z"},
  S10: {origin: "50% 94%", path: "M0 223L60 215 103 235 202 238 277 255 318 299 337 432H0ZM768 286L556 304 509 316 475 432H768Z"},
  S11: {origin: "23% 90%", path: "M28 376L66 329 83 144 176 32 254 120 272 239 225 370 148 391Z"},
  S12: {origin: "31% 98%", path: "M46 388L80 317 56 249 90 176 139 144 178 121 182 87 221 70 253 92 245 165 259 224 291 384Z"},
  S13: {origin: "50% 52%", path: "M0 0H173L96 76 43 343 77 432H0ZM768 0H590L722 152 743 351 707 432H768Z"},
  S14: {origin: "50% 100%", path: "M0 242L106 197 174 225 240 202 286 213 326 182 368 220 399 191 435 231 486 221 529 235 609 188 677 241 768 227V432H0Z"},
  S16: {origin: "50% 99%", path: "M0 254L111 214 170 257 230 221 268 232 306 201 294 244 335 267 365 214 347 272 419 267 393 212 437 247 479 215 535 264 595 245 681 203 768 247V432H0Z"},
};

type Key = [frame: number, zoom: number, x: number, y: number, roll?: number];
type ShotProps = {
  scene: Scene; art: Scene; keys: Key[]; children?: ReactNode;
  jolts?: [frame: number, power: number][];
  start?: number; end?: number;
};

export const Shot = ({scene, art, keys, children, jolts = [], start = 0, end = Infinity}: ShotProps) => {
  const f = useCurrentFrame();
  if (f < start || f >= end) return null;
  const times = keys.map((k) => k[0]);
  const value = (i: number) => interpolate(f, times, keys.map((k) => k[i] ?? 0), clamp);
  let kick = 0;
  for (const [t, power] of jolts) {
    if (f >= t) kick += power * Math.exp((t - f) / 7) * Math.cos((f - t) * 1.67);
  }
  const zoom = value(1) + Math.abs(kick) * 0.002;
  const angle = value(4) + kick * 0.029;
  // Constrain the inverse-projected corners even on a shake or a tilted shot.
  const radians = Math.abs(angle) * Math.PI / 180;
  const limitX = (960 * (zoom - 1) - 540 * radians - 2) / zoom;
  const limitY = (540 * (zoom - 1) - 960 * radians - 2) / zoom;
  const bound = (v: number, max: number) => Math.sign(v) * Math.max(0, Math.min(Math.abs(v), max));
  const x = bound(960 - value(2) * 2.5 + kick * 0.65, limitX);
  const y = bound(540 - value(3) * 2.5 - kick, limitY);
  const matte = mattes[art];
  const src = staticFile(`scenes/${art}.png`);
  const pathId = `near-${scene}-${art}-${start}`;
  const depth = progress(f, start, times.at(-1)! - start);
  return (
    <AbsoluteFill style={{transform: `rotate(${angle}deg) scale(${zoom}) translate(${x}px, ${y}px)`}}>
      <Img data-plate={scene} data-artwork={art} name={art} src={src}
        style={{position: "absolute", width: 1920, height: 1080}}/>
      {matte && <>
        <svg width={0} height={0} style={{position: "absolute"}}>
          <defs><clipPath id={pathId}><path d={matte.path} transform="scale(2.5)"/></clipPath></defs>
        </svg>
        <Img src={src} name="Foreground" style={{
          position: "absolute", width: 1920, height: 1080, clipPath: `url(#${pathId})`,
          transformOrigin: matte.origin, scale: 1.002 + depth * 0.016 + 0.006 * (zoom - 1),
        }}/>
      </>}
      {children}
    </AbsoluteFill>
  );
};

const flakes = Array.from({length: 116}, (_, i) => ({
  x: random(5600 + i) * 2500, y: random(784 + i) * 1240,
  z: random(350 + i), phase: random(462 + i) * 6.28,
  speed: 0.7 + random(222 + i) * 0.5, size: 0.6 + random(1230 + i) * 1.7,
}));

type AirProps = {wind?: number; warm?: boolean; speed?: number; hold?: number; reverse?: number};
export const Air = ({wind = 0.5, warm = false, speed = 1, hold, reverse}: AirProps) => {
  const frame = useCurrentFrame();
  const t = Math.min(frame, hold ?? Infinity);
  const time = t * speed;
  const fall = reverse === undefined ? time : time - 1.95 * Math.max(0, t - reverse) * speed;
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse 76% 83% at 50% 44%, transparent 43%, rgba(0,10,26,.22) 83%, rgba(0,8,23,.52) 100%)"}}>
      <svg width={1920} height={1080}>
        <defs>
          <radialGradient id="snow"><stop stopColor="#f4fdff"/><stop offset="1" stopColor="#ebfaff" stopOpacity="0"/></radialGradient>
        </defs>
        {flakes.map(({x, y, z, phase, speed: s, size}, i) => {
          const near = 1 / (1.12 - 0.96 * z);
          const dx = wind * time * near * s + 16 * near * Math.sin(phase + 0.034 * time);
          const dy = 1.23 * fall * near * s;
          const px = ((x + dx) % 2500 + 2500) % 2500 - 290;
          const py = ((y + dy) % 1240 + 1240) % 1240 - 80;
          const outOfFocus = near > 3.7;
          const r = near * size * (outOfFocus ? 1.9 : 1);
          return <ellipse key={i} cx={px} cy={py} rx={r} ry={r * (1 + 0.14 * speed)}
            transform={`rotate(${-wind * 13} ${px} ${py})`}
            fill={outOfFocus ? "url(#snow)" : warm && i % 3 === 0 ? "#ffdb82" : "#e9fbff"}
            opacity={0.46 + 0.24 * Math.sin(phase + 0.044 * time)}/>;
        })}
      </svg>
    </AbsoluteFill>
  );
};

type LightProps = {x: number; y: number; radius: number; strength?: number; warm?: boolean};
export const Glow = ({x, y, radius, strength = 1, warm}: LightProps) => (
  <div style={{position: "absolute", left: x - radius, top: y - radius, width: 2 * radius,
    height: 2 * radius, opacity: strength, mixBlendMode: "screen",
    background: `radial-gradient(closest-side, #fffef8 1%, ${warm ? "#ffc155d8" : "#8deaffcc"} 16%, ${warm ? "#ff831f5a" : "#37a3e759"} 43%, transparent)`}}/>
);

export const Glint = ({x, y, radius, strength = 1, warm}: LightProps) => (
  <>
    <Glow x={x} y={y} radius={radius * 1.4} strength={strength} warm={warm}/>
    <svg width={radius * 3} height={radius * 2} viewBox="-150 -100 300 200"
      style={{position: "absolute", left: x - 1.5 * radius, top: y - radius, opacity: strength}}>
      <path fill={warm ? "#fffac8" : "#edfeff"} d="M0 -96 Q4 -7 12 -6 L148 0 L12 6 Q4 7 0 96 Q-4 7 -12 6 L-148 0 L-12 -6 Q-4 -7 0 -96"/>
    </svg>
  </>
);
