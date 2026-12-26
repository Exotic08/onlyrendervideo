import {C,grad,glow,oval,path,cos,sin,tau,local,random,project,spark,surface} from './paint';

// Render the cloud density field on a smaller plate. Domain warp breaks up
// the edges while keeping the opening in the storm behind the crown.
function storm(c:C){
  const r=random(1219), field=Float32Array.from({length:65536},()=>r());
  const sample=(x:number,y:number)=>field[(x&255)+((y&255)<<8)];
  function noise(u:number,v:number){
    const x=Math.floor(u),y=Math.floor(v),a=u-x,b=v-y;
    return (sample(x,y)*(1-a)+sample(x+1,y)*a)*(1-b)+(sample(x,y+1)*(1-a)+sample(x+1,y+1)*a)*b;
  }
  function clouds(x:number,y:number){
    let v=0;
    for(let i=0;i<7;i++){
      v+=noise(x,y)*.48*.54**i;
      const u=1.69*x+1.17*y;
      y=1.69*y-1.17*x;x=u;
    }
    return v;
  }
  const plate=surface(960,360),im=plate.createImageData(960,360);
  for(let y=0;y<360;y++)for(let x=0;x<960;x++){
    const u=x/133,v=y/56+sin(u*1.8)*.47+sin(u*3.3)*.13;
    const h=clouds(u,v+noise(u,v)*.74)+.19*cos(u*1.14)-.23*sin(y*.016)+y*.00093;
    const i=(x+y*960)*4,k=Math.max(0,Math.min(1,(h-.48)*5));
    im.data[i]=11+71*(1-k)+y*.07;im.data[i+1]=13+102*(1-k)+y*.09;
    im.data[i+2]=49+154*(1-k)+y*.19;im.data[i+3]=Math.min(227,Math.max(0,(h-.36)*1030));
  }
  plate.putImageData(im,0,0);c.drawImage(plate.canvas,0,0,1920,720);
}
export function sky(c:C){
  const r=random(512);
  c.fillStyle=grad(c,0,0,0,695,'#070c30','#202876','#327cba','#96eaff');
  c.fillRect(0,0,1920,720);
  for(let i=0;i<1250;i++){
    const x=r(0,1920),y=r(0,533),k=r()**5;
    oval(c,x,y,.35+k,.35+k,'#bdedffb0');
    if(k>.96)spark(c,x,y,r(1,5),'#52dfff');
  }
  c.save();c.globalCompositeOperation='lighter';
  for(let j=0;j<3;j++){
    for(let x=-100;x<2040;x+=2){
      const a=x*.006+j*.83;
      const base=177+104*sin(a)+43*sin(1.67*a+2.7)+49*j-98*cos(x*.003);
      const l=235+54*sin(a*6)+r(-18,18),k=.45+.13*sin(a*6)+r(-.06,.09);
      c.globalAlpha=k*(j===1?.64:.33);
      const hue=j===1?'#17f5ac':j===0?'#743afa':'#119ed5';
      const dx=(x-915)*.085;
      path(c,[[x,base+38],[x+dx,base-l]],undefined,
        grad(c,x,base+38,x+dx,base-l,hue+'00',[.09,hue+'cf'],[.22,hue+'64'],hue+'00'),4);
    }
  }
  c.restore();storm(c);
  glow(c,464,120,328,247,'#258cff',.45);
  glow(c,464,120,102,102,'#78e6ff',.84);
  local(c,464,120,-.42);
  path(c,'M15-43A45 45 0 1 0 38 25A41 41 0 0 1 15-43','#efffff');
  c.restore();spark(c,426,137,10,'#90eaff',-.08);
}

