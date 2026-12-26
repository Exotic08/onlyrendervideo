import {AbsoluteFill, spring} from 'remotion';
import type {Student, Teacher, Team} from '../types';
import {rollFont, fit} from './RollFonts';
import {project} from '../data';
import type {CSSProperties, ReactNode} from 'react';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (x: number) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const pop = (f: number, frames = 18) =>
  spring({
    frame: Math.max(0, f),
    fps: project.fps,
    durationInFrames: frames,
    config: {damping: 14, stiffness: 175, mass: 0.82},
  });
const seq = (n: number) => String(n).padStart(2, '0');
const twinkle = 'M0-14 3-3 14 0 3 3 0 14-3 3-14 0-3-3Z';
const frameClip = 'polygon(34px 0,100% 0,100% calc(100% - 39px),calc(100% - 39px) 100%,0 100%,0 34px)';
const textBase: CSSProperties = {
  fontFamily: rollFont,
  whiteSpace: 'nowrap',
  lineHeight: 1.3,
  color: '#f7fbff',
  fontWeight: 800,
};
const flake = (x: number, y: number, r: number, color: string, angle: number) => (
  <g
    transform={`translate(${x} ${y}) rotate(${angle}) scale(${r / 60})`}
    stroke={color}
    fill="none"
    strokeWidth="4.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path
        key={a}
        d="M0 0V-57M-14-41 0-29 14-41M-9-50 0-42 9-50M-16-9 0-19 16-9"
        transform={`rotate(${a})`}
      />
    ))}
  </g>
);
const Panel = ({
  color,
  accent,
  children,
  style,
  f,
}: {
  color: string;
  accent: string;
  children: ReactNode;
  style: CSSProperties;
  f: number;
}) => (
  <div
    style={{
      ...textBase,
      position: 'absolute',
      zIndex: 5,
      filter: 'drop-shadow(0 21px 18px #03133565)',
      ...style,
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        clipPath: frameClip,
        background: `linear-gradient(120deg,${accent}, #e9ffff, ${color} 57%, ${accent})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 3,
          clipPath: frameClip,
          background: `radial-gradient(ellipse at 100% -15%,${color}55,transparent 66%),linear-gradient(135deg,#102b52,#061b3b 70%,#0a2849)`,
        }}
      >
        <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
          <g opacity=".064">{flake(759, 240, 228, accent, 12 + f * 0.15)}</g>
          <path d="M0 58 55 0H85L0 92Z" fill={accent} />
          <path d="M0 107 108 0" stroke={color} strokeWidth="4" />
          <path d="M0 0H18V600H0Z" fill={color} opacity=".46" />
        </svg>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: 9,
            background: `linear-gradient(90deg,${accent},${color} 42%,transparent 89%)`,
          }}
        />
      </div>
    </div>
    {children}
  </div>
);
export const OpeningTitleCard = ({frame: f}: {frame: number}) => {
  const reveal = pop(f - 2, 25),
    exit = ease((f - 78) / 12);
  return (
    <AbsoluteFill
      style={{
        ...textBase,
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse,#071939aa,transparent 84%)',
      }}
    >
      <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 94}, (_, i) => {
          const p = ease((f - (i % 13)) / 34),
            a = i * 2.394 + 3.7 * p + f * 0.015,
            r = 65 + ((i * 83) % 395) + p * 642;
          return (
            <g key={i} opacity={(1 - p) * 0.86}>
              <path
                transform={`translate(${960 + Math.cos(a) * r} ${522 + Math.sin(a) * r * 0.57}) rotate(${i * 35 + f * 5}) scale(${0.45 + (i % 5) * 0.22})`}
                d={twinkle}
                fill={i % 7 ? '#edfeff' : '#fff296'}
              />
            </g>
          );
        })}
        <g opacity={ease(f / 19) * (1 - exit)}>
          {flake(960, 246, 62, '#fff0ab', f * 0.21)}
          <path d="M657 247H860M1060 247H1263" stroke="#ffd35b" strokeWidth="4" />
          {[635, 1285, 880, 1040].map((x) => (
            <path key={x} transform={`translate(${x} 247)`} d={twinkle} fill="#fff3a4" />
          ))}
        </g>
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 305,
          textAlign: 'center',
          textShadow: '0 6px 0 #124684,0 12px 28px #03214d',
          opacity: ease(f / 10) * (1 - exit),
          transform: `translateY(${63 * (1 - reveal) - 55 * exit}px) scale(${0.74 + 0.26 * reveal})`,
        }}
      >
        <div style={{fontWeight: 900, fontSize: 117, letterSpacing: 1}}>ĐỘI HÌNH 11A1 —</div>
        <div
          style={{
            fontWeight: 900,
            color: '#ffe381',
            fontSize: 76,
            letterSpacing: 1.4,
            opacity: ease((f - 5) / 12),
            transform: `scale(${0.87 + 0.13 * pop(f - 6, 21)})`,
          }}
        >
          37 CHIẾN BINH GIÁNG SINH
        </div>
        <div
          style={{
            display: 'inline-block',
            background: 'linear-gradient(#e94254,#af1430)',
            boxShadow: '0 6px 0 #70182d,0 10px 18px #051b45aa',
            border: '3px solid #ffda6d',
            borderRadius: 13,
            marginTop: 35,
            padding: '14px 45px',
            fontSize: 34,
            color: '#fff9df',
            fontWeight: 800,
            textShadow: '0 3px 4px #5b1528',
            opacity: ease((f - 10) / 11),
            transform: `scale(${0.76 + 0.24 * pop(f - 10)})`,
          }}
        >
          Sẵn sàng cho chiến dịch 00:00
        </div>
      </div>
    </AbsoluteFill>
  );
};
const titleOf = (team: Team) => team.name.replace(/^Tổ\s*\d+\s*[—–-]\s*/, '');
const accentFor = (team: Team) =>
  team.teamId === 3 ? '#ddbaff' : team.teamId === 2 ? '#83e4ff' : team.accentColor;
