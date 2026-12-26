import {students} from '../data';
import {tr,turn,starPath,Linear} from '../../components/Ink';
import {Actor,FrostKing,IceCrystalCage,TeacherMai} from './Cast';
import {Environment,Castle} from './Environments';
import {MovieCamera,between,mix,mod,noise,pop,pulse,ramp,range,seq} from './MovieCamera';
import {Beam,Bolt,Flash,Flare,Glow,Ring,Shards,Snow,SpeedLines,Vignette} from './VfxPrimitives';
import {SubtitleBar} from './MovieHUD';

type Time={f:number};
const tau=Math.PI*2;
const palette=['#ff783c','#ffdb45','#51bdff','#49ffb0'];
const rowBase=[0,10,19,28];
const teamLights=['warm','warm','skyblue','mint'];
const heart=(f:number)=>pulse(mod(f,30),0,5)+pulse(mod(f,30),30,5)+.51*pulse(mod(f,30),7,4);
const sparks=students.map((student,i)=>{
  const {team,stt:n,shortName:name}=student;
  const row=team-1, col=i-rowBase[row];
  const side=i<19?-1:1;
  // A tilted horseshoe. Equal arc lengths keep faces separate even at the two shoulders.
  const start=.208, stop=Math.PI-(side<0?0:.128);
  const arc=[0];
  const arcPoint=(a:number)=>[802*Math.sin(a),291*Math.cos(a)];
  for(let j=1;j<=400;j++){
    const [x,y]=arcPoint(mix(start,stop,j/400));
    const [u,v]=arcPoint(mix(start,stop,(j-1)/400));
    arc.push(arc[j-1]+Math.hypot(x-u,y-v));
  }
  const pos=(side<0?i:36-i)/(side<0?18:17);
  const a=mix(start,stop,arc.findIndex(d=>d>=pos*arc[400])/400);
  const [rx,ry]=arcPoint(a);
  return {i,n,row,col,name,side,a,rx:960+rx*side,ry:741-ry,
    color:palette[row],light:teamLights[row],
    x:960+(col-(row===0?4.5:4))*(row===0?165:187)+(row%2?19:-17),
    y:644+row*125+14*Math.sin(n*3.573),s:.261+.027*row};
});

const Eclipse=({f,x,y,s=1}:{f:number;x:number;y:number;s?:number})=>
  <g transform={tr(x,y,s)}>
    <Glow x={0} y={0} r={945} kind="violet" opacity={.75}/>
    {[1,-1].map((d,k)=><g key={d} transform={turn(f*d*(k?.53:1.14))}>
      {seq(11).map(i=><path key={i} transform={turn(i*360/11)}
        d={k?'M0-248Q480-373 880 32Q431-227 117-221Z':'M0-215C370-601 916-220 1300 120C753-162 427-408 26-174Z'}
        fill={k?(i%2?'#793374':'#070617'):(i%2?'#100823':'#26144b')} opacity={k?.52:.81}/>)}
    </g>)}
    <circle r="290" fill="#080316" stroke="#ff4983" strokeWidth="10"/>
    <circle r="308" fill="none" stroke="#fe89ba" strokeWidth="3.5" strokeDasharray="200 52 53 108" strokeDashoffset={-f*6}/>
    <circle r="272" fill="none" stroke="#6e1954" strokeWidth="20"/>
    {seq(7).map(i=>{
      const a=f*.029+i*tau/7;
      return <Flare key={i} x={Math.cos(a)*291} y={Math.sin(a)*291} r={20+10*Math.sin(f*.23+i)} kind="rose"/>;
    })}
  </g>;

