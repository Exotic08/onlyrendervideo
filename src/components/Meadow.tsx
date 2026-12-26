import {noise,seq,mix} from '../timeline';
import {tr,turn,paint,tint,Linear} from './Ink';

export const MeadowDefs=({cold,frost}:{cold:number;frost:number})=>{
  const c=(a:string,b:string)=>tint(a,b,cold);
  const g=(a:string,b:string)=>tint(a,b,frost);
  return <defs>
    <Linear id="backHill" colors={[g('#c0e66b','#deeffc'),c('#6cc68a','#789dbd')]}/>
    <Linear id="midHill" colors={[g('#c9ec5d','#e9f6ff'),c('#6dc557','#8fbad2')]}/>
    <Linear id="field" colors={[g('#cfed5c','#effaff'),g('#94d642','#a9d1ed'),g('#46ad53','#67a7c3')]}/>
    <Linear id="nearHill" colors={[g('#92d73e','#d6edfa'),g('#289955','#8cbadb')]}/>
    <Linear id="road" colors={[g('#fff4c4','#e1f4ff'),g('#ffcf76','#b1cce7'),g('#f4b663','#91b8cf')]}/>
    <Linear id="bark" colors={[c('#be6d37','#775c64'),c('#763e2c','#443b54')]} x2={.9} y2={.2}/>
    <Linear id="leaves" colors={[g('#d0ee54','#f3fbff'),g('#87ce36','#acdbed'),c('#249859','#407e9b')]}/>
    <Linear id="leafShadow" colors={[c('#68c239','#5daabd'),c('#0c7655','#25518b')]}/>
    <Linear id="smallLeaf" colors={[g('#bae33e','#e6f6ff'),c('#389a38','#5690ae')]}/>
    <path id="canopy" d="M-146 17C-162-23-144-60-111-65 C-116-88-88-116-60-107 C-35-163 43-158 71-105 Q117-114 119-60 C156-49 175-3 149 22 Q157 70 103 74 C78 119 26 116 0 91 C-32 127-97 117-112 77 Q-151 68-146 17Z"/>
    <g id="canopyLit">
      <use href="#canopy" fill={paint('leafShadow')}/>
      <use href="#canopy" fill={paint('leaves')} transform={tr(-5,-20,.97,.895)}/>
      <path d="M-111-63 Q-103-101-61-102 Q-34-161 21-138 Q57-126 59-105 Q6-133-21-89 Q-36-103-56-77 Q-83-85-111-63 M-146-6 Q-145-46-110-53 Q-111-34-122-32Z" fill={g('#e2f873','#ffffff')} opacity=".77"/>
      <path d="M-129 37 Q-89 72-47 42 Q-30 69 28 47 Q60 64 80 35 Q121 51 155 4 Q148 61 107 56 Q85 104 24 72 Q-25 102-75 67 Q-105 71-129 37Z" fill={c('#268443','#3677a7')} opacity=".35"/>
      {seq(37).map(i=>{
        const a=noise(i,22)*Math.PI*2,r=Math.sqrt(noise(i,35));
        return <path key={i} transform={tr(129*r*Math.cos(a),-23+104*r*Math.sin(a),.44+noise(i,34)*.73)+turn(-42+noise(i,21)*91)}
          d="M-10 1Q-5-12 11-6Q9 6-10 1Z" fill={i%3?g('#e5ff67','#ffffff'):c('#29884b','#548aab')} opacity={.48}/>;
      })}
      <path d="M-123-69 Q-112-121-66-111 Q-37-171 34-143 Q64-129 74-108 Q114-110 122-70 Q93-92 62-74 Q39-124 2-85 Q-33-105-45-72 Q-73-91-86-69 Q-107-82-123-69Z" fill="#fff" opacity={frost}/>
    </g>
    <g id="blade">
      <path d="M0 0Q-2-16-21-24Q-7-24 1-11Q3-34 20-39Q8-27 7-12Q17-23 28-19Q15-15 8 0Z"/>
    </g>
    <g id="shrub">
      <path d="M-122 1 Q-131-36-89-37 C-102-77-54-86-38-73 C-21-123 61-107 58-59 Q100-74 103-34 Q130-38 131-7 Q112 9 31 3 Q-43 8-122 1" fill={paint('leafShadow')}/>
      <path d="M-100-14 Q-129-24-88-39 Q-91-70-51-73 Q-53-53-38-52 Q-11-129 43-79 Q31-76 22-53 Q-3-70-17-44Q-48-58-48-30 Q-89-58-100-14Z" fill={paint('smallLeaf')}/>
      {seq(15).map(i=><ellipse key={i} rx="9" ry="4" fill={g('#c4eb56','#d7fbff')} opacity=".53"
        transform={tr(-91+noise(i,3)*180,-11-noise(i,8)*37)+turn(-65+noise(i,9)*118)}/>)}
    </g>
    <g id="flower">
      <path d="M0 0Q-1-19 2-43 M0-9Q-19-12-15-23Q-6-22 0-9 M0-18Q9-33 16-30Q19-21 0-18" stroke={c('#287c47','#346389')} fill={c('#3c9a42','#618bb2')} strokeWidth="3"/>
      <g transform={tr(2,-43)}>
        {seq(7).map(i=><ellipse key={i} cy="-9.5" rx="5" ry="8.7" transform={turn(i*360/7)} fill="currentColor"/>)}
        <circle r="7.25" fill="#f59a26"/><circle cy="-2" r="5.8" fill="#ffdb28"/>
      </g>
    </g>
  </defs>;
};