export const TeamBanner = ({team, frame: f}: {team: Team; frame: number}) => {
  const intro = pop(f, 16),
    out = ease((f - 52) / 8),
    accent = accentFor(team);
  return (
    <Panel
      f={f}
      color={team.themeColor}
      accent={team.accentColor}
      style={{
        left: 285,
        top: 316,
        width: 1350,
        height: 448,
        opacity: ease(f / 5) * (1 - out),
        transform: `translateY(${(1 - intro) * 75 - 54 * out}px) scale(${0.9 + 0.1 * intro})`,
      }}
    >
      <svg width="260" height="310" style={{position: 'absolute', left: 47, top: 59}}>
        <path
          d="M130 9 239 68V211L130 291 21 211V68Z"
          fill={team.themeColor}
          fillOpacity=".2"
          stroke={accent}
          strokeWidth="5"
        />
        <path
          d="M130 24 224 77V204L130 271 36 204V77Z"
          fill="#051a39"
          stroke={team.themeColor}
          strokeWidth="3"
        />
        {flake(130, 85, 37, accent, f * 0.85)}
        <text x="130" y="208" textAnchor="middle" fontWeight="900" fontSize="97" fill="#fff">
          {seq(team.teamId)}
        </text>
      </svg>
      <div style={{position: 'absolute', top: 64, left: 343, width: 940}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
          <span style={{fontSize: 27, color: accent, letterSpacing: 3}}>{team.codeName}</span>
          <span style={{height: 2, flex: 1, background: team.accentColor}} />
          <span
            style={{fontSize: 24, background: accent, color: '#061b3a', padding: '8px 18px', borderRadius: 8}}
          >
            {team.memberCount} CHIẾN BINH
          </span>
        </div>
        <div style={{marginTop: 29, fontSize: fit(team.name, 65, 935), fontWeight: 900}}>{team.name}</div>
        <div style={{marginTop: 33, fontSize: 21, letterSpacing: 4, color: accent}}>NHIỆM VỤ</div>
        <div style={{marginTop: 13, fontSize: fit(team.mission, 30, 940, 700), fontWeight: 700}}>
          {team.mission}
        </div>
      </div>
    </Panel>
  );
};
export const AnimeInfoCard = ({
  student,
  team,
  globalIndex,
  frame: f,
}: {
  student: Student;
  team: Team;
  globalIndex: number;
  frame: number;
}) => {
  const p = pop(f - 15, 11),
    accent = accentFor(team),
    exit = ease((f - 54) / 7);
  const width = 768;
  return (
    <Panel
      color={team.themeColor}
      accent={team.accentColor}
      f={f}
      style={{
        left: 90,
        top: 258,
        width: 875,
        height: 526,
        transform: `translateX(${-50 * (1 - p) - 92 * exit}px) translateY(${10 * (1 - p)}px)`,
        opacity: 1 - exit,
      }}
    >
      <div style={{position: 'absolute', left: 57, top: 54, width}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 19, fontSize: 28, height: 56}}>
          <span
            style={{
              background: accent,
              color: '#071938',
              padding: '8px 18px',
              borderRadius: 8,
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            TỔ {team.teamId}
          </span>
          <span style={{fontSize: fit(titleOf(team), 29, 485, 800)}}>{titleOf(team)}</span>
          <span style={{marginLeft: 'auto', fontSize: 28, color: accent, fontVariantNumeric: 'tabular-nums'}}>
            {seq(globalIndex)}
            <span style={{fontSize: 23, color: '#b3deff'}}>/{project.totalStudents}</span>
          </span>
        </div>
        <div style={{height: 2, marginTop: 25, background: `linear-gradient(90deg,${accent}cc,#a3d7ff22)`}} />
        <div
          style={{
            height: 91,
            display: 'flex',
            alignItems: 'center',
            marginTop: 23,
            fontSize: fit(student.fullName, 53, width, 800),
          }}
        >
          {student.fullName}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: 101,
            fontSize: fit(student.battleRole, 59, width),
            fontWeight: 900,
            color: accent,
            textShadow: '0 4px 6px #011534',
          }}
        >
          {student.battleRole}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 38,
            height: 55,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 15,
              color: '#daefff',
              fontWeight: 700,
              fontSize: fit(student.entranceAnimation.name, 31, 547, 700),
            }}
          >
            <svg width="37" height="37" viewBox="-18 -18 36 36">
              <path d={twinkle} fill={accent} transform={`rotate(${f * 2.2})`} />
            </svg>
            {student.entranceAnimation.name}
          </div>
          <div
            style={{
              padding: '7px 24px',
              fontSize: 26,
              borderRadius: 30,
              border: `2px solid ${student.gender === 'female' ? '#ffacca' : '#7bdffa'}`,
              background: student.gender === 'female' ? '#6c2d55' : '#154471',
            }}
          >
            {student.genderLabel}
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 23,
          left: 55,
          height: 4,
          width: (width * globalIndex) / project.totalStudents,
          borderRadius: 10,
          background: accent,
        }}
      />
    </Panel>
  );
};
export const TeacherFinaleCard = ({teacher, frame: f}: {teacher: Teacher; frame: number}) => {
  const p = pop(f - 2, 24);
  return (
    <Panel
      f={f}
      color="#cc6c30"
      accent="#ffdd85"
      style={{
        left: 98,
        top: 300,
        width: 867,
        height: 460,
        opacity: ease((f - 2) / 15),
        transform: `translateY(${(1 - p) * 50}px)`,
      }}
    >
      <div style={{position: 'absolute', top: 55, left: 58}}>
        <div style={{fontSize: 25, color: '#ffe598', letterSpacing: 4}}>
          {teacher.entranceAnimation.name.toLocaleUpperCase('vi')}
        </div>
        <div style={{fontWeight: 900, fontSize: 76, marginTop: 24, color: '#fff9e8'}}>
          {teacher.displayName}
        </div>
        <div style={{fontWeight: 900, fontSize: 60, color: '#ffd66b', marginTop: 10}}>
          {teacher.battleRole}
        </div>
        <div style={{fontSize: 34, fontWeight: 700, marginTop: 24}}>{teacher.role}</div>
      </div>
    </Panel>
  );
};
const branches = Array.from({length: 4}, (_, i) => {
  const path = [[0, 0]];
  for (let j = 1; j <= 10; j++) {
    const [x, y] = path[j - 1];
    path.push([x + 41 + 29 * Math.sin(i * 24 + j * 7.5), y + 32 + 26 * Math.cos(j * 11 + i * 4)]);
  }
  return path;
});
export const FreezeCliffhangerOverlay = ({frame: f}: {frame: number}) => {
  const ice = ease(f / 24);
  return (
    <AbsoluteFill
      style={{
        zIndex: 20,
        pointerEvents: 'none',
        background: `radial-gradient(ellipse,rgba(72,194,249,${0.12 * ice}) 18%,rgba(39,157,233,${0.43 * ice}) 56%,rgba(186,249,255,${0.97 * ice}) 96%)`,
      }}
    >
      <svg width="1920" height="1080">
        {branches.map((pts, i) => {
          const draw = ease((f - (i % 3)) / 23);
          return (
            <g
              key={i}
              transform={`translate(${(i % 2) * 1920} ${i > 1 ? 1080 : 0}) scale(${i % 2 ? -1 : 1} ${i > 1 ? -1 : 1})`}
              fill="none"
              stroke="#eaffff"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              {[14, 4].map((w) => (
                <polyline
                  key={w}
                  points={pts.map((p) => p.join(',')).join(' ')}
                  pathLength="1"
                  strokeDasharray={`${draw} 2`}
                  strokeWidth={w}
                  opacity={w > 5 ? 0.29 : 1}
                />
              ))}
              {pts.slice(1, 10).map(([x, y], j) => {
                const k = ease((f - 2 * j - 3) / 11),
                  dir = j % 2 === 0 ? 1 : -1;
                return (
                  <g
                    key={j}
                    transform={`translate(${x} ${y}) rotate(${dir * 60 + Math.sin(j * 34 + i) * 18}) scale(${k})`}
                    opacity={k}
                  >
                    <path d="M0 0 49 27 68 19 96 51 139 61M49 27 48 67 67 90M96 51 126 41" strokeWidth="3" />
                    <path d="M0 0 30 22 49 27 21 20Z" fill="#fff" fillOpacity=".59" />
                    {j % 3 === 0 && flake(65, 19, 14 + j, '#ddfbff', j * 15)}
                  </g>
                );
              })}
              {Array.from({length: 15}, (_, j) => (
                <path
                  key={j}
                  d={`M${j * 59} 0l${43 + 11 * Math.cos(j)} ${(56 + 41 * Math.sin(j * 23 + i)) * ice} 16 -110Z`}
                  fill="#e7fbff"
                  opacity={ice * 0.38}
                  strokeWidth="1.2"
                />
              ))}
            </g>
          );
        })}
      </svg>
      <AbsoluteFill style={{background: '#b7f8ff', opacity: 0.84 * (1 - ease(f / 7)) + 0.09 * ice}} />
    </AbsoluteFill>
  );
};
