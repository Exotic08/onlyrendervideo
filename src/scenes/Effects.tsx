import {AbsoluteFill, random, useCurrentFrame} from "remotion";
import {Cutout, enter, Glint, Glow, progress} from "./Stage";

type Point = {at: number; x: number; y: number};
type FlashProps = {at: number; color?: string; opacity?: number; length?: number};
export const Flash = ({at, color = "#ecfbff", opacity = 0.45, length = 10}: FlashProps) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f >= length) return null;
  return <AbsoluteFill style={{backgroundColor: color, opacity: opacity * (1 - enter(f, 0, length))}}/>;
};

const debris = Array.from({length: 54}, (_, i) => ({
  theta: 2 * Math.PI * ((i + random(i)) / 54), spin: 2 + random(10 + i) * 8,
  speed: 0.36 + random(50 + i), drag: 0.035 + random(i + 80) * 0.034,
  size: 0.3 + random(i + 110) ** 3 * 1.3, depth: random(i + 222),
}));

type BurstProps = Point & {power?: number; warm?: boolean; ice?: boolean};
export const Burst = ({at, x, y, power = 1, warm, ice}: BurstProps) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 64) return null;
  const expansion = enter(f, 0, 39);
  const tint = warm ? "#ffd589" : "#a1eaff";
  return <>
    {ice && f < 29 && <Cutout kind="ice" x={x} y={y} size={power * (190 + 1020 * expansion)}
      opacity={0.83 * (1 - progress(f, 4, 25))} angle={f * 0.73}/>}
    <svg width={1920} height={1080} style={{position: "absolute", overflow: "visible"}}>
      <g transform={`translate(${x} ${y})`}>
        <circle r={power * (22 + 805 * expansion)} stroke={tint} strokeWidth={14 - expansion * 13}
          fill="none" opacity={0.86 * (1 - expansion)} />
        {debris.map(({theta, speed, size, depth, drag, spin}, i) => {
          const p = 1 / (1.25 - depth * expansion * 0.88);
          const distance = 45 * power * speed * (1 - Math.exp(-drag * f)) / drag * p;
          const dx = Math.cos(theta) * distance;
          const dy = Math.sin(theta) * distance * 0.89 + f * f * 0.135 * p;
          return <g key={i} transform={`translate(${dx} ${dy}) rotate(${theta * 57.3 + (i % 2 ? -1 : 1) * (ice ? f * spin : 0)}) scale(${size * p * power})`}
            opacity={1 - progress(f, 6 + 26 * depth, 32)}>
            {ice && i % 3 !== 0 ? <>
              <path d="M-18 0L-4 -9 24 0 1 7Z" fill="#8acef8" stroke="#e9ffff" strokeWidth={1.3}/>
              <path d="M-18 0L24 0 -4 -9Z" fill="#efffff"/>
              <path d="M-18 0L7 0 1 7Z" fill="#4d87ac"/>
            </> : <path d="M-64 0L0 -2.4 12 0 0 2.4Z" fill={i % 3 ? tint : "#fff"}/>}
          </g>;
        })}
      </g>
    </svg>
    <Glow x={x} y={y} radius={power * 570} strength={0.69 * (1 - progress(f,1,16))} warm={warm}/>
    <Glint x={x} y={y} radius={power * 197} strength={1 - progress(f, 1, 12)} warm={warm}/>
  </>;
};

// Perspective lances can be run in reverse for the mirror shot.
export const Volley = ({at, x, y, reflect = false}: Point & {reflect?: boolean}) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 120) return null;
  return <svg width={1920} height={1080} style={{position: "absolute", overflow: "visible"}}>
    {debris.slice(0, 33).map(({depth, size, speed}, i) => {
      const age = progress(f, i * 2.6, 18 + 9 * speed);
      if (!age || age === 1) return null;
      const t = reflect ? age : 1 - age;
      const dx = -250 - depth * 1420;
      const dy = -850 + 840 * random(i + 35);
      const scale = (0.5 + t) * size;
      return <g key={i} opacity={Math.min(1, 8 * (1 - age), age * 8)}
        transform={`translate(${x + t * dx} ${y + t * dy + (i % 7 - 3) * 75}) rotate(${Math.atan2(dy,dx) * 57.3 + (reflect ? 0 : 180)}) scale(${scale})`}>
        <path d="M-370 0L-51 -11 102 0 -51 11Z" fill="#89e8ff" opacity=".38"/>
        <path d="M-63 0L-24 -12 105 0 -24 12Z" fill="#86d2ed" stroke="#f5ffff" strokeWidth="1.4"/>
        <path d="M-63 0L-24 -12 105 0Z" fill="#e8fbff"/>
      </g>;
    })}
  </svg>;
};

