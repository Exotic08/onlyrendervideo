import {C,Point,cos,sin,tau,glow,spark,grad,path,random,local,shard} from './paint';
import {boss} from '../../data/class11a1.json';
import {impact} from './plaza';

function tempest(c:C){
  const r=random(415);
  glow(c,1342,270,690,437,'#5126dc',.8);
  glow(c,1342,266,495,352,'#ed1143',.62);
  for(let i=0;i<44;i++){
    const p=new Path2D();
    p.ellipse(1340,345,r(430,815),r(131,357),-.225,i%2?3.6:.3,r(1,2)+(i%2?3.6:.3));
    path(c,p,undefined,i%2?'#a7efff5a':'#ff87d447',r(.4,3));
  }
  for(let i=0;i<14;i++){
    const a=2.76+i*.27, color=i%3?'#ff104d':'#2cbfff';
    let x=1340+cos(a)*166,y=300+sin(a)*106;
    const pts:Point[]=[[x,y]];
    for(let j=0;j<19;j++){
      x+=cos(a)*r(20,51)+r(-22,22);y+=sin(a)*r(22,41)+r(-23,23);
      pts.push([x,y]);
      if(j%4===0)path(c,[[x,y],[x+32,y-24],[x+36,y-46],[x+89,y-80]],undefined,color,1);
    }
    for(const [w,k] of [[28,'21'],[11,'52'],[4,'f0']])path(c,pts,undefined,color+k,Number(w));
    path(c,pts,undefined,'#fff8ff',1.6);
  }
}