// A match cut on the red of the eyes leads into the staff strike.
function Transformation({f}:Time){
  const close=between(f,63,156,22),storm=ramp(f,8,83),rise=ramp(f,0,64);
  const strike=ramp(f,221,241);
  const y=931-76*rise+104*strike+8*Math.cos(f*.098);
  const s=.84+.16*ramp(f,105,130);
  const forehead=y-540*s;
  return <>
    <MovieCamera f={f} x={960+80*(1-rise)} y={mix(537,forehead,close)}
       zoom={1.13+close*(1.15+1.24*ramp(f,85,120))+.12*ramp(f,171,235)}
       roll={-4*(1-rise)+1.7*Math.sin(f*.027)} hits={[[64,9],[119,19],[205,9]]}>
      <Environment f={f} storm={.4+.6*storm} drift={109*(1-rise)} clock={false} castle={1}/>
      <Flash opacity={.22+.45*storm} color="#030522"/>
      <g opacity={storm}>
        <Eclipse f={f} x={960} y={385} s={.55+.8*storm}/>
        {seq(6).map(i=>{
          const a=i*tau/6+f*.012;
          return <g key={i} opacity={.64*pulse(mod(f+10*i,38),17,13)}>
            <Bolt f={f+i*17} x={960+Math.cos(a)*230} y={427+Math.sin(a)*240}
              x2={960+Math.cos(a)*1320} y2={427+Math.sin(a)*1130} jitter={165} color={f<119?'#9db8ff':'#ff166d'} width={6}/>
          </g>;
        })}
      </g>
      <FrostKing f={f} x={960} y={y} phase={f<119?1:2} s={s} strike={strike}/>
      {f>=119&&f<156&&<g opacity={1-ramp(f,132,155)}>
        {[-1,1].map(side=><Flare key={side} x={960+side*63*s} y={y-(530-9*Math.sin(f*.12))*s} r={17} kind="rose"/>)}
      </g>}
      {f>170&&<g opacity={ramp(f,170,212)}>
        {seq(30).map(i=>{
          const p=mod(i*.3819+f*.023,1);
          const a=i*1.237+4*p;
          return <use key={i} href="#glint" fill="#ffaabb"
            transform={tr(1204+Math.cos(a)*560*(1-p),y-709+Math.sin(a)*523*(1-p),16*p)}/>;
        })}
        <Glow x={1204+42*strike} y={y-729+129*strike} r={160+ramp(f,195,233)*180} kind="rose"/>
      </g>}
    </MovieCamera>
    <Snow f={f} wind={-4.8} fall={1.67} opacity={.31+.32*storm}/>
    <SpeedLines f={f} opacity={.41*close+.52*strike} color="#ff71aa"/>
    <Flash opacity={.66*pulse(f,119,6)+.2*pulse(f,64,4)} color="#ffd4e5"/>
    <Vignette opacity={.66}/>
  </>;
}

function FallenClass({f}:Time){
  return <>{sparks.map(({n,i,x,y,s,light,row})=>{
    const impact=250+row*7+noise(i)*9;
    const fall=range(f,impact,impact+36+noise(n,55)*12);
    const arc=4*fall*(1-fall);
    const landing=f-impact-36-noise(n,55)*12;
    const heatAt=966+Math.abs(x-960)*.064+Math.abs(y-853)*.044;
    const heat=ramp(f,heatAt,heatAt+11);
    const stand=f-1050-(i%5)*2-row*3;
    const up=ramp(stand,0,15);
    const dx=x-960;
    const px=x-dx*.24*(1-fall)+Math.sin(i)*27*arc;
    const py=y-arc*(241+157*noise(n,446))-74*(1-fall)-27*pulse(landing,8,8)-41*pulse(stand,17,13);
    const seated=fall===1&&stand<6;
    const height=.98+.04*Math.cos(f*.076+i)-.22*pulse(landing,0,6)-.23*pulse(stand,4,6)+.14*pulse(stand,13,7);
    const facing=dx>0;
    return <g key={n}>
      {fall>0&&fall<1&&<ellipse cx={px} cy={y} rx={71-25*arc} ry={12} opacity=".24" fill="#080f31"/>}
      {heat>0&&<>
        <Glow x={x} y={y-65} r={195*heat} kind={up>.5?light:'warm'} opacity={.77}/>
        <Ring x={x} y={y} age={f-heatAt} sy={.39} radius={138} duration={26} color="#ffe38d"/>
      </>}
      <Actor n={n} x={px} y={py} f={f} s={s} flip={facing} squash={height}
        pose={fall===0?'guard':fall<1?'jump':seated?'down':'attack'}
        expression={fall===0||stand>4?'determined':heat>.5?'surprised':'hurt'}
        angle={Math.sign(dx)*(-51*arc+4*Math.sin(n)*Number(seated))} glint={pulse(stand,28,6)}/>
      {landing>=0&&landing<27&&<Shards x={x} y={y} age={landing} count={8} duration={21}
        radius={116} seed={n} color="#e1f8ff"/>}
      {heat>0&&<Flare x={x+27} y={y-32} r={25} opacity={pulse(f,heatAt+8,11)} kind="warm"/>}
    </g>;
  })}</>;
}