export const Echo = ({at, x, y, radius = 420}: Point & {radius?: number}) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f >= 55) return null;
  return <>
    <Glow x={x} y={y} radius={radius * 0.8} warm strength={1 - enter(f,0,42)}/>
    <svg width={1920} height={1080} style={{position: "absolute", overflow: "visible"}}>
      {[0,6].map((delay) => <circle key={delay} cx={x} cy={y}
        r={radius * enter(f, delay, 48)} fill="none" stroke="#ffebac" strokeWidth={3.8}
        opacity={f < delay ? 0 : 1 - progress(f, delay, 32)}/>)}
    </svg>
  </>;
};

export const Arc = ({d, at, span = 24, cold = false}: {d: string; at: number; span?: number; cold?: boolean}) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > span + 25) return null;
  return <svg width={1920} height={1080} style={{position: "absolute", overflow: "visible"}}
    opacity={1 - progress(f,span,25)}>
    {[23,7,2.5].map((w,i) => <path key={w} d={d} fill="none" strokeLinecap="round"
      stroke={i === 2 ? "#fff" : cold ? "#64deff" : "#ffc852"} opacity={[0.16,0.82,1][i]}
      strokeDasharray="1" pathLength="1" strokeDashoffset={1 - progress(f,0,span)} strokeWidth={w}/>)}
  </svg>;
};

export const Clock = ({x, y, radius, at, gear = false}: Point & {radius: number; gear?: boolean}) => {
  const f = useCurrentFrame() - at;
  const r = radius;
  if (f < 0) return null;
  return <svg width={1920} height={1080} style={{position: "absolute", overflow: "visible"}}
    opacity={enter(f, 0, 20) * 0.77}>
    <g transform={`translate(${x} ${y}) scale(${gear ? "0.89 1" : "1 1"}) rotate(${gear ? 68 * enter(f, 0, 75) : 0.18 * f})`} stroke="#ffdb8d" fill="none">
      {gear && <>
        <circle r={r * 0.34} strokeWidth="5"/>
        <circle r={r * 0.69} strokeWidth="2"/>
        {Array.from({length: 24}, (_, i) => <g key={i} transform={`rotate(${15*i})`}>
          <path d={`M-20 ${-r} l4 -26 h32 l4 26`} strokeWidth="4" fill="#ffc75c" fillOpacity=".35"/>
          {i % 4 === 0 && <path d={`M-18 ${-0.34*r} L-11 ${-0.69*r} H11 L18 ${-0.34*r} Z`} fill="#fff4af" fillOpacity=".34" strokeWidth="3"/>}
        </g>)}
      </>}
      <circle r={r * 1.03} strokeWidth="2"/>
      <circle r={r} strokeWidth="4"/>
      {Array.from({length: 60}, (_,i) => <path key={i}
        d={`M0 ${-r}v${i % 5 ? r * 0.05 : r * 0.13}`} transform={`rotate(${6*i})`}
        strokeWidth={i % 5 ? 2 : 5}/>)}
      <path d={`M0 ${-r * 1.08}L12 ${-r}L0 ${-r * 0.83}L-12 ${-r}Z`} fill="#fff7ce"/>
    </g>
  </svg>;
};

export const Firework = ({at, x, y, color}: Point & {color: string}) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 68) return null;
  return <>
    <Glow x={x} y={y} radius={190} warm strength={0.87 * (1 - enter(f,0,32))}/>
    <svg width={1920} height={1080} style={{position: "absolute"}}>
      {debris.map(({theta, speed}, i) => {
        const radius = speed * 154;
        const px = (t: number) => x + Math.cos(theta) * radius * enter(t,0,64);
        const py = (t: number) => y + Math.sin(theta) * radius * enter(t,0,64) + 0.027 * t ** 2;
        return <g key={i} opacity={(1 - progress(f, 15, 53)) * (0.82 + 0.18 * Math.cos(f * 0.64 + i))}>
          <path d={`M${px(f - 6)} ${py(f - 6)}Q${px(f-3)} ${py(f-3)} ${px(f)} ${py(f)}`}
            fill="none" stroke={color} strokeWidth={2.4}/>
          <circle cx={px(f)} cy={py(f)} r={2.7} fill="#fffae0"/>
        </g>;
      })}
    </svg>
  </>;
};
