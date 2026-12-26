import {seq, noise} from '../timeline';
import {tr, Linear, paint} from './Ink';

// Outlines use a common baseline at y=0. No installed fonts or font loading involved.
export const glyphs = {
  one: 'M14-135 Q4-127 6-115 C8-101 18-95 29-99 L37-103 V-39 H23 C7-39 0-31 0-19 Q0 0 23 0 H82 Q101 0 101-20 C101-35 94-40 84-40 H81 V-137 C81-158 72-166 55-166 Q46-167 36-158 Z',
  A: 'M2-27 Q-3-13 8-4 C19 5 40 3 47-16 L51-29 H100 L105-15 C112 6 134 3 143-4 Q154-12 149-28 L108-137 Q100-165 76-165 Q52-165 43-138 Z M63-67 L73-103 Q75-111 78-103 L89-67 Z',
  a: 'M68-95 C78-110 94-102 94-86 V-16 Q94 1 78 1 Q69 1 65-8 C57 0 48 3 38 3 C14 3 0-20 0-49 C0-84 18-103 41-103 Q57-103 68-95 Z M65-50 C65-65 58-74 47-74 C35-74 30-63 30-50 Q30-26 47-26 C59-26 65-35 65-50 Z',
  n: 'M0-85 Q1-101 16-101 Q28-101 31-90 C39-101 53-106 67-101 Q92-94 92-61 V-15 C92 6 60 7 60-15 V-57 Q60-74 47-74 Q32-74 32-53 V-15 C32 7 0 7 0-15 Z',
  i: 'M1-82 C1-105 37-105 37-82 V-16 C37 7 1 7 1-16 Z M0-135 C0-161 38-161 38-135 C38-110 0-110 0-135Z',
  m: 'M0-86 Q1-101 15-101 Q28-101 30-91 C39-105 64-110 76-90 Q85-104 104-103 C128-103 141-90 141-62 V-14 C141 6 110 6 110-14 V-57 Q110-74 99-74 C91-74 86-68 86-55 V-14 C86 7 55 7 55-14 V-57 Q55-74 44-74 C35-74 31-66 31-55 V-14 C31 6 0 6 0-14 Z',
  t: 'M15-100 V-119 C15-141 48-141 48-119 V-100 H60 C80-100 80-72 60-72 H48 V-42 Q48-28 61-28 C78-28 81-3 64 1 Q14 9 15-41 V-72 Q0-72 0-86 Q0-99 15-100 Z',
  o: 'M0-50 C0-82 19-103 48-103 C77-103 95-83 95-50 C95-18 77 3 48 3 C19 3 0-18 0-50Z M31-50 Q31-25 48-25 C62-25 65-39 65-50 Q65-75 48-75 Q31-75 31-50Z',
  e: 'M32-39 C34-25 51-23 64-28 Q85-40 91-26 C99-7 70 3 50 3 C18 3 0-17 0-49 Q0-101 50-103 C79-103 98-84 98-57 Q98-39 81-39Z M31-60 H66 Q65-77 49-77 Q34-77 31-60Z',
  l: 'M2-132 C2-155 36-155 36-131 V-44 Q36-31 43-28 C56-24 54 0 39 2 Q0 4 2-38Z',
};

export const TypeDefs=()=><defs>
  {Object.entries(glyphs).map(([k,d])=><path key={k} id={'letter-'+k} d={d} fillRule="evenodd" clipRule="evenodd"/>)}
  <Linear id="snowBase" colors={[[0,'#fcffff'],[.29,'#eefbff'],[.77,'#daeeff'],[1,'#96d8ff']]}/>
  <Linear id="iceSide" colors={['#bdfaff','#39bfeb','#337dc8','#2568af']}/>
  <Linear id="topSnow" colors={[[0,'#ffffff'],[.64,'#f6fdff'],[1,'#cef0ff']]}/>
  <Linear id="textCream" colors={[[0,'#ffffff'],[.16,'#f6feff'],[.47,'#fffef8'],
    [.75,'#effaff'],[.92,'#d9f3ff'],[1,'#aedffa']]}/>
  <Linear id="frostSide" colors={['#b3efff','#66b5e7','#3684c0']}/>
  <Linear id="rimeLight" colors={[[0,'#b4e8ff',.4],[.19,'white',.7],[.62,'#ebfcff',0],[1,'white',0]]}/>
  <Linear id="brass" colors={[[0,'#fffec2'],[.12,'#ffdf59'],[.285,'#fffca1'],[.37,'#fffeda'],[.46,'#ffdf4e'],
    [.56,'#f59e0a'],[.62,'#e97a03'],[.72,'#ffc018'],[.87,'#ffe757'],[.968,'#ffbf16'],[1,'#fff190']]}/>
  <Linear id="goldWall" colors={[[0,'#ffe556'],[.23,'#ffb70a'],[.63,'#e16005'],[.83,'#a73a13'],[1,'#e7690d']]}/>
  <Linear id="reflection" colors={[[0,'#fff8c5',0],[.36,'#fffcb0',.18],[.5,'#fffece',.9],[.64,'#fffadd',.23],[1,'white',0]]} x2={1} y2={0}/>
  <Linear id="ruby" colors={[[0,'#ff7080'],[.19,'#ff3143'],[.52,'#e3102d'],[.89,'#af0424'],[1,'#670d2a']]}/>
  <Linear id="redSilk" colors={[[0,'#870e25'],[.32,'#ea0b22'],[.5,'#ff4a38'],[.75,'#fe1f28'],[1,'#a7051c']]} x2={1} y2={.15}/>
  <pattern id="grain" patternUnits="userSpaceOnUse" width="57" height="49">
    {seq(36).map(i=><circle key={i} cx={noise(i,88)*57} cy={noise(i,68)*49} r={.26+noise(i,37)*1.21}
      fill={i%3?'#fff':'#8ac9f2'} opacity={i%3?.73:.41}/>)}
  </pattern>
</defs>;

export const Glyph=({name,metal=false,powder=false}:{name:keyof typeof glyphs;metal?:boolean;powder?:boolean})=>{
  const href='#letter-'+name;
  const side=metal?paint('goldWall'):powder?paint('iceSide'):paint('frostSide');
  const face=paint(metal?'brass':powder?'snowBase':'textCream');
  const inset=metal?'#ffbe17':powder?'#9cdfff':'#b2ecff';
  const line=metal?'#fff29e':powder?'#e6fbff':'#f4ffff';
  const depth=powder?9:metal?7:5;
  return <g strokeLinejoin="round" strokeLinecap="round">
    <use href={href} transform={tr(0,depth+3.3)} fill="#0d2355" stroke={metal?'#6a2436':'#102b5f'} strokeWidth="7" opacity=".67"/>
    <use href={href} transform={tr(0,depth)} fill={side} stroke={side} strokeWidth="5.2"/>
    <use href={href} transform={tr(0,depth*.48)} fill={side} stroke={side} strokeWidth="5.1"/>
    <use href={href} stroke={inset} strokeWidth="4.3" fill={face}/>
    <use href={href} transform={tr(0,-1.7)} fill={face} stroke={line} strokeWidth={metal?2.2:2}/>
    {powder&&<use href={href} fill={paint('grain')}/>}
    {!metal&&!powder&&<>
      <use href={href} fill={paint('rimeLight')}/>
      <use href={href} fill={paint('grain')} opacity=".32"/>
    </>}
  </g>;
};