export function eclipse(c:C){
  tempest(c);
  const r=random(234),red=boss.palette.phase2Glow,edge='#8afaff',ice=boss.palette.ice;
  local(c,1330,216,.102);
  const steel=grad(c,-120,-122,98,114,'#668aff','#342068','#0b0c28','#281548','#040e30');
  const silver=grad(c,-90,-125,90,100,'#d3ffff','#8169e1','#bafaff','#7044b8','#2a428e');
  const cape=grad(c,0,-30,0,525,'#261142','#060723','#1d164c','#14204a66');
  for(const side of [-1,1]){
    local(c,0,0,0,side,1);
    path(c,'M0 12Q204-25 320 121Q469 321 732 218Q651 320 479 356L618 366Q486 493 130 451L-12 512Z',cape);
    for(let i=0;i<14;i++){
      const x=r(160,530),y=r(-189,222),u=r(70,211),v=r(146,345);
      path(c,[[u,v],[x*.62,y*.32+60],[x,y],[x*.72,y*.22+99],[u+43,v+76]],grad(c,x,y,u,v,i%2?'#8263e0':'#421a6c','#210e42','#090923'),i%3?'#886bff':red,1.8);
      path(c,[[x,y],[x*.72,y*.22+99],[u,v],[x*.68,y*.24+98]],'#090b2ad6');
    }
    path(c,'M-3 124L150 46 350 166 209 389 284 490 -3 476Z',cape);
    for(let i=0;i<4;i++){
      local(c,0,i*54,0,1-i*.08,1);
      path(c,'M-1 128L175 55 151 143 0 239Z',steel,'#7866c6',2);
      path(c,'M0 197L146 112 130 136 0 229Z','#0c0828');
      path(c,'M0 220L129 140 78 180Z','#ab3bb3');
      c.restore();
    }
    // Split pauldrons with contrasting crystal bevels.
    path(c,'M83 86L149-19 219 37 377-57 346 67 440 29 347 181 267 222 127 175Z',steel,edge,3);
    path(c,'M149-19L159 69 216 50 377-57 300 79 220 129 127 175 88 81Z',silver);
    path(c,'M149-19L182 56 218 37 377-57 238 78 155 115Z','#28123e');
    path(c,'M440 29L321 129 127 175 267 222 347 181Z','#15113b',ice,2);
    path(c,'M440 29L321 129 127 175 333 149Z',silver);
    path(c,'M269 159L338 125 271 188 239 184Z','#fc2769');
    path(c,'M122 166L270 224 332 204 374 167 349 227 249 256Z',steel,'#997aff',2);
    c.restore();
  }
  // The face stays almost black. Only the slit of the eyes emits red.
  path(c,'M-111-64L-60-107 72-88 126-41 89 62 11 126 -80 73Z','#020518','#745bca',3);
  for(const side of [-1,1]){
    local(c,0,0,0,side,1);
    path(c,'M0-31L103-68 128-24 101 73 43 122 75 40 81-4 18 13Z',steel,ice,2);
    path(c,'M107-47L107 1 76 75 101 10Z',silver);
    path(c,'M0 123L0 35 21 55 69 31 46 89Z',steel,'#5e5098',2);
    path(c,'M0 119L48 74 66 41 67 71 29 113Z','#040619');
    path(c,'M18 12L80-9 57 17 33 22Z','#ff1745',red,3);
    glow(c,51,8,76,41,'#ff002d',.91,-.18);
    path(c,'M22 13L74-5 47 13Z','#fffcdf');
    glow(c,63,4,113,3,'#ff063b',.8,-.12);
    path(c,'M-1-49L-1-173 39-89 79-139 81-87 175-162 118-35 31-10 0 20Z',steel,edge,2);
    path(c,'M175-162L99-57 27-30 119-35Z',silver);
    path(c,'M79-139L38-61 72-81Z','#9b7ef4');
    path(c,'M0-49L0-173 44-52 0 20Z','#533a94',edge,1.4);
    path(c,'M0-157L19-52 0 20Z','#121532');
    c.restore();
  }
  path(c,'M0-109L21-51 0-19 -21-51Z','#fb115b','#ff8bad',2);
  spark(c,0,-54,16,'#ff1146');
  path(c,'M0 93L58 142 0 223 -58 142Z',steel,silver,5);
  path(c,'M0 114L33 145 0 196 -33 145Z','#fa0954');
  spark(c,0,146,29,'#ff0132');
  for(const s of [-1,1]){
    local(c,s*262,s===1?265:202,s===1?.12:.38,-s*(s===1?1:1.26),s===1?1:1.26);
    path(c,'M-85-75L-158 46 -32 109 91 43 53-59Z',steel,ice,3);
    path(c,'M-90-77L-105 17 -32 90 31 26 53-59 90 44 -31 113 -157 45Z','#080826','#937dda',2);
    path(c,'M-34-38L49-65 106-2 102 78 16 101 -39 40Z','#180e36','#7aa0ee',3);
    for(let i=0;i<5;i++){
      local(c,i===4?8:59+sin(i*.96)*24,i===4?-36:i*24-22,i===4?-1.03:-.42+i*.3,i===4?1.19:1);
      path(c,'M-12-12L28-22 72-14 97 20 61 6 21 14 -8 6Z',steel,edge,1.8);
      path(c,'M-12-12L28-22 72-14 97 20 67-6 26-12Z',silver);
      path(c,'M28-22L21 14 37-6Z','#0b0d26');
      c.restore();
    }
    c.restore();
  }
  c.restore();
  c.fillStyle=grad(c,0,481,0,708,'#4b72e200','#54b4f63a','#98faffb1');
  c.fillRect(0,481,1920,227);
  // Impact fractures radiate across the sloped dark ice barrier.
  local(c,...impact,.14);
  path(c,'M-276 203Q-226-54 55-111Q253-143 399 59L204 223 -93 263Z',
    grad(c,-45,-107,21,212,'#5cfaff6e','#0b09399e','#160b4414'));
  path(c,'M-276 203Q-226-54 55-111Q253-143 399 59',undefined,'#83ddffb5',3);
  for(let i=0;i<22;i++){
    const a=tau*i/22;
    const v=(d:number,offset=0):Point=>[cos(a+offset)*d,sin(a+offset)*d*.66];
    const d=r(130,308);
    const p=[v(8),v(77,r(-.15,.15)),v(91,.08),v(d*.61,-.07),v(d*.76,.01),v(d,-.04)];
    path(c,[...p,v(d*.8,.16),v(100,.17)],i%2?'#73baff27':'#110c3539');
    path(c,p,undefined,grad(c,0,0,...p[5],'#ffffef','#b1fdff','#5dddff00'),r(1,4));
    path(c,[p[3],v(d*.83,-.2),v(d*.91,-.18)],undefined,'#a8fbffaa',1.5);
    if(i%3)shard(c,...v(d,-.06),r(12,55),a+1.7,r(.21,.63),i%4===1);
  }
  c.restore();
}