function Shockwave({f}:Time){
  const age=f-241, fallen=ramp(f,276,345);
  const close=ramp(f,465,497),beat=heart(f);
  const zoom=mix(1.36,1.01,ramp(f,240,291))+.05*fallen+.014*beat*fallen;
  const cx=mix(969,mix(460,1223,ramp(f,493,602)),close);
  const v=528+306*close;
  return <>
    <MovieCamera f={f} zoom={zoom+1.76*close} x={cx} y={v}
        hits={[[241,30],[300,16],[321,12],[450,6]]} roll={-3*(1-fallen)+2*close}>
      <Environment f={f} storm={1} clock={false} drift={-.22*(f-241)} castle={.9}/>
      <Flash color="#100b29" opacity={.32+.12*fallen}/>
      <Eclipse x={960} y={247} f={f} s={.91}/>
      <FrostKing x={960} y={633+14*Math.sin(f*.069)} f={f} phase={2} s={.68} strike={1-ramp(f,266,341)}/>
      <Ring x={1154} y={640} age={age} radius={2009} duration={86} color="#fc4275" sy={.43}/>
      <Ring x={1154} y={640} age={age-5} radius={1460} duration={75} color="#9bfaff" sy={.74}/>
      {age<70&&seq(8).map(i=><g key={i} opacity={1-ramp(age,19,62)}>
        <Bolt f={f} x={1154} y={640} x2={1154+(i%2?-1:1)*range(age,0,41)*1340}
          y2={565+Math.floor(i/2)*133} color="#ef3068" width={9} jitter={116}/>
      </g>)}
      <FallenClass f={f}/>
      <Shards age={age} x={1154} y={613} radius={1530} duration={72} count={122}/>
    </MovieCamera>
    <SpeedLines f={f} opacity={.76*(1-ramp(age,22,70))}/>
    <Snow f={f} wind={-4.8} fall={1.67} opacity={.53-.27*fallen}/>
    <Snow f={f*.8} wind={-1.27} fall={1.1} opacity={.73} count={66} seed={7}/>
    <Vignette opacity={.71+.29*fallen}/>
    <rect width={1920} height={1080} fill="url(#a3-danger)" opacity={fallen*(.35+.49*beat)}/>
    <Flash opacity={.9*(1-ramp(age,0,11))}/>
  </>;
}

// The crystal refreezes from the outside in. A single gold star follows Mai's hands.
function Hope({f}:Time){
  const thaw=ramp(f,710,806);
  const close=ramp(f,612,743);
  const bloom=pop(f-805,16);
  const flight=ramp(f,840,902);
  const x=960+16*Math.cos(f*.034);
  const y=480+12*Math.sin(f*.053);
  return <>
    <MovieCamera f={f} zoom={1.03+1.03*close-.6*flight} x={x} y={y-44*close+379*flight}
        roll={-4+4*close} hits={[[634,8],[805,7]]}>
      <Environment place="chasm" f={f} drift={-230+236*close} storm={1}/>
      <Flash opacity={.48} color="#08072a"/>
      <Eclipse x={x} y={y} f={f*.61} s={1.54}/>
      <Glow x={x} y={y} r={1123} kind="warm" opacity={.88*thaw}/>
      {[-1,1].map(sign=><g key={sign} transform={tr(x,y,sign,1)} opacity={1-thaw}>
        {seq(8).map(i=>{
          const d=ramp(f,615+i*6,651+i*6);
          return <use key={i} href="#crystal" color="#b4edff" opacity={.55*d}
            transform={turn(i*19-65)+tr(418-d*130,0,74*d)+turn(f*.62)}/>;
        })}
      </g>)}
      <IceCrystalCage f={f} x={x} y={y} hope={thaw} crackProgress={.45-.4*ramp(f,606,681)+.41*thaw}/>
      <Ring age={f-805} radius={535} duration={58} x={x} y={y+78} color="#fff490"/>
      {seq(42).map(i=>{
        const u=mod(f*.011+i*.351,1);
        const a=i*1.248+u*2.81;
        const r=48+u*381;
        return <use key={i} href="#glint" transform={tr(x+r*Math.sin(a),y+78+r*Math.cos(a),15*Math.sin(Math.PI*u))}
          fill="#fff0a1" opacity={thaw}/>;
      })}
      {f>805&&<g transform={tr(x+140*Math.sin(flight*Math.PI),y+78+flight*532,bloom)}>
        <Flare x={0} y={0} r={64} kind="warm"/>
        <path d={starPath(34)} transform={turn((f-805)*2)} fill="#fff7b2" stroke="#ffbf41" strokeWidth="3"/>
      </g>}
    </MovieCamera>
    <Snow f={f} count={99} wind={-3.1} fall={1.8} opacity={.41*(1-thaw)}/>
    <Flash opacity={.56*pulse(f,805,14)} color="#fff7cc"/>
    <Vignette opacity={.86-.52*thaw}/>
    <SubtitleBar text="Các em đã đi xa đến thế này rồi... 11A1 không bao giờ bỏ cuộc!" opacity={between(f,669,852,14)}/>
  </>;
}

