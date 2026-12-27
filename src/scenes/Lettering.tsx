import {useEffect, useState} from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useDelayRender} from "remotion";
import type {Caption} from "@remotion/captions";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/lora/700.css";
import "@fontsource/lora/700-italic.css";
import "@fontsource/lora/400-italic.css";
import beats from "../data/beats.json";
import roster from "../data/class11a1.json";
import {clamp, enter, Glint} from "./Stage";

const gold = "#ffe5a4";
const sans = '"Be Vietnam Pro", sans-serif';
const serif = 'Lora, serif';

// Load the Latin and Vietnamese subsets even when a worker starts mid-scene.
export const FilmFonts = () => {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender("Vietnamese display and credit faces"));
  useEffect(() => {
    const faces = ['400 36px "Be Vietnam Pro"', '700 36px "Be Vietnam Pro"',
      "italic 400 18px Lora", "italic 700 48px Lora", "700 48px Lora"];
    Promise.all(faces.map(async (font) => {
      const loaded = await document.fonts.load(font, "Lớp 11A1 · Đình Lập · Băng Vương");
      if (!loaded.length) throw new Error("Font unavailable " + font);
    })).then(() => continueRender(handle)).catch(cancelRender);
  }, [handle, cancelRender, continueRender]);
  return null;
};

type Cue = Caption & {scene: string; first: number; last: number};
const cues: Cue[] = beats.scenes.flatMap((scene) => scene.lineTimestamps.map((line) => ({
  text: line.text, startMs: line.startSeconds * 1000, endMs: line.endSeconds * 1000,
  confidence: null, timestampMs: null, first: line.startFrame, last: line.endFrameExclusive,
  scene: scene.id,
})));

export const Captions = () => {
  const frame = useCurrentFrame();
  const cue = cues.find((item) => frame >= item.first && frame < item.last);
  if (!cue) return null;
  const photo = cue.scene === "S16";
  const answer = cue.text === "“Có!”" || cue.text === "“11A1!”" || cue.text === "“Cô Mai!”";
  const age = frame - cue.first;
  const opacity = Math.min((age + 1) / (cue.scene === "S14" ? 1 : 4), (cue.last - frame) / 5, 1);
  const size = photo ? (answer ? 49 : 32) : answer ? 94 : 43;
  return (
    <AbsoluteFill style={{opacity, alignItems: "center", justifyContent: photo ? "flex-start" : "flex-end",
      paddingTop: photo ? 136 : 0, paddingBottom: photo ? 0 : 75,
      background: photo
        ? "radial-gradient(ellipse 600px 120px at 50% 17%, #041324e0, transparent)"
        : "linear-gradient(transparent 68%, #020c1950 77%, #020c19ca 100%)"}}>
      <div data-safe="caption" data-lines="2" style={{
        width: answer ? 640 : photo ? 850 : 1510, textAlign: "center", textWrap: "balance",
        color: answer ? "#ffebb8" : "#fffdf4", fontFamily: answer ? serif : sans,
        fontWeight: 700, fontSize: size, fontStyle: answer ? "italic" : "normal",
        lineHeight: 1.35, letterSpacing: answer ? "0.02em" : "0.005em",
        WebkitTextStroke: "4px #071625d9", paintOrder: "stroke fill",
        textShadow: "0 3px 2px #020d1b, 0 0 10px #020d1b, 0 2px 18px #020d1b",
        scale: answer ? 1 + 0.16 * (1 - enter(age, 0, 9)) : 1,
        translate: `0 ${(1 - enter(age, 0, 6)) * 6}px`,
      }}>{cue.text.replace("sáng, tìm thấy bốn", "sáng, tìm\u00a0thấy\u00a0bốn").replace("Đình Lập", "Đình\u00a0Lập")}</div>
    </AbsoluteFill>
  );
};

const ornament = "M0 24 H232 L241 19 L250 24 L241 29 L232 24 M254 24 L280 22 L288 11 L296 22 L322 24 L296 26 L288 37 L280 26 Z M326 24 L335 19 L344 24 L335 29 Z M344 24 H576";

export const Title = () => {
  const f = useCurrentFrame();
  if (f < 157) return null;
  const show = enter(f, 157, 28);
  const gleam = interpolate(f, [198, 268], [-30, 130], clamp);
  return (
    <AbsoluteFill style={{opacity: show, background: "radial-gradient(ellipse at 50% 50%, #061a2dda 10%, #07183096 51%, #0d325227 85%)"}}>
      <div style={{position: "absolute", top: 279, width: "100%", textAlign: "center",
        scale: 0.96 + show * 0.08 - (f - 157) * 0.00038, color: gold}}>
        <div data-safe="title" data-lines="1" style={{margin: "auto", width: 1020,
          letterSpacing: 15, font: `700 78px/112px ${serif}`, textShadow: "0 3px 10px #010f22",
          opacity: enter(f, 158, 22)}}>
          ĐẠI CHIẾN
        </div>
        <div data-safe="title" data-lines="1" style={{
          margin: "0 auto", width: 1410, font: `italic 700 164px/230px ${serif}`,
          whiteSpace: "nowrap", letterSpacing: 1, color: "transparent", paddingRight: 28,
          backgroundImage: `linear-gradient(108deg, transparent ${gleam - 9}%, #fffff9 ${gleam}%, transparent ${gleam + 9}%), linear-gradient(#87cfe7 8%, white 28%, #f7fffe 58%, #94d9f0 77%, #c3eff4 82%)`,
          backgroundClip: "text", WebkitTextStroke: "1.5px #e3ffff",
          filter: "drop-shadow(0 5px 0 #205376) drop-shadow(0 8px 6px #000c1c)",
          opacity: enter(f, 166, 16), translate: `0 ${32 * (1 - enter(f,166,25))}px`,
        }}>BĂNG VƯƠNG</div>
        <svg width={740} height={57} viewBox="0 0 576 48" style={{display: "block", margin: "0 auto", scale: `${enter(f,173,35)} 1`}}>
          <path d={ornament} stroke={gold} fill={gold} strokeWidth="1.15" />
        </svg>
        <div data-safe="dedication" data-lines="1" style={{margin: "8px auto", width: 1080,
          font: `700 30px/54px ${sans}`, letterSpacing: 9, textShadow: "0 2px 6px #051021",
          opacity: enter(f,185,26)}}>GIÁNG SINH 11A1 · ĐÌNH LẬP</div>
      </div>
      <Glint x={960} y={646} radius={67} strength={enter(f,178,20) * 0.8} warm />
    </AbsoluteFill>
  );
};

