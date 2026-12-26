import {tr,turn,Linear,starPath} from '../../components/Ink';
import {DecoratedSpruce} from '../../components/Village';
import {students,teams} from '../data';
import {Actor,FrostKing,IceCrystalCage,TeacherMai,Scarf,Snowman} from './Cast';
import {Environment,Clock} from './Environments';
import {MovieCamera,seq,mix,noise,mod,ramp,range,pop,pulse,between} from './MovieCamera';
import {Glow,Flare,Shards,Snow,Ring,Flash,SpeedLines,Vignette,Bolt} from './VfxPrimitives';
import {SubtitleBar} from './MovieHUD';

type Time={f:number};
// A spiral in perspective. Back and front strands use the same orbit.
function Spiral({f,x,y,r,height,front=false}:{f:number;x:number;y:number;r:number;height:number;front?:boolean}){
  return <g transform={tr(x,y)}>{seq(28).map(i=>{
    const t=mod(i*.618+f*.0085,1),a=f*.084+i*2.087;
    const z=Math.sin(a);
    if(front!==(z>0))return null;
    const radius=r*(.8+.26*Math.cos(t*6+i));
    const px=radius*Math.cos(a),py=z*radius*.2-height*t;
    const opacity=Math.sin(Math.PI*t)*(.56+.28*z);
    return <g key={i} opacity={opacity}>
      <path d={`M${px} ${py}q${radius*z*.31} 21 ${radius*z*.41} 71`} fill="none" stroke="#a1ffff" strokeWidth={1.5+z}/>
      <use href="#crystal" transform={tr(px,py,11+z*6)+turn(f*3+i*48)} color="#e6ffff"/>
    </g>
  })}</g>
}

function StormGate({f}:Time){
  const open=pop(f-119,54), lightning=Math.max(pulse(f,138,6),pulse(f,176,7),pulse(f,217,6));
  return <g opacity={1-ramp(f,228,301)}>
    <g transform={tr(810,215,open,open*.49)}>
      <Glow x={0} y={0} r={860} kind="violet"/>
      <ellipse rx="394" ry="360" fill="#0a123c"/>
      {seq(10).map(i=><path key={i} transform={turn(i*36-f*1.66)}
        d="M-377 18Q-389-221-21-385Q-375-208-356 0Q-347 99-227 170Q-340 156-377 18Z"
        fill={i%2?'#9154ec':'#7ee7ff'} opacity={.48+.27*Math.cos(f*.2+i)}/>)}
      <circle r="306" fill="none" stroke="#bcdaff" strokeWidth="7" strokeDasharray="12 50 244 75" strokeDashoffset={f*6}/>
      <use href="#crystal" transform={tr(0,0,241)+turn(f*1.7)} color="#b6faff" opacity={.48+lightning*.42}/>
      <Glow x={0} y={0} r={275} opacity={lightning}/>
    </g>
    {lightning>0&&<g opacity={lightning}>
      {[1,-1].map(d=><g key={d}>
        <Bolt f={f+d*4} x={810+d*220} y={235} x2={810+d*693} y2={834} jitter={129} color="#9775ff" width={10}/>
        <Bolt f={f-d*5} x={810+d*341} y={360} x2={810+d*838} y2={510} jitter={96} width={4}/>
      </g>)}
    </g>}
  </g>
}

