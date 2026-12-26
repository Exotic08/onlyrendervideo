import type {CSSProperties} from 'react';
import type {Student, Teacher, StudentAppearance} from '../types';
import {Signature} from './Signature';

type Model = Omit<StudentAppearance, 'prop'> & {
  prop?: string;
  hairColor?: string;
  gender: Student['gender'];
  variant: number;
};
const ink = '#142442',
  rim = '#e3f7ff';
const tones = ['#211b2d', '#382231', '#40271f', '#17223a', '#43282d'];
const shine = 'M0-24 4-5 23 0 4 5 0 24-4 5-23 0-4-5Z';
const wave = (f: number, center: number, span: number) => Math.max(0, 1 - Math.abs(f - center) / span);
export const Hair = ({
  kind,
  hair,
  back,
  sway,
  tie,
}: {
  kind: string;
  hair: string;
  back: boolean;
  sway: number;
  tie: string;
}) => {
  const long = /long|shoulder|half_up|bob|teacher/.test(kind);
  const curl = /curly|wavy|soft/.test(kind);
  const spikes = /spiky|tech|messy|short_cool/.test(kind);
  const side = /side|neat|sleek|teacher|half_up/.test(kind);
  const length =
    kind === 'bob_cute'
      ? 303
      : kind === 'shoulder_straight'
        ? 369
        : kind === 'teacher_bun_soft'
          ? 337
          : kind === 'long_sleek'
            ? 462
            : 420;
  if (back)
    return (
      <g fill={hair} stroke={ink} strokeWidth="4" strokeLinejoin="round">
        {long && (
          <path
            d={`M113 179 Q106 234 ${91 + sway} ${length - 44} Q154 ${length + 27} 239 ${length - 13} Q339 ${length + 23} ${402 + sway} ${length - 24} L385 170Z`}
          />
        )}
        {curl &&
          long &&
          [-1, 1].map((s) => (
            <path
              key={s}
              transform={`translate(250 0) scale(${s} 1)`}
              d={`M124 202Q190 261 152 311T${165 + sway} 392Q99 393 106 332T124 202`}
            />
          ))}
        {kind === 'ponytail' && (
          <g transform={`rotate(${sway} 347 126)`}>
            <path d="M340 118C401 24 481 151 435 232Q395 294 448 319Q339 344 361 229T340 118Z" />
            <ellipse cx="361" cy="126" rx="19" ry="31" fill={tie} />
          </g>
        )}
        {kind === 'teacher_bun_soft' && (
          <>
            <ellipse cx="254" cy="65" rx="67" ry="51" />
            <path d="M199 61Q249 30 310 64" fill="none" stroke="#ffe6a4" strokeWidth="11" />
          </>
        )}
        {kind === 'twin_buns' &&
          [136, 364].map((x) => (
            <g key={x}>
              <circle cx={x} cy="94" r="60" />
              <path d={`M${x - 44} 118q47-68 90 0`} stroke={tie} strokeWidth="13" fill="none" />
            </g>
          ))}
        {kind === 'half_up' && <path d="M141 80Q171-21 250 54Q343-14 352 87Z" />}
      </g>
    );
  return (
    <g fill={hair} stroke={ink} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M115 217 Q77 112 146 72Q250 1 355 72Q420 116 385 219L358 157Q253 76 143 156Z" />
      {spikes && (
        <path
          transform={
            kind === 'tech_messy'
              ? 'translate(-5 4) skewX(5)'
              : kind === 'wild_spiky'
                ? 'translate(500 0) scale(-1 1)'
                : undefined
          }
          d={
            kind === 'hero_spiky'
              ? 'M106 147 80 83 148 101 139 44 208 76 249 16 278 80 355 35 341 99 399 84 383 158Z'
              : 'M107 143 80 87 145 100 126 41 198 72 207 26 242 67 316 18 315 72 376 48 352 113 406 101 376 160Z'
          }
        />
      )}
      {kind === 'curly_fun' &&
        Array.from({length: 7}, (_, i) => (
          <circle
            key={i}
            cx={132 + i * 39}
            cy={121 - 45 * Math.sin(i * 0.52)}
            r={39 + (i % 3) * 3}
            stroke="none"
          />
        ))}
      <path
        stroke="none"
        d={
          side
            ? 'M109 207Q91 97 223 66T385 214Q317 168 301 117Q267 170 178 176L207 149Q162 167 146 163Z'
            : spikes
              ? 'M105 191 128 112 193 75 318 88 384 129 386 208 342 144 325 160 305 128 254 170 258 130 183 172 197 142 151 164 145 143Z'
              : 'M107 205Q106 84 244 73Q378 75 389 209L351 148Q342 165 307 167Q284 164 261 135Q225 171 173 164L151 146Z'
        }
      />
      {long &&
        [-1, 1].map((s) => (
          <path
            key={s}
            stroke="none"
            transform={`translate(250 0) scale(${s} 1)`}
            d={
              kind === 'bob_cute'
                ? 'M121 128Q170 187 142 290L114 310Q131 267 103 144Z'
                : 'M118 111Q153 174 119 284Q115 191 98 134Z'
            }
          />
        ))}
      <path
        d={side ? 'M145 131Q204 129 256 79M181 141Q218 136 238 119' : 'M146 118Q172 89 202 85M215 83L232 80'}
        fill="none"
        stroke="#fee8ca"
        strokeWidth="9"
        opacity=".19"
        strokeLinecap="round"
      />
      {kind === 'long_soft' || kind === 'half_up' || kind === 'long_wavy' ? (
        <g transform="translate(362 144)">
          <path d={shine} fill={tie} stroke="#ffecba" strokeWidth="3" />
          <circle r="5" fill="#fff" />
        </g>
      ) : null}
    </g>
  );
};
const Figure = ({m, f, style}: {m: Model; f: number; style?: CSSProperties}) => {
  const v = m.variant,
    kind = m.hairStyle,
    hair = m.hairColor ?? tones[v % tones.length],
    female = m.gender === 'female';
  const teacher = !m.prop,
    smile = /fun|wild|twin_buns/.test(kind),
    determined = /spiky|tech|neat/.test(kind) || m.mask;
  const blink = wave(f, teacher ? 52 : 31 + (v % 13), 2.1),
    glint = Math.max(wave(f, 23, 4), wave(f, 48, 4));
  const rise = Math.sin(0.16 * f + v) * 3,
    wind = 11 * Math.sin(f * 0.26 + v);
  const power = wave(f, 16, 7),
    pose = teacher ? 3 : smile ? 1 : determined ? 2 : v % 4;
  const tilt = (teacher ? -4 : pose === 1 ? 6 : pose === 2 ? -3 : 0) + 1.35 * Math.sin(f * 0.11 + v);
  const hp = {kind, hair, sway: wind * 0.45, tie: m.scarfColor};
  const arm = (side: number) => {
    const raised = side === -1;
    const angle = raised
      ? m.glasses
        ? 13 + 112 * Math.pow(glint, 1.3)
        : pose === 1
          ? 113 + 9 * Math.sin(f * 0.46)
          : pose === 2
            ? 49 + 24 * power
            : pose === 3
              ? 65 + 8 * Math.sin(0.18 * f)
              : 9
      : 36 + 6 * Math.sin(0.16 * f);
    return (
      <g transform={`translate(${250 + side * 79} 379) scale(${side} 1) rotate(${-angle})`}>
        <path
          d="M-23 6C-24-33 30-36 39 3L57 94 0 110Z"
          stroke={ink}
          fill={m.coatColor}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M-18 12L7 90 35 84" fill="none" stroke="#051337" strokeWidth="13" opacity=".18" />
        <path
          d="M7 114Q0 151 29 154Q68 157 64 109Q66 91 45 91Q27 77 7 114"
          fill={teacher ? '#ffcead' : m.prop === 'heavy_gloves' ? '#ad2645' : '#233858'}
          stroke={ink}
          strokeWidth="5"
        />
        <path d="M-4 91 57 78 64 105 2 119Z" fill={rim} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
        <path d="M9 97 50 88" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <svg
      viewBox="0 0 500 680"
      width="100%"
      height="100%"
      style={{
        position: 'absolute',
        left: 1040,
        top: 95,
        width: 700,
        height: 900,
        overflow: 'visible',
        transformOrigin: '50% 95%',
        zIndex: 1,
        ...style,
      }}
    >
      <defs>
        <linearGradient id="roll-coat" x2=".9" y2="1">
          <stop stopColor="#fff" stopOpacity=".35" />
          <stop offset=".48" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#03172e" stopOpacity=".34" />
        </linearGradient>
        <radialGradient id="prop-glow">
          <stop stopColor="#fff" />
          <stop offset=".56" stopColor="#62ebff" stopOpacity=".52" />
          <stop offset="1" stopColor="#62ebff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="roll-shadow">
          <stop stopColor="#12335d" stopOpacity=".63" />
          <stop offset="1" stopColor="#164778" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="250" cy="638" rx="186" ry="29" fill="url(#roll-shadow)" />
      <g transform={`translate(250 636) scale(1 ${m.heightScale}) translate(-250 -636)`}>
        {[-1, 1].map((side) => (
          <g
            key={side}
            transform={`translate(250 0) scale(${side} 1) rotate(${pose === 2 ? -6 : -2} 40 520)`}
          >
            <path d="M8 514H75L78 609H13Z" fill="#314562" stroke={ink} strokeWidth="6" />
            <path
              d="M18 579H74L88 592 103 612 99 632Q60 642 9 630Z"
              fill={ink}
              stroke={rim}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M18 618H95M25 594H64"
              fill="none"
              stroke="#7d9ebd"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
        ))}
        <g transform={`translate(0 ${rise})`}>
          <Hair {...hp} back />
          <path
            d="M155 354Q250 303 345 354L363 522Q250 558 137 522Z"
            fill={m.coatColor}
            stroke={ink}
            strokeWidth="7"
          />
          <path d="M155 354Q250 303 345 354L363 522Q250 558 137 522Z" fill="url(#roll-coat)" />
          <path d="M141 514Q250 547 359 514M250 396V528" stroke={rim} strokeWidth="12" fill="none" />
          <path
            d="M160 479 194 463M306 463 340 479"
            stroke={ink}
            strokeWidth="8"
            opacity=".5"
            strokeLinecap="round"
          />
          {[417, 452, 487].map((y) => (
            <circle key={y} cx="250" cy={y} r="8" fill="#ffc841" stroke="#835021" strokeWidth="2.5" />
          ))}
          <path
            d={`M312 367Q362 407 390 ${449 + wind}L${416 + wind} 498 360 519Q350 445 289 395Z`}
            fill={m.scarfColor}
            stroke={ink}
            strokeWidth="5"
          />
          <path d={`M358 492L${403 + wind} 475`} stroke="#fff7cb" strokeWidth="9" />
          {arm(1)}
          {arm(-1)}
          <g
            transform={`translate(250 335) scale(1 ${1 / Math.pow(m.heightScale, 0.48)}) rotate(${tilt}) translate(-250 -335)`}
          >
            {[119, 381].map((x) => (
              <ellipse key={x} cx={x} cy="221" rx="25" ry="32" fill="#f2a27e" stroke={ink} strokeWidth="5" />
            ))}
            <path
              d="M119 193Q119 70 250 68Q381 70 381 193L370 252Q354 327 250 343Q146 327 130 252Z"
              fill="#ffd5b9"
              stroke={ink}
              strokeWidth="5"
            />
            <path d="M134 235Q163 365 307 321Q181 380 134 235" fill="#f09c82" opacity=".72" />
            <Hair {...hp} back={false} />
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${250 + s * 54} 216) scale(${s} 1)`}>
                <ellipse cx="33" cy="40" rx="19" ry="9" fill="#ef6680" opacity=".42" />
                <path
                  d={determined ? 'M-26-32Q4-39 24-49' : 'M-22-39Q0-51 23-41'}
                  fill="none"
                  stroke={hair}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <g transform={`scale(1 ${Math.max(0.06, 1 - blink - (smile ? 0.93 * power : 0))})`}>
                  <ellipse rx="30" ry="34" fill="#fff" />
                  <ellipse
                    rx="20"
                    ry="28"
                    cy="2"
                    cx={-3 + 2 * Math.sin(0.1 * f)}
                    fill={['#316489', '#80412c', '#18565c', '#453b77'][v % 4]}
                  />
                  <ellipse rx="12" ry="21" cy="-2" cx="-3" fill="#13213a" />
                  <circle r="7.5" cx="-10" cy="-11" fill="#fff" />
                  <circle r="4" cx="5" cy="14" fill="#aff6ff" />
                  <path
                    d="M-28-10Q-11-42 26-25L32-19"
                    fill="none"
                    stroke={hair}
                    strokeWidth={female ? 8 : 5}
                    strokeLinecap="round"
                  />
                  {female && <path d="M18-26L38-33 28-18Z" fill={hair} />}
                </g>
              </g>
            ))}
            {m.mask ? (
              <g fill="none" stroke="#edffff" strokeWidth="5">
                <path d="M163 260 127 234M337 260 373 234" />
                <path
                  d="M158 258Q250 240 342 258L325 300Q251 349 175 300Z"
                  stroke={ink}
                  strokeWidth="4"
                  fill="#49bcdf"
                />
                <path d="M176 269Q250 286 324 269M181 284Q250 305 319 284" />
              </g>
            ) : smile ? (
              <>
                <path
                  d="M214 277Q246 285 286 277Q250 342 214 277Z"
                  fill="#9d3143"
                  stroke="#772b38"
                  strokeWidth="4"
                />
                <path d="M236 299Q250 293 264 299" stroke="#f78b89" strokeWidth="8" />
              </>
            ) : (
              <path
                d={determined ? 'M228 282Q254 294 275 273' : 'M222 278Q250 303 278 278'}
                fill="none"
                stroke="#963f46"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
            {m.glasses && (
              <g transform={`translate(0 ${-4 * glint})`} stroke={ink} strokeWidth="7" fill="none">
                {[154, 260].map((x) => (
                  <g key={x}>
                    <rect x={x} y="184" width="86" height="65" rx={v % 2 ? 18 : 28} />
                    <path
                      d={`M${x + 12} 215l19-23h14l-30 36Z`}
                      stroke="none"
                      fill="#fff"
                      opacity={0.22 + 0.69 * glint}
                    />
                  </g>
                ))}
                <path d="M240 209Q250 202 260 209M154 208 135 196M346 208 365 196" />
                <path
                  d={shine}
                  fill="#fff"
                  stroke="#a8efff"
                  strokeWidth="2"
                  transform={`translate(${300 + 38 * glint} 190) scale(${glint * 1.35})`}
                />
              </g>
            )}
          </g>
          <path
            d="M152 337Q251 366 348 337L340 389Q250 420 160 389Z"
            fill={m.scarfColor}
            stroke={ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M163 351Q250 380 338 350" fill="none" stroke="#fff" strokeWidth="7" opacity=".49" />
          <path d="M165 382Q248 407 337 378" fill="none" stroke="#25173d" strokeWidth="6" opacity=".17" />
          {m.prop && <Signature f={f} name={m.prop} />}
        </g>
      </g>
    </svg>
  );
};
export const ChibiCharacter = ({
  student,
  localFrame,
  style,
}: {
  student: Student;
  localFrame: number;
  style?: CSSProperties;
}) => (
  <Figure
    m={{...student.appearance, variant: student.stt, gender: student.gender}}
    f={localFrame}
    style={style}
  />
);
export const TeacherMai = ({
  teacher,
  localFrame,
  style,
}: {
  teacher: Teacher;
  localFrame: number;
  style?: CSSProperties;
}) => (
  <Figure
    m={{
      ...teacher.appearance,
      variant: 39,
      gender: teacher.gender,
      mask: false,
      coatColor: teacher.appearance.outfitColor,
    }}
    f={localFrame}
    style={style}
  />
);