// An open, angled banner lets the action continue beside each team.
const marks = [
  "M0 -46 L10 -21 L6 10 H18 V16 H5 L3 32 H-3 L-5 16 H-18 V10 H-6 L-10 -21 Z M-12 1 L-29 -22 L-26 1 L-15 8 M12 1 L29 -22 L26 1 L15 8",
  "M0 -34 Q10 -22 30 -22 L27 5 Q22 22 0 34 Q-22 22 -27 5 L-30 -22 Q-10 -22 0 -34 Z M0 -22 L6 -3 L20 0 L6 3 L0 21 L-6 3 L-20 0 L-6 -3 Z",
  "M0 29 L-9 10 L-28 3 L-41 -24 L-8 -11 L0 1 L8 -11 L41 -24 L28 3 L9 10 Z M-37 -16 L-12 -3 M37 -16 L12 -3 M0 -34 L6 -21 L0 -9 L-6 -21 Z",
  "M-23 -28 H23 M-23 28 H23 M-19 -23 Q-19 -4 0 0 Q19 4 19 23 H-19 Q-19 4 0 0 Q19 -4 19 -23 Z M-15 -17 H15 M-11 18 L0 10 L11 18 Z",
];

export const Squad = ({id, right = false}: {id: 1 | 2 | 3 | 4; right?: boolean}) => {
  const f = useCurrentFrame();
  const squad = roster.squads[id - 1];
  const tint = ["#ffb769", "#80eaff", "#acaaff", "#ffe097"][id - 1];
  const fade = enter(f, 0, 15) * (1 - enter(f, 139, 16));
  if (f >= 155) return null;
  const dx = (right ? 1 : -1) * (1 - fade) * 14;
  return (
    <div style={{position: "absolute", top: 0, bottom: 0, width: 943,
      left: right ? 977 : 0, opacity: fade, translate: `${dx}px 0`,
      }}>
      <svg width={943} height={1080} style={{position: "absolute", scale: right ? "-1 1" : "1"}}>
        <defs>
          <linearGradient id="ink" x2="20%" y2="100%">
            <stop stopColor="#041425" stopOpacity=".99"/>
            <stop offset=".76" stopColor="#061626" stopOpacity=".9"/>
            <stop offset="1" stopColor="#05182c" stopOpacity=".44"/>
          </linearGradient>
        </defs>
        <path d="M0 0H922L729 708L0 859Z" fill="url(#ink)" />
        <path d="M921 0L729 708L0 859M799 508L740 718L226 823" fill="none" stroke={tint} strokeWidth="2.5"/>
        <path d="M0 0H870L856 44L0 66Z M772 598L742 711L590 733L730 705Z" fill={tint} opacity=".34"/>
        <path d="M775 636L802 550L758 737L413 804L744 724Z" fill={gold}/>
      </svg>
      <div style={{position: "absolute", top: 108, left: right ? 193 : 116, width: 640}}>
        <svg width={128} height={128} viewBox="-64 -64 128 128" style={{position: "absolute", top: -15}}>
          <g stroke={tint} fill="none">
            <path d="M0 -61 L53 0 L0 61 L-53 0 Z M0 -52 L44 0 L0 52 L-44 0 Z" strokeWidth="1.4"/>
            <path d={marks[id - 1]} fill={tint} fillOpacity=".34" strokeWidth="2.5"/>
          </g>
        </svg>
        <div data-safe="squad" data-lines="1" style={{marginLeft: 149, color: tint,
          letterSpacing: 9, font: `700 38px/90px ${sans}`}}>{squad.name.toUpperCase()}</div>
        <div data-safe="squad-title" data-lines="1" style={{color: "#fff8e7", marginTop: 25,
          font: `italic 700 49px/78px ${serif}`, letterSpacing: 0.2}}>{squad.title}</div>
        <div style={{height: 2, background: `linear-gradient(90deg,${tint}, transparent)`,
          margin: "14px 0 24px", width: `${enter(f, 4, 23) * 100}%`}}/>
        <div style={{display: "grid", gridTemplateRows: "repeat(5, 53px)", gridAutoFlow: "column",
          gridTemplateColumns: "320px 320px"}}>
          {squad.members.map((member, index) => {
            const reveal = enter(f, 7 + (index % 5) * 3, 13);
            return <div key={member.id} data-safe="fighter" data-lines="1" style={{
              whiteSpace: "nowrap", font: `400 25px/50px ${sans}`, color: "#f4f8fd",
              opacity: reveal, translate: `0 ${(1 - reveal) * 9}px`,
            }}>{member.name}</div>;
          })}
        </div>
      </div>
    </div>
  );
};