function ReturnToSquare({f}:Time){
  const fall=range(f,898,968),p=ramp(f,898,968);
  const charge=ramp(f,966,1049);
  const close=between(f,969,1121,43);
  const sx=960-216*Math.sin(fall*Math.PI*2)*(1-fall);
  const sy=114+739*fall*fall;
  const y=530-247*(1-p)+255*close;
  return <>
    <MovieCamera f={f} x={960+close*210*Math.sin((f-1040)*.018)} y={y}
      zoom={1.03+.89*(1-p)+1.32*close} roll={2*(1-p)} hits={[[968,12],[1059,10]]}>
      <Environment f={f} storm={.97-.69*charge} clock={false} castle={1} drift={90-160*p}/>
      <Flash opacity={.47-.23*charge} color="#140c36"/>
      <Glow x={960} y={853} r={1542} sy={.65} opacity={.76*charge} kind="warm"/>
      <FallenClass f={f}/>
      {f<1006&&<g opacity={1-ramp(f,969,1006)}>
        {seq(23).map(i=>{
          const t=range(f-i,898,968);
          return <circle key={i} cx={960-216*Math.sin(t*Math.PI*2)*(1-t)}
              cy={114+739*t*t} r={17-i*.72} fill="#ffe67a" opacity={1-i/23}/>;
        })}
        <Flare x={sx} y={sy} r={68+72*pulse(f,968,13)} kind="warm"/>
        <path transform={tr(sx,sy)+turn(f*4)} d={starPath(36)} fill="#fff6af" stroke="#ffb438" strokeWidth="3"/>
      </g>}
      {[968,978,992].map(t=><Ring key={t} x={960} y={853} age={f-t} sy={.44} color="#ffdf62" duration={78} radius={1200}/>)}
      <Shards x={960} y={853} age={f-968} radius={882} color="#ffdd64" count={74} duration={67}/>
    </MovieCamera>
    <Vignette opacity={.57-.28*charge}/>
    <Snow f={f} wind={.26} fall={-.56} count={73} color="#fff1a2"/>
    <Flash opacity={.53*pulse(f,968,9)+.37*pulse(f,1059,7)} color="#fff8c9"/>
  </>;
}

function Glyphs({f}:Time){
  const open=pop(f-1154,48);
  const charge=ramp(f,1230,1450);
  return <g transform={tr(960,741,open,.363*open)}>
    <Glow x={0} y={0} r={994} kind="skyblue" opacity={.77}/>
    <circle r={818} fill="#061949" fillOpacity=".52" stroke="#7dfaff" strokeWidth={12}/>
    {[819,782,709,659,641,486,461,397].map((r,i)=>
      <circle key={r} r={r} stroke={i%2?'#e2fff6':'#ffc648'} strokeWidth={i%3?4:8} fill="none"
       strokeDasharray={i===1?'6 35':i===3?'62 15 8 10':i===6?'82 19':undefined}
       strokeDashoffset={f*(i%2?2:-2)}/>
    )}
    {seq(4).map(i=><g key={i} transform={turn(i*90+f*.18)}>
      <path d="M-462-462H462V462H-462Z" fill="none" stroke={palette[i]} strokeWidth={6} opacity=".72"/>
      <path d="M-498-497Q0-906 498-497" fill="none" stroke={palette[i]} strokeWidth={31}/>
      <use href="#crystal" transform="translate(0 -567) scale(56)" color="#fff6be"/>
    </g>)}
    <g transform={turn(-f*.33)}>
      {seq(30).map(i=><path key={i} transform={turn(i*12)}
        d="M0-763L17-730 0-699 -17-730Z" fill={palette[i%4]} stroke="#fffcce" strokeWidth="2"/>)}
    </g>
    <Glow x={0} y={0} r={457+120*charge} kind="warm"/>
  </g>;
}