function Village({f}:Time){
  const storm=ramp(f,88,145),inrush=range(f,179,218)**2;
  const push=ramp(f,226,302),pan=ramp(f,318,381),freeze=ramp(f,365,395);
  const strike=ramp(f,303,311)*(1-ramp(f,336,382));
  const drift=79*(1-ramp(f,30,208));
  const bellX=1430+drift*.56;
  const hitY=925,staffX=1085;
  const spread=ramp(f,311,345),climb=ramp(f,338,374);
  const wx=mix(staffX,bellX,spread),wy=mix(hitY,701,spread)-286*climb;
  const shake=.34*Math.sin(f*.086);
  const zoom=1.02+.13*ramp(f,24,166)-.12*inrush+.17*push+1.34*pan-.24*ramp(f,400,449);
  return <>
    <MovieCamera f={f} x={960-157*push+627*pan} y={548-64*storm+36*inrush-104*pan}
      zoom={zoom} roll={shake-2*storm*(1-pan)+2.4*pan*(1-freeze)}
      hits={[[20,9],[138,5],[176,8],[218,27],[311,24],[373,13],[396,7]]}>
      <Environment f={f} drift={drift} storm={storm} frozen={freeze}/>
      {f>115&&f<301&&<StormGate f={f}/>}
      {f>171&&<>
        <Glow x={810} y={923} r={360+inrush*221} sy={.19} opacity={.8} kind="skyblue"/>
        <g opacity={between(f,171,281,18)}>
          {seq(12).map(i=><path key={i} d={`M${598+i*39} 126l${42-i*8} ${420+Math.sin(i*33+f*.2)*173} 27 -603`}
            fill="#8ddfff" opacity=".19"/>)}
          <Spiral x={810} y={939} f={f} height={889} r={459}/>
        </g>
        <Ring x={810} y={913} age={f-218} duration={40} sy={.18} radius={1420}/>
        <FrostKing f={f} x={810} y={hitY-870*(1-inrush)+23*pulse(f,221,6)} s={.96}
          angle={8*(1-inrush)-2*pulse(f,300,13)} strike={strike}/>
        <Shards x={798} y={931} age={f-218} radius={830} count={113} duration={49}/>
        <g opacity={between(f,182,276,16)}>
          <Spiral x={810} y={931} f={f} height={889} r={490} front/>
        </g>
        {/* The tip charges before the downswing. The spell travels on the ground first. */}
        <g opacity={between(f,269,320,13)}>
          <Flare x={1000+86*strike} y={202+105*strike} r={41+68*ramp(f,265,303)}/>
          {seq(3).map(i=><Ring key={i} x={1008} y={208} age={304-f-i*8} radius={311} duration={20}/>)}
        </g>
        <Glow x={staffX} y={hitY} r={561} sy={.34} opacity={pulse(f,314,13)}/>
        {[0,5,13].map(k=><Ring key={k} age={f-311-k} duration={39} x={staffX} y={hitY} radius={1480} sy={.28}/>)}
        <Shards x={staffX} y={hitY} age={f-311} radius={674} count={93}/>
      </>}
      {f>=311&&f<405&&<g opacity={1-ramp(f,370,404)}>
        <path d="M1085 925 Q1320 893 1430 700 L1430 415" fill="none" stroke="#5dceff" strokeWidth={62} opacity=".52" pathLength="1"
          strokeDasharray={`${.58*spread+.42*climb} 2`}/>
        {seq(3).map(i=><Bolt key={i} x={staffX} y={hitY} x2={wx+i*8} y2={hitY-spread*224} f={f+i*13} width={7} jitter={54}/>)}
        {f>339&&[-1,1].map(d=><Bolt key={d} x={1430} y={701} x2={1430+d*34} y2={wy} f={f+7*d} width={8} jitter={80}/>)}
        <Flare x={wx} y={wy} r={52}/>
      </g>}
      {f>337&&<>
        <Clock x={1430} y={415} r={150} frozen={freeze} midnight={-.16*(1-ramp(f,337,377))+.046*pulse(f,380,6)}
          second={350+10*ramp(f,355,394)}/>
        {[-1,1].map(d=><g key={d} transform={tr(1430,415,d,1)}>
          {seq(16).map(i=>{
            const u=ramp(f,354+i*1.5,367+i*1.5);
            return <path key={i} d="M-19 1L-24-35 3-93 22-27 13 4Z"
              transform={turn(178-i*11.6)+tr(0,-144,u,u*(.51+.55*noise(i,7)))} stroke="#cafaff" strokeWidth={2} fill="url(#facet)"/>
          })}
        </g>)}
        <Ring x={1430} y={415} radius={340} age={f-372}/>
        <Shards x={1430} y={415} radius={365} age={f-372} count={44} duration={21}/>
        <Flare x={1430} y={415} r={77*pulse(f,395,9)}/>
        <Flare x={1554} y={314} r={17+6*Math.sin(f*.16)} opacity={freeze}/>
      </>}
    </MovieCamera>
    {/* Snow slows at the apex before the reversal. */}
    <Snow f={f<88?f:88-(f-88)*1.33} count={135} wind={.5} fall={1.24} opacity={.88}/>
    <Snow f={f} count={86} wind={-4.8} fall={-2.3} seed={17} opacity={.32*storm}/>
    <Shards age={f-20} x={960} y={514} count={181} duration={41} radius={1570}/>
    <Shards age={f-23} x={960} y={609} count={74} duration={47} seed={19} radius={1100}/>
    <SpeedLines f={f} x={811} y={716} opacity={.59*Math.max(pulse(f,217,24),pulse(f,314,15))}/>
    <Vignette opacity={.37+storm*.27}/>
    {f>=227&&f<310&&<g transform={tr(1465+(1-pop(f-227,17))*516,771)}
      opacity={between(f,227,310,11)} textAnchor="middle" fontWeight="900">
      <path d="M-359-78H365L300 83H-407Z" fill="#101139" opacity=".87"/>
      <path d="M-359-78H365M-407 83H300" stroke="url(#facet)" strokeWidth="5"/>
      <text y="-15" fontSize="67" fill="#f4ffff">BĂNG VƯƠNG</text>
      <text y="44" fontSize="30" fill="#bbf6ff" letterSpacing="5">HÀN BĂNG MA ĐẾ</text>
      <Flare x={-353+661*ramp(f,236,281)} y={82} r={21}/>
    </g>}
    <Flash opacity={Math.max(.62*pulse(f,21,6),.26*pulse(f,138,4),.39*pulse(f,176,5),.59*pulse(f,218,5),
      .54*pulse(f,311,6),.45*pulse(f,373,6))}/>
  </>
}

