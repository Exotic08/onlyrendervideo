import {AbsoluteFill, useCurrentFrame} from "remotion";
import {enter, Glint, Glow, progress} from "./Stage";

// Sample a travelling wave along the free edge, with the hoist fixed to the pole.
export const Flag = ({catching = false}: {catching?: boolean}) => {
  const f = useCurrentFrame();
  const lift = enter(f, catching ? 101 : 0, catching ? 68 : 31);
  const wave = (x: number) => (x / 1050) ** 0.68 *
    (55 * Math.sin(0.009 * x - f * 0.114) + 19 * Math.sin(0.016 * x - f * 0.148));
  const hem = (y: number, back: boolean, length: number) => Array.from({length: 49}, (_, i) => {
    const x = 48 + length * (back ? 1 - i/48 : i/48);
    return `${x},${y + wave(x)}`;
  }).join(" ");
  const cloth = (inset: number) => `M${hem(80 + inset,false,1070-inset*2)} L920 ${291+wave(920)} L${hem(502-inset,true,1070-inset*2)}Z`;
  const top = catching ? 1170 - lift * 540 : 546 - lift * 313;
  return (
    <div style={{position: "absolute", left: catching ? 60 : 319, top,
      width: 1200, height: 1200, transformOrigin: "4% 42%",
      transform: catching ? "perspective(1400px) rotateX(58deg) rotateZ(-5deg) scale(1.8)" :
        `perspective(2000px) rotateY(${-9 + Math.sin(f / 32) * 5}deg) rotateZ(${-9 + 3 * Math.cos(f / 28)}deg)`}}>
      <svg width={1200} height={1200} style={{position: "absolute"}}>
        <defs>
          <linearGradient id="silk" x1="0" y1="1" x2=".15" y2="0">
            <stop stopColor="#701827"/><stop offset=".42" stopColor="#b32730"/>
            <stop offset="1" stopColor="#ed5d43"/>
          </linearGradient>
          <linearGradient id="folds" x1="0" x2="1">
            {Array.from({length: 26}, (_, i) => {
              const tilt = (wave(i*43 + 31) - wave(i*43))/42;
              return <stop key={i} offset={i/25} stopColor={tilt > 0 ? "#410823" : "#ffbd6f"} stopOpacity={Math.abs(tilt) * 0.69}/>;
            })}
          </linearGradient>
          <linearGradient id="pole"><stop stopColor="#6d381a"/><stop offset=".34" stopColor="#ffebad"/>
            <stop offset=".9" stopColor="#995528"/><stop offset="1" stopColor="#3a1a11"/></linearGradient>
        </defs>
        <rect x="24" y="52" width="28" height="1148" rx="14" fill="url(#pole)"/>
        <path d="M38 0L63 43 38 75 13 43Z" fill="#ffdf91" stroke="#98591d" strokeWidth="4"/>
        <path d={cloth(0)} fill="url(#silk)" stroke="#6a1623" strokeWidth="6"/>
        <path d={cloth(13)} fill="none" stroke="#ffd988" strokeWidth="4"/>
        <path d={cloth(23)} fill="none" stroke="#ffc579" strokeWidth="1.5"/>
        <g transform={`translate(210 ${290+wave(210)}) rotate(${wave(230)*0.25})`} fill="#ffdf8f">
          <path d="M0 -106L14 -26 54 -53 27 -13 96 0 27 13 54 53 13 26 0 106 -13 26 -54 53 -27 13 -96 0 -27 -13 -54 -53 -14 -26Z"/>
          <circle r={68} fill="none" stroke="#ffdf8f" strokeWidth="3"/>
        </g>
        <path d={cloth(0)} fill="url(#folds)"/>
      </svg>
      {!catching && <div data-safe="flag" data-lines="1" style={{position: "absolute", left: 339,
        top: 154 + wave(540), width: 490, color: "#fff0bd", font: "italic 700 210px/252px Lora",
        rotate: `${(wave(760)-wave(350))*0.11}deg`, textShadow: "0 5px 0 #9a3926, 0 8px 9px #4e142b91"}}>11A1</div>}
    </div>
  );
};

// Each beam starts at a different point in the crowd and converges on the king.
export const Aurora = () => {
  const f = useCurrentFrame();
  const light = enter(f,0,53);
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: "absolute", mixBlendMode: "screen"}}>
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#4ff1e9" stopOpacity="0"/><stop offset=".65" stopColor="#7afbda" stopOpacity=".38"/>
          <stop offset=".88" stopColor="#b6fc97" stopOpacity=".66"/><stop offset="1" stopColor="#ffd6d7" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0,1,2].map((layer) => {
        const h = (x: number) => 224 + layer * 52 + 74 * Math.sin(x/179 + layer + f/34)
          + 36 * Math.sin(x/106 + f/42) - Math.abs(x-960) * 0.09;
        const ribbon = Array.from({length: 65},(_,i) => `L${i*30} ${h(i*30)}`).join("");
        return <path key={layer} d={`M0 -185${ribbon}V-185Z`} fill="url(#sky)" opacity={light * 0.73}/>;
      })}
      {Array.from({length: 37}, (_, i) => {
        const t = progress(f, i * 0.9, 79);
        const x = 136 + i * 46;
        return <path key={i} d={`M${x} ${647 + 71 * Math.sin(i)} Q${x + Math.sin(i * 1.4) * 300} ${112+i*7} 960 300`}
          fill="none" stroke={["#fff5ab","#fdbe68","#fffde9"][i%3]} strokeWidth={2 + i%4}
          pathLength="1" strokeDasharray=".32 1.68" strokeDashoffset={0.32-1.32*t}
          strokeLinecap="round" opacity={t === 0 || t === 1 ? 0 : 0.76}/>;
      })}
    </svg>
    <Glow x={960} y={655} radius={450} strength={0.47 + 0.17 * Math.cos(f/11)} warm/>
    <Glint x={955} y={315} radius={120 + 220 * enter(f,90,20)}
      strength={0.24 + 0.21 * Math.sin(f/16) + 0.52 * enter(f,187,41)} warm/>
  </AbsoluteFill>;
};
