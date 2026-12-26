import {C,Point,glow,grad,oval,path,spark,local,cos,sin,random,range,shard,stops,surface,tau} from './paint';
import {source,impact} from './plaza';

export function beam(c:C){
  const r=random(377);
  const a=Math.atan2(impact[1]-source[1],impact[0]-source[0]);
  const l=Math.hypot(impact[0]-source[0],impact[1]-source[1]);
  local(c,...source,a);
  c.globalCompositeOperation='lighter';
  for(let i=0;i<64;i++){
    const y=r(-250,250),d=r(.14,1.16)*l;
    path(c,[[0,r(-31,31)],[d,y],[d,y+r(1,22)]],grad(c,0,0,d,y,i%4?'#ff902125':'#38efff47','#ffae1100'));
  }
  glow(c,l*.48,0,l*.62,142,'#ff7a07',.66);
  glow(c,l*.53,0,l*.65,78,'#ffcc16',.76);
  for(let i=0;i<48;i++){
    const y=r(-61,58),t=r(-65,72),h=r(1,11);
    path(c,[[0,y],[l,t],[l*.58,t*.58+y*.42+h]],i%5?'#fb941569':'#23eaff93');
  }
  c.globalCompositeOperation='source-over';
  path(c,[[0,-27],[l,-31],[l,27],[0,23]],grad(c,0,-29,0,28,'#fff56f','#ffffe9','#ffffff','#fffec9','#ffdc34'));
  for(let j=0;j<6;j++){
    const t=j*2.17;
    const point=(i:number,k:number):Point=>{
      const f=i/160;
      return [l*f,(67+24*sin(f*3)+j*6)*sin(t+f*11.6)*sin(f*Math.PI)**.59+k*(4+j)*sin(f*23)];
    };
    const arc=range(161).map(i=>point(i,0));
    const tint=j%2?'#ffe638':'#37faff';
    path(c,arc,undefined,tint+'5a',13);
    path(c,[...arc,...range(161).reverse().map(i=>point(i,1))],tint);
    path(c,arc,undefined,'#ffffda',j===1?4:2);
    for(let i=0;i<7;i++)spark(c,...point(r(10,148),1),r(2,6),tint);
  }
  for(let i=0;i<235;i++){
    const x=r(-12,l),y=r(-160,160);
    path(c,[[x,y],[x+r(2,46),y+r(-6,6)]],undefined,i%3?'#fff2a8':'#79fcff',r(.3,2.7));
  }
  c.restore();
  local(c,...impact,0);
  for(let i=0;i<84;i++){
    local(c,0,0,r(0,tau));
    const h=r(44,306);
    path(c,[[0,0],[50,r(-13,13)],[h,0]],grad(c,0,0,h,0,'#ffffdf','#ffe559ab','#ff9f2200'));
    c.restore();
  }
  glow(c,0,0,180,170,'#ff9214',.89);
  glow(c,0,0,320,6,'#ffe69f',.72,-.08);
  spark(c,0,0,60,'#ffb023',-.08);
  c.restore();
}

export function signatures(c:C){
  const ice='#61ffff';
  local(c,678,690,-.18);
  c.transform(1,0,-.17,1,0,0);
  glow(c,0,0,163,78,'#00b7ff',.54);
  path(c,'M-72-36L60-36 72-24 72 39 -72 39Z','#052258bc',ice,2);
  path(c,'M-72-24H72M-61-12L-52-5 -61 2M-47 3H-36',undefined,ice,2);
  c.fillStyle=ice;c.font='bold 16px monospace';c.fillText('AI',-25,2);
  for(let j=0;j<4;j++){
    c.fillRect(-60,10+j*6,27+j%3*19,2);
    c.fillRect(5,10+j*6,11+j*3,2);
  }
  oval(c,39,-2,16,16,undefined,ice,1);
  path(c,'M39-24V20M16-2H62',undefined,ice,1);
  c.restore();
  for(const [x,y,a] of [[487,403,-.19],[560,451,.17]]){
    local(c,x,y,a);
    for(const d of [-1,1]){
      path(c,[[0,0],[d*42,-17],[d*34,4],[d*10,11]],'#111535',ice,1.5);
      oval(c,36*d,-15,20,3,undefined,ice,1.4);
    }
    path(c,'M-24-6L-13-15 14-15 22-4 11 13 -10 13Z','#162044',ice,1.2);
    spark(c,0,0,8,'#1befff');
    glow(c,0,0,58,29,'#008cff',.62);
    c.restore();
  }
  for(let i=0;i<6;i++)spark(c,1342+96*cos(2.95+i*.54),588+99*sin(2.95+i*.54),i%2?8:12,'#ff9f0d',.18);
}

export function finish(c:C){
  const r=random(2475);
  for(let i=0;i<1060;i++){
    const x=r(0,1920),y=r(0,1080),z=r()**4;
    const warm=y>489&&r()>.46;
    const theta=Math.atan2(y-743,x-900);
    const width=z*r(1,28);
    path(c,[[x,y],[x+width*cos(theta),y+width*sin(theta)]],undefined,warm?'#ffe879cc':'#e6ffffb5',.6+z*2);
    if(warm&&z>.58)glow(c,x,y,18,12,'#ff8414',.73);
  }
  const blur=surface(960,540);
  blur.scale(.5,.5);
  for(const [x,y,h,a] of [[41,217,146,1.04],[1814,921,143,-.62],[76,942,116,.62],[1866,342,85,-1.03],[519,1070,94,1.6],[1232,1012,51,-1.16],[1565,68,42,-1.4]]){
    shard(blur,x,y,h,a,.54);
  }
  for(let i=0;i<69;i++){
    const x=r(-40,1960),y=r(0,1100),h=r(4,24);
    if(x>380&&x<1570&&y<941)continue;
    const col=y>670?'#ff8a0f':'#6eebff';
    oval(blur,x,y,h,h,col+'89',col+'b5',2);
    glow(blur,x,y,h*2.5,h*2.5,col,.52);
  }
  c.save();c.filter='blur(6px)';c.drawImage(blur.canvas,0,0,1920,1080);c.restore();
  glow(c,815,758,568,184,'#ff9829',.18,-.13);
  glow(c,1241,283,345,150,'#ff093a',.23,-.19);
  glow(c,90,258,271,311,'#083cca',.23);
  const bloom=surface(480,270);
  bloom.filter='brightness(.76) contrast(240%)';
  bloom.drawImage(c.canvas,0,0,480,270);
  c.save();c.globalCompositeOperation='screen';c.globalAlpha=.22;
  c.filter='blur(13px)';c.drawImage(bloom.canvas,0,0,1920,1080);
  c.restore();
  c.fillStyle=stops(c.createRadialGradient(982,530,434,982,530,1140),'#04022200',[.67,'#09082722'],'#03051cc9');
  c.fillRect(0,0,1920,1080);
  c.fillStyle='#020516';c.fillRect(0,0,1920,20);c.fillRect(0,1060,1920,20);
}