function Captured({f}:Time){
  const reaction=ramp(f,483,500), blue=ramp(f,499,525)*(1-ramp(f,582,629));
  const close=ramp(f,533,583),lift=ramp(f,518,601);
  const fly=ramp(f,639,681),pull=ramp(f,626,682);
  const worldX=810+240*fly,worldY=585-lift*90-301*fly+Math.sin(.125*f)*8*lift*(1-fly);
  const scale=1-.82*fly;
  const focus=ramp(f,671,717),fall=ramp(f,615,757),drop=f-660;
  const sx=810+62*Math.sin(drop*.086)*(1-fall)+22*fall;
  const sy=504+322*fall+18*Math.sin(drop*.12)*(1-fall);
  const zoom=1.05+.42*ramp(f,450,502)-.408*ramp(f,508,586)-.034*pull+1.568*focus;
  const camX=820+132*pull-120*focus,camY=536-70*reaction+54*close-72*pull+(sy-492)*focus;
  return <>
    <defs>
      <Linear id="prison-column" x2={1} y2={0} colors={[[0,'#8ffeff',0],[.12,'#74edff',.77],[.45,'#b4faff',.11],[.87,'#a5faff',.86],[1,'#79edff',0]]}/>
    </defs>
    <MovieCamera f={f} x={camX} y={camY} zoom={zoom} roll={-1.7*blue+2.3*pulse(f,650,19)+1.2*Math.sin(f*.054)*focus}
      hits={[[492,4],[516,9],[583,15],[642,10]]}>
      <Environment f={f} storm={.73} frozen={1} clock={false} drift={-49*ramp(f,450,582)+49*pull} castle={ramp(f,583,638)}/>
      <g transform={tr(323-38*reaction,859,2.48)}>
        <DecoratedSpruce f={f} seed={4}/>
        <Glow x={0} y={-315} r={65} kind="warm"/>
        <path transform={tr(0,-315)+turn(Math.sin(f*.13)*6)} d={starPath(26)} fill="#ffdf62" stroke="#fff9bc" strokeWidth={3}/>
      </g>
      <Flash opacity={.34*blue+.24*focus} color="#111e4d"/>
      <Glow x={810} y={865} r={360} kind="warm" sy={.26} opacity={.48*(1-blue)}/>
      {blue>0&&<g opacity={blue}>
        <path d="M412-280H1208L1140 848Q810 934 480 848Z" fill="url(#prison-column)"/>
        <Glow x={810} y={849} r={560} sy={.31} kind="skyblue"/>
        <Spiral f={f} x={810} y={859} height={995} r={305}/>
        {[0,1,2].map(i=><ellipse key={i} cx={810} cy={854-i*6} rx={284+i*43} ry={54+i*9} stroke="#cdfcff"
          fill="none" strokeWidth={5-i} strokeDasharray="104 16 65 8 30 16" strokeDashoffset={f*(i%2?11:-7)}/>)}
        <Ring x={810} y={853} age={f-515} duration={35} radius={925} sy={.24}/>
      </g>}
      {f<531?<TeacherMai f={f} x={810} y={worldY+273} s={.85}
        expression={f<492?'soft':'surprised'} gaze={5*(1-reaction)} angle={-5*pulse(f,496,11)}
        left={10+50*reaction*(1-ramp(f,514,531))} right={22+55*reaction*(1-ramp(f,514,531))}/>:
        <IceCrystalCage f={f} x={worldX} y={worldY} s={scale} seal={close} angle={3.3*Math.sin(f*.088)*lift}
          scarf={f<660}/>}
      {blue>0&&<g opacity={blue}>
        <Spiral f={f} x={810} y={859} height={995} r={318} front/>
        {[-1,1].map(d=><g key={d}>
          <Bolt x={810+d*332} y={-56} x2={810+d*271} y2={846} f={f+d*8} jitter={36} width={5}/>
          <Flare x={810+d*275} y={850} r={37}/>
        </g>)}
      </g>}
      <Ring x={810} y={505} age={f-583} duration={34} radius={795}/>
      <Shards x={810} y={717} age={f-583} duration={41} radius={751} count={71}/>
      {f>=642&&f<681&&<g opacity={Math.sin(Math.PI*fly)}>
        {[-1,1].map(d=><path key={d} d={`M${worldX+154*scale*d} ${worldY+94*scale}L${745+126*d} 624 726 651Z`} fill="url(#prison-column)" opacity=".8"/>)}
      </g>}
      <Ring x={1050} y={194} age={f-681} duration={26} radius={251}/>
      <Flare x={1050} y={194} r={68*pulse(f,681,13)}/>
      {f>=660&&<>
        <ellipse cx={832} cy={847} rx={155} ry={14} fill="#162752" opacity={.28*ramp(f,717,754)}/>
        <Glow x={sx} y={sy} r={288} sy={.48} opacity={.37+.18*Math.cos(f*.084)} kind="warm"/>
        <Scarf x={sx} y={sy} f={Math.min(f,756)} angle={-8+33*Math.sin(drop*.074)*(1-fall)+7*fall} s={.53+.25*ramp(f,617,675)}/>
        <Flare x={sx-78} y={sy-11} kind="warm" color="#fff4a6" r={17*pulse(f,621,13)+11*pulse(f,732,18)}/>
        <g opacity={pulse(f,759,14)}>
          {seq(22).map(i=><circle key={i} cx={832+(noise(i)-.5)*370} cy={847-noise(i,22)*37*pulse(f,762,11)}
            r={1+3*noise(i,61)} fill="#e5faff"/>)}
        </g>
      </>}
    </MovieCamera>
    <Snow f={f} count={135} wind={-1.1} fall={1.21} opacity={.57}/>
    <Snow f={f} count={58} seed={77} wind={-5} fall={-1.2} opacity={blue*.4}/>
    <SpeedLines f={f} x={1050} y={196} opacity={.36*pulse(f,645,21)}/>
    <Vignette opacity={.59+.28*focus}/>
    <Flash opacity={Math.max(.57*pulse(f,516,6),.76*pulse(f,583,7),.31*pulse(f,643,6))}/>
  </>
}