// Illuminate each student's name high in the sky before the sparks curve into the crest.
// The four rows echo each team's starting positions in the square.
function Constellation({f}:Time){
  const t=between(f,1199,1424,21);
  if(t<=0)return null;
  return <g opacity={t}>
    <path d="M-90-80H2020V326H-90Z" fill="url(#a3-skyInk)"/>
    {sparks.map(({i,row,col,rx,ry,name,color,light})=>{
      const x=960+(col-(row===0?4.5:4))*179;
      const y=47+row*65;
      const originX=rx,originY=ry-36;
      const lift=ramp(f,1201+row*4,1230+row*4);
      const merge=ramp(f,1375+row*5,1410+row*5);
      const u=lift*(1-merge);
      const dx=72*Math.sin(merge*Math.PI*1.5)*(row%2?1:-1);
      const tx=mix(mix(originX,x,lift),960,merge)+dx;
      const ty=mix(mix(originY,y,lift),652,merge)+13*Math.sin((i+f)*.07)*(1-u);
      return <g key={i}>
        <path d={`M${originX} ${originY}Q${x} ${y+120} ${tx} ${ty}`}
          fill="none" opacity={.46*(1-lift)} stroke={color} strokeWidth={3}/>
        <Glow x={tx} y={ty} r={48} kind={light} opacity={.75}/>
        <path d={starPath(13+2.5*Math.sin(.16*f+i))} transform={tr(tx,ty)+turn(i*21+f)} fill={color} stroke="#fff5cd" strokeWidth="2"/>
        <text x={x} y={y+31} fontWeight={800} fontSize={21} textAnchor="middle" fill="#fff" stroke="#0c1030"
          strokeWidth={5} paintOrder="stroke" opacity={between(f,1227+row*4,1384+row*4,9)}>{name}</text>
      </g>;
    })}
  </g>;
}

function Streams({f}:Time){
  return <>
    {seq(4).map(i=>{
      const p=ramp(f,1262+i*9,1390+i*9);
      if(!p)return null;
      const a=i*tau/4+Math.PI*.25;
      const d=seq(65).map(j=>{
        const t=j/64*p;
        const b=a+t*(5.33+.61*Math.sin(f*.051));
        const r=731*(1-t);
        return `${j?'L':'M'}${960+Math.cos(b)*r} ${741+Math.sin(b)*r*.4-t*110}`;
      }).join(' ');
      return <g key={i} fill="none" stroke={palette[i]} strokeLinecap="round" strokeLinejoin="round">
        <path d={d} strokeWidth={63} opacity={.18}/>
        <path d={d} strokeWidth={24}/>
        <path d={d} strokeWidth={6} stroke="#fff" strokeDasharray="111 20 40 67" strokeDashoffset={-f*15}/>
      </g>;
    })}
  </>;
}