function tower(c:C,cx:number,z:number,w:number,h:number,near:boolean,clock=false){
  const r=random(Math.round(z+cx));
  // The two visible facets are projected separately, including all reveals.
  const side=cx>0?-1:1;
  const pt=(u:number,v:number,d=0)=>project(cx+side*w*u,h+v*w,z+w*d);
  const dark=near?'#071637':'#25438a',mid=near?'#214896':'#4061af',edge='#88dfff';
  const wall=(x:number,y:number,d:number,b:number,l:number,dy:number,col:string)=>{
    const s=(u:number,v:number)=>pt(x+d*u,y+v*l,b+dy*u);
    path(c,[s(0,0),s(1,0),s(1,-1),s(0,-1)],grad(c,...s(0,0),...s(1,0),dark,col),mid,1);
    for(let j=0;j<Math.floor(l);j++){
      if(j===0&&clock)continue;
      for(let i=0;i<5;i++){
        const t=(i+.5)/5;
        path(c,[s(t,(-j-.08)/l),s(t+.066,(-j-.24)/l),s(t+.066,(-j-.86)/l),s(t-.066,(-j-.86)/l),s(t-.066,(-j-.24)/l)],
          r()>.57?r()>.21?'#5bcaff':'#ffdb90':dark,mid,1.4);
        path(c,[s(t,(-j-.16)/l),s(t,(-j-.87)/l)],undefined,dark,1.5);
      }
      path(c,[s(0,-j/l),s(1,-j/l)],undefined,edge,1.3);
    }
    for(const a of [0,.04,.19,.8,.96,1]){
      path(c,[s(a,-1),s(a,0)],undefined,dark,3);
      path(c,[s(a,-1),s(a,0)],undefined,edge,.65);
    }
  };
  wall(.5,0,0,0,h/w,1,mid);
  wall(-.5,0,1,0,h/w,0,mid);
  const roof=clock?.86:1.2+r(0,1.7);
  for(const t of [-.45,.45,0]){
    const b=t?-.04:0,k=t?.121:.6,apex=pt(t,t?.63:roof,.26);
    path(c,[pt(t-k,b),apex,pt(t+k,b)],grad(c,...pt(t-k,b),...pt(t+k,b),dark,mid,dark),edge,1);
    path(c,[pt(t+k,b),apex,pt(t+k,b,.95)],mid,edge,1);
    path(c,[pt(t-.02,b),apex,pt(t+.05,b)],'#61c4ea9a');
    path(c,[apex,pt(t,(t?.63:roof)+.2,.26)],undefined,edge,1.6);
  }
  for(let j=0;j<h/w;j++){
    for(const k of [-.05,0,.016]){
      path(c,[pt(-.55,-j+k),pt(.55,-j+k),pt(.55,-j+k,1)],undefined,k===0?'#aef4ff':dark,k===0?2:3);
    }
  }
  for(let i=0;i<42;i++){
    const x=r(-.53,.53);
    path(c,[pt(x,0),pt(x+.016,-r(.03,.23)),pt(x+.021,0)],'#7cf5ff96');
  }
  if(clock){
    const [u,v]=pt(0,-.5), [x1,y1]=pt(.5,-.5),[x2,y2]=pt(0,0);
    c.save();c.transform((x1-u)/100,(y1-v)/100,(u-x2)/100,(v-y2)/100,u,v);
    oval(c,0,0,94,94,'#071432','#328ac8',6);
    for(const radius of [90,86,64,59,42,9]) oval(c,0,0,radius,radius,undefined,radius===90?'#d8ffff':'#7becff',radius%2?1:2);
    for(let i=0;i<60;i++){
      local(c,0,0,tau*i/60);
      path(c,[[0,-85],[0,i%5?-79:-63]],undefined,'#d3ffff',i%5?1.4:4);
      if(!(i%5))path(c,'M0-57L4-49 0-29-4-49Z','#39a5d9');
      c.restore();
    }
    for(const [t,len,width] of [[43199/43200,46,7],[3599/3600,73,4],[59/60,84,1.6]]){
      local(c,0,0,t*tau);
      path(c,[[0,15],[0,-len]],undefined,width<2?'#ff5280':'#eeffff',width);
      c.restore();
    }
    oval(c,0,0,6,6,'#fff');
    for(let j=0;j<5;j++){
      local(c,0,0,r(0,tau));
      path(c,'M-7-97L-16-79 -8-75 -23-48 -19-42 -31-23M-23-48L-32-49 -46-31',undefined,'#c0ffff',1.4);
      c.restore();
    }
    glow(c,0,0,161,161,'#10adff',.6);spark(c,-65,59,12,'#8bdfff');
    c.restore();
  }
}
export function castle(c:C){
  const r=random(92);
  for(const depth of [10400,6500]){
    for(let i=0;i<34;i++){
      const z=depth+r(-400,400);
      const x=(i*59-1000+r(-18,18))*z/1080;
      tower(c,x,z,r(180,520),r(400,1380)+Math.abs(x)*.08,false);
    }
    c.fillStyle=grad(c,0,260,0,695,'#7aeaff00','#60afffaa','#abfaffed');
    c.fillRect(0,260,1920,450);
  }
  tower(c,-3070,3680,416,830,true);
  tower(c,-2050,3600,330,940,true);
  tower(c,2700,3600,307,872,true);
  tower(c,2400,2900,389,1040,true);
  tower(c,-1880,2850,490,1325,true,true);
  c.fillStyle=grad(c,0,285,0,720,'#2769dd00','#2e89f543','#9efbff');
  c.fillRect(0,285,1920,435);
}