const captains=[31,33,18,15];
const formations=teams.map(({teamId},i)=>{
  const members=students.filter(s=>s.team===teamId&&s.stt!==captains[i]);
  return [members.slice(0,-4),members.slice(-4),students.filter(s=>s.stt===captains[i])];
});
const colors=['#ff9954','#ffe06c','#7ffbff','#65ffd0'];
function Rally({f}:Time){
  const ready=pop(f-934,14);
  return <>
    {teams.map((team,i)=>{
      const x=261+i*466,t=f-i*3;
      return <g key={team.teamId} transform={tr(x,356-35*pop(t-924,18))} opacity={ramp(t,924,943)}>
        <Glow x={0} y={18} r={213} kind={['rose','warm','skyblue','mint'][i]} opacity={.64}/>
        <path d="M-103-36H110L84 27H-127Z" fill="#0a1641" stroke={colors[i]} strokeWidth={3}/>
        <text x={-8} y={9} textAnchor="middle" fill={colors[i]} fontSize="35" fontWeight="900">TỔ {i+1}</text>
      </g>
    })}
    {[0,1,2].map(row=><g key={row}>{formations.map((group,i)=>{
      const line=group[row],cx=261+i*466,side=i<2?-1:1;
      const away=i===1||i===2;
      return <g key={i}>{line.map(({stt,appearance},j)=>{
        const t=f-2*j-2*i-row*3;
        const coming=pop(t-890,53);
        const x=cx+(j-(line.length-1)/2)*(row===0?88:108);
        const dx=side*(away?142:624),dy=away?-212:192;
        const y=[740,850,987][row]+(1-coming)*dy;
        const s=[.185,.225,.34][row]*(away?.66+.34*coming:1.23-.23*coming);
        const actorX=x+dx*(1-coming);
        const dash=range(t,890,942),chant=pop(f-1006-i*2,12);
        return <g key={stt} opacity={ramp(t,891,912)}>
          {row===2&&<>
            <Glow x={actorX} y={y-96} r={193} kind={['rose','warm','skyblue','mint'][i]} opacity={ready*.64}/>
            <Ring x={actorX} y={y} age={f-944-i*2} sy={.21} radius={239} duration={26} color={colors[i]}/>
          </>}
          <Actor n={stt} f={f} x={actorX} y={y-Math.sin(dash*Math.PI)*17} s={s} flip={side===1}
            expression="determined" pose={t<934?'run':row===2?'attack':'guard'}
            squash={1-.047*pulse(t,940,4)} glint={appearance.glasses?pulse(f,967+3*i,6):0}
            right={t<934?undefined:29+chant*86} angle={-side*5*(1-dash)}/>
        </g>
      })}</g>
    })}</g>)}
  </>
}