function Aurora({f}:Time){
  const launched=ramp(f,1470,1505);
  const angle=ramp(f,1390,1458);
  const move=ramp(f,1120,1214);
  const beamWidth=launched*(127+7*Math.sin(.21*f));
  const push=between(f,1412,1518,27);
  return <>
    <MovieCamera f={f} zoom={1+.24*(1-move)+.29*push} y={540+push*111} x={960}
      hits={[[1240,6],[1420,10],[1470,18],[1505,15]]}>
      <Environment f={f} storm={.7-.45*move} clock={false} drift={67*Math.sin(f*.013)}/>
      <Flash opacity={.52} color="#070934"/>
      <g opacity={angle}>
        <Castle f={f} x={960} y={387} s={.74}/>
        <IceCrystalCage f={f} x={960} y={143+9*Math.sin(f*.11)} s={.28} crackProgress={.45} hope={.53}/>
        <FrostKing f={f} phase={2} x={1322} y={302} s={.66} flip/>
      </g>
      <Glyphs f={f}/>
      <Streams f={f}/>
      <Glow x={960} y={635} r={241+42*Math.cos(f*.084)+91*angle} kind="warm" opacity={move}/>
      {launched>0&&<g>
        <Beam f={f} x={960} y={651} x2={960} y2={651-launched*393} width={beamWidth}/>
        <Ring x={960} y={638} age={f-1470} radius={876} duration={56} color="#ffdf54" sy={.31}/>
        <Ring x={960} y={256} age={mod(f-1505,31)} radius={307} sy={.31}/>
        <Bolt x={1201} y={87} x2={977} y2={255} f={f} width={5} color="#ff5092"/>
      </g>}
      <g transform={tr(960,724,1+.042*Math.sin(f*.12))} opacity={move}>
        <path d="M-250 0L-46-75 0-132 46-75 250 0 46 75 0 132 -46 75Z"
          fill="#072548" stroke="url(#goldEdge)" strokeWidth={7}/>
        <text y={36} textAnchor="middle" fontWeight={900} fontSize={109} stroke="#042047"
            strokeWidth={8} paintOrder="stroke" fill="url(#goldEdge)">11A1</text>
        <use href="#crystal" transform={tr(0,-82,22)+turn(.81*f)} color="#eaffff"/>
        <use href="#glint" transform={tr(0,84,25)} fill="#fff"/>
      </g>
      {sparks.map(({n,rx,ry,x,y,s,side,color,light,i})=>{
        const t=ramp(f,1120+(i%4)*4,1205+(i%4)*4);
        const depth=(ry-450)/582;
        const tx=mix(x,rx,t),ty=mix(y,ry,t)-92*Math.sin(t*Math.PI)-5*Math.sin(f*.11+n);
        const size=mix(s,.194+.047*depth,t);
        const cast=ramp(f,1250+i*2,1328+i*2);
        const hold=cast*(1-.61*launched);
        const ax=tx-side*size*193,ay=ty-342*size;
        return <g key={n}>
          <Glow x={tx} y={ty-52} r={123} kind={light} opacity={.91}/>
          <ellipse cx={tx} cy={ty} rx={42} ry={10} stroke={color} strokeWidth="4" fill="#021537"/>
          <Actor n={n} x={tx} y={ty} s={size} f={f} pose={t<1?'run':'attack'} expression="determined"
            right={t<1?undefined:85+24*cast+9*Math.cos(n+f*.15)}
            left={t<1?undefined:17+24*cast} flip={side>0} glint={pulse(f,1443+(n%4)*6,10)}/>
          <Flare x={ax} y={ay} r={17*hold} kind={light} color={color}/>
        </g>;
      })}
      {f>1390&&<Shards x={960} y={642} age={f-1469} radius={910} count={83} duration={49} color="#fff294"/>}
    </MovieCamera>
    <Vignette opacity={.53}/>
    <Snow f={f*.56} wind={.49} fall={-1.8} count={100} color="#fffeb2" opacity={.61}/>
    <SpeedLines f={f} x={960} y={431} opacity={.32*launched}/>
    <Constellation f={f}/>
    <Flash opacity={.39*pulse(f,1240,6)+.81*pulse(f,1470,8)+.38*pulse(f,1505,7)} color="#ffffdb"/>
  </>;
}