export const Linden=({x,y,s,f,cold,index}:{x:number;y:number;s:number;f:number;cold:number;index:number})=>{
  const mirror=index%2?1:-1;
  // Undo the drawing's mirror for the wind. Both sides bend downwind.
  const phase=f*.107-x*.0039+index*.42;
  const wave=(lag:number)=>1.83*Math.sin(phase-lag)+.66*Math.sin(phase*1.75-lag)+
    cold*(11.6+3.7*Math.sin(f*.196-x*.002-lag)+2.2*Math.sin(f*.38-lag));
  const bend=mirror*wave(0);
  const crown=mirror*wave(.46);
  return <g transform={tr(x,y,s*mirror,s)}>
    <ellipse rx="233" ry="38" cx={-15} cy="4" fill={paint('shade')} opacity=".4"/>
    <ellipse rx="171" ry="15" cx={-24} cy="3" fill="#156659" opacity=".21"/>
    <g transform={turn(bend*.43)}>
      <use href="#canopyLit" transform={tr(-108+crown*1.04,-224,.69,.65)+turn(-18+crown)}/>
      <use href="#canopyLit" transform={tr(100+bend*.97,-248,.71,.78)+turn(24+mirror*wave(.31))}/>
      <path d="M-63 6Q-28-13-31-94Q-32-156-71-178Q-104-201-139-215Q-93-210-88-206Q-105-240-99-258Q-94-223-67-203Q-34-182-27-174L-20-289H16L11-191Q58-214 66-276L84-269Q71-215 57-194Q99-198 141-242 Q122-202 86-185Q30-162 26-118 Q17-68 36-15L67 5Q20 0 12 3L-21 9Z" fill={paint('bark')}/>
      <path d="M-32-175Q-14-123-18-78Q-17-44-30-20 M21-165Q30-186 62-194" fill="none" stroke="#f8a156" strokeWidth="6" strokeLinecap="round" opacity=".61"/>
      <path d="M-8-126 Q-21-69-6-72 Q6-81-8-126 M12-83Q15-33 25-20" stroke="#733a32" strokeWidth="4" fill="none" opacity=".54"/>
      <g transform={turn(crown,-4,-241)}>
        <use href="#canopyLit" transform={tr(-31,-347,1.04,.95)+turn(mirror*wave(.78)*.38)}/>
        <use href="#canopyLit" transform={tr(68,-323,.72,.77)+turn(mirror*wave(.88)*.53)}/>
        <use href="#canopyLit" transform={tr(-49,-249,.575,.49)}/>
      </g>
    </g>
    <use href="#shrub" transform={tr(122,1,.6)}/>
    <use href="#shrub" transform={tr(-86,12,.46)}/>
  </g>;
};

export const Grass=({f,frost,near=false}:{f:number;frost:number;near?:boolean})=>{
  const flowers=['#fffdf5','#fff8cc','#ff633f','#ffbb23','#fffdf7','#ff8751'];
  return <g opacity={1-.92*frost}>
    {seq(near?115:159).map(i=>{
      const x=noise(i,11)*2010-45;
      const y=near?940+150*noise(i,14):737+168*noise(i,13);
      if(near?Math.abs(x-964)<290:(x>736&&x<1230))return null;
      const size=near?mix(.39,1.26,(y-940)/153):.2+noise(i,17)*.29;
      const gust=f*.159-x*.008+y*.016;
      const angle=9*Math.sin(gust)+4*Math.sin(f*.225+i)+noise(i,75)*23-11+
        frost*(31+9*Math.sin(gust));
      return <g key={i} transform={tr(x,y,size)+turn(angle)}>
        {i%3?<use href="#blade" fill={i%2?'#238441':'#d8f765'} opacity={.42+.24*noise(i,32)}/>:
          <use href="#flower" color={flowers[Math.floor(noise(i,23)*6)]}/>}
      </g>;
    })}
    {near?[[125,1058,1.37],[182,1037,1.04],[257,1060,.97],[407,992,.76],[584,1044,1.04],[1402,1007,.95],[1530,1049,1.25],[1636,993,.85],[1758,1064,1.35],[1806,1039,1.18]].map(([x,y,s],i)=>
      <use key={x} href="#flower" color={flowers[i%6]} transform={tr(x,y,s)+
        turn(12*Math.sin(f*.143-x*.008)+4*Math.sin(f*.201+i)+frost*33)}/>):null}
  </g>;
};