function Allies({f}:Time){
  const back=ramp(f,780,827),point=ramp(f,855,905),wide=ramp(f,880,939),end=ramp(f,970,1049);
  const approach=ramp(f,779,831),lift=pop(f-839,16),stand=ramp(f,853,892);
  const hop=(1-approach*.7)*Math.abs(Math.sin((f-831)*Math.PI/15.5))*51*(1-ramp(f,821,832));
  const x=1564-611*approach+8*stand,y=858-hop+9*pulse(f,839,9);
  const scale=1.5-.47*wide;
  const scarfX=mix(832,x-58*scale,lift),scarfY=mix(826,y-83*scale,lift);
  return <>
    <MovieCamera f={f} zoom={2.596-.97*back-.62*wide+.063*end} x={832+119*back+9*wide} y={782-103*back-149*point+13*end}
      hits={[[831,3],[947,5],[1013,7]]}>
      <Environment f={f} storm={.78} frozen={1} clock={false} castle={1} drift={-46*(1-back)}/>
      <Glow x={1050} y={194} r={216} kind="violet" opacity={.7}/>
      <IceCrystalCage x={1050} y={194+Math.sin(f*.11)*9} f={f} s={.18}/>
      <Flash opacity={.27-.15*wide} color="#121447"/>
      {f>886&&<Rally f={f}/>}
      <g>
        <ellipse cx={x} cy="865" rx={84*scale} ry={12} fill="#172459" opacity=".35"/>
        <Snowman f={f} s={scale} x={x} y={y} angle={-28*pulse(f,838,11)+8*Math.sin(.24*f)*(1-approach)}/>
        <Glow x={scarfX} y={scarfY} r={193} kind="warm" opacity={.46}/>
        <Scarf x={scarfX} y={scarfY} f={756+Math.max(0,f-841)}
          angle={-1+32*lift} s={mix(.78,.34*scale,lift)}/>
        <Flare x={scarfX-11} y={scarfY+6} kind="warm" r={32*pulse(f,852,8)}/>
        <g transform={tr(x+91*scale,y-89*scale,scale)} opacity={stand}>
          <path d="M12-4L43-42M15 11L61-6M5-13L11-46" stroke="#fff6a2" strokeWidth={6} strokeLinecap="round" fill="none"/>
          <Flare x={33} y={-25} r={17*pulse(f,878,10)} kind="warm"/>
        </g>
      </g>
    </MovieCamera>
    <Snow f={f} wind={-.86} count={111} opacity={.63}/>
    <SpeedLines f={f} opacity={.29*pulse(f,929,31)+.38*pulse(f,1023,24)}/>
    <Vignette opacity={.49}/>
    {f<1008&&<SubtitleBar text="Nếu không phá vỡ lời nguyền trước 00:00, đêm Giáng sinh sẽ biến mất vĩnh viễn."
      opacity={between(f,780,1008,14)}/>}
    {f>=1008&&<g opacity={ramp(f,1008,1016)}>
      <path d="M511 925H1431L1386 1051H475Z" fill="#10183d" stroke="#ffdf81" strokeWidth={4}/>
      <text x={960} y={1011} textAnchor="middle" fontWeight="900" fontSize="62" fill="#fff5ca">11A1, XUẤT KÍCH!</text>
      <Flare x={525+896*ramp(f,1010,1040)} y={924} r={26} kind="warm"/>
    </g>}
  </>
}

export function Act1Crisis({f}:Time){
  return <g>
    {f<450?<Village f={f}/>:f<780?<Captured f={f}/>:<Allies f={f}/>}
    <Flash opacity={Math.max(.52*pulse(f,450,7),ramp(f,1037,1049))}/>
  </g>
}