function Breakthrough({f}:Time){
  const lock=ramp(f,1580,1630),shatter=ramp(f,1687,1699);
  const aim=ramp(f,1686,1773);
  // The cage reveal begins on the impact frame and settles over the next few frames.
  const reveal=ramp(f,1766,1773);
  const cageX=1324+5*Math.sin(.141*f),cageY=411+7*Math.sin(f*.155);
  const shieldX=719+13*Math.sin(f*.43)*lock;
  const hitX=mix(shieldX,cageX,aim),hitY=mix(553,cageY+53,aim);
  const crack=.45+.55*ramp(f,1698,1773);
  return <>
    <MovieCamera f={f} x={973+325*reveal} y={531-63*reveal}
       zoom={1.03+.1*lock+.38*reveal} roll={-3+5*aim} hits={[[1580,26],[1690,27],[1773,28]]}>
      <Environment place="chasm" f={f} storm={1-reveal} drift={-87*lock-135*reveal}/>
      <Flash opacity={.44*(1-reveal)} color="#020927"/>
      <Glow x={cageX} y={cageY} r={961} kind="warm" opacity={aim}/>
      {f<=1773?<IceCrystalCage f={f} x={cageX} y={cageY} crackProgress={crack} hope={.56+.44*aim} s={.79}/>:
        <g transform={tr(cageX,cageY+119*reveal)}>
          <Glow x={0} y={-73} r={420} kind="warm"/>
          <TeacherMai f={f} x={0} y={218} s={.672} angle={-10*reveal} expression="soft" shadow={false}
              pose="cast" left={22+27*reveal} right={33+33*reveal} scarf={false}/>
        </g>}
      {f<1700&&<g opacity={1-shatter}>
        <FrostKing f={f} phase={2} x={843+102*shatter} y={855-167*shatter} s={1.05*(1-shatter*.16)}
          flip angle={-23*shatter} strike={lock}/>
        <g transform={tr(shieldX,553)+turn(f*1.52)}>
          {[327,341,366].map((r,i)=><circle key={r} r={r} fill="none" stroke="#ff4290" strokeWidth={i===1?12:4}
            strokeDasharray={i===1?undefined:'119 17 22 36'} opacity=".81"/>)}
          <use href="#crystal" color="#f6398c" opacity=".33" transform="scale(320)"/>
        </g>
      </g>}
      <g opacity={1-ramp(f,1734,1773)}>
        <Beam x={-155} y={1104} x2={hitX} y2={hitY} width={147+14*Math.sin(f*.16)+42*aim} f={f}/>
        {seq(5).map(i=><Bolt key={i} f={f+i*4} color={i%2?'#ffc341':'#64feff'} x={hitX} y={hitY}
           x2={hitX+373*Math.cos(i*tau/5+f*.033)} y2={hitY+337*Math.sin(i*tau/5+f*.033)} width={5} jitter={79}/>)}
        <Ring x={hitX} y={hitY} age={mod(f-1580,30)} radius={488} color="#fff586"/>
      </g>
      {[1690,1773].map((t,i)=><g key={t}>
        <Ring x={i?cageX:shieldX} y={i?cageY:553} age={f-t} duration={48} radius={1231}/>
        <Shards x={i?cageX:shieldX} y={i?cageY:553} age={f-t} duration={69} radius={1240}
          color={i?'url(#facet)':'url(#kingEclipse)'} count={i?155:83}/>
      </g>)}
      {f>1773&&seq(5).map(i=><Shards key={i} x={cageX} y={cageY}
        age={f-1773-i*6} seed={33+i} duration={55+i*12} radius={986+i*120} color={i%2?'#fff89d':'#c0ffff'} count={66}/>)}
    </MovieCamera>
    <SpeedLines f={f} opacity={.38*(1-reveal)} x={hitX} y={hitY}/>
    <Vignette opacity={.58*(1-reveal)}/>
    <Snow f={f} count={120} wind={-.84} fall={.57} color="#fff0b1" opacity={reveal}/>
    <Flash opacity={.69*pulse(f,1580,6)+.87*pulse(f,1690,7)+.97*pulse(f,1773,13)+ramp(f,1786,1800)}
      color="#fffff2"/>
  </>;
}

export function Act3Climax({f}:Time){
  return <g>
    <defs>
      <radialGradient id="a3-danger">
        <stop offset=".48" stopColor="#700c39" stopOpacity={0}/>
        <stop offset=".87" stopColor="#750623" stopOpacity={.38}/>
        <stop offset="1" stopColor="#ed184b" stopOpacity={.81}/>
      </radialGradient>
      <Linear id="a3-skyInk" colors={[[0,'#010721',.96],[.86,'#051539',.91],[1,'#0f153e',0]]}/>
    </defs>
    {f<241?<Transformation f={f}/>:f<600?<Shockwave f={f}/>:f<898?<Hope f={f}/>:
      f<1120?<ReturnToSquare f={f}/>:f<1580?<Aurora f={f}/>:<Breakthrough f={f}/>}

  </g>;
}



