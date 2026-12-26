// Every gesture belongs to the shot clock. Floor contact stays in metres.
const PI11=Math.PI
function pose11(id,x,z,extra={}){
 const costume=class11[id]
 if(!costume)throw Error('Unassigned classmate '+id)
 const o={costume,feet:[[-42,2,0],[28,0,0]],expr:'warm',...extra}
 actor3(x,z,o,costume.heightScale||1)
}
function pair11(id,x,z,ids,clock,opts={}){
 for(let j=0;j<ids.length;j++)pose11(ids[j],x+(j-(ids.length-1)/2)*.84,z,typeof opts==='function'?opts(j):opts)
}
function sparkle11(x,y,z,col,age=0){
 lightWorld11([x+age*.12,y,z],.2,col)
 for(let j=0;j<2;j++){let a=age*1.8+j*PI11/2;seg([x,y,z],[x+.39*cos(a),y+.35,z+.39*sin(a)],col,.017)}
}
function classWall11(q){
 const ids=Array.from({length:37},(_,i)=>i+1),cols=ids.map(i=>class11[i].scarf)
 for(let j=0;j<4;j++)prism11(430+j*140,130+38*sin(j+q*5),17,cols[(j*9)%37],q*.25)
}
function act11(i,s,q,X){
 const u=t=>s-t
 let [a,b,z]=[0,0,0]
 const impact=(x,z,col=frost11,delay=2.9,span=.7)=>sprayWorld11([x,1.05,z],q-delay,col,span,30)
 switch(i){
 case 0:
  a=E(.05,.8,q); b=E(2.1,3.15,q)
  groundWorld11(3.4,-3.45,1.6,1.4,'#26376a66')
  // Let the 3D plaza evergreen keep its natural silhouette.
  for(let j=0;j<19;j++){let ang=j*2.4,yy=.4+(j%7)*.42,rr=.47+(j%4)*.2,xx=3.4+cos(ang)*rr,zz=-3.45+sin(ang)*rr
   let colors0=[warm11,rose11,frost11,'#92f5bb'];lightWorld11([xx,yy,zz],.09,colors0[j%4])}
  let [tipX,tipY]=at11(3.4,5.95,-3.48)
  prism11(tipX,tipY,39,warm11,.05*sin(q*2))
  pose11(0,0,.25,{feet:[[12,0,.06],[-17,0,-.08]],expr:'soft',wave:.4,open:.2,turn:-.05})
  title11('NGÔI SAO THỨ BA MƯƠI TÁM','Đêm Giáng sinh • 11A1',640,94,1,E(0,.7,q)*(1-E(3.5,4.6,q)))
  break
 case 1:
  {let [bx,bo]=walk11(4,0,3.55,4,-3.15,-1.17,q)
  pose11(4,bx,.2,{...bo,mirror:false,reach:[2.48,2.57,E(.12,.48,q)],headY:-5*E(2,2.45,q),turn:.16,expr:'curious'})
  pose11(0,.66,-.02,{wave:.38,feet:[[10,0,0],[-12,0,0]],expr:'amused',turn:-.08})
  flagWorld11(-2.1,1.66,.35,E(0,.8,q),'#ec4369');sparkle11(4.7,4,-1,warm11,q)
  break}
 case 2:
  pose11(0,.18+2.2*E(.1,2.1,q),-.12,{air:1.45*E(.1,2.1,q),feet:[[31,28,-.18],[-24,0,.16]],tilt:.24,reach:[2.55,2.75,1],turn:-.18,expr:'startled',sweat:.3,headY:3*sin(q*6)})
  for(let j=0;j<3;j++)beamWorld11([-.3+j*.18,1.8,-.5],[.8+j*.2,3.8,-.1],E(.2,1.9,q),j%2?lilac11:frost11,.7,.18*sin(q*5))
  for(let j=0;j<4;j++)lightWorld11([-.5+j*.33,1+q*.7,.2],.11,'#b9fbff')
  groundWorld11(.4,-.2,.8,.43,'#715da16e');snowfall11(.42);break
 case 3:
  towerClock(59.72+q*.28,4)
  king11(1.78,-.38,.94,E(.8,1.45,q))
  cage11(-1.33,.14,E(.05,.8,q),E(.9,1.5,q),true)
  pose11(0,-1.33,.14,{wave:.4,expr:'worried',open:.15,turn:.08})
  cage11(-1.33,.14,E(.05,.8,q),E(.9,1.5,q),false)
  for(let j=0;j<4;j++){let an=j*PI11/2+q*.3;lightWorld11([-1.33+cos(an),1.2,.14+sin(an)*.7],.16,lilac11)}
  break
 case 4:
  flagWorld11(-3.05,1.2,.18,E(0,.85,q))
  pose11(31,-2.15,.15,{reach:[2.5,2.7,1],arm:.28*sin(q*4),turn:.08,expr:'brave'})
  pose11(1,-.22,-.16,{reach:[2.38,2.48,1],expr:'focused',turn:.1})
  pose11(35,2.25,.05,{arm:-.35,reach:[2.88,2.85,E(.2,.65,q)],tilt:.07,expr:'determined'})
  if(q>2.8)beamWorld11([-.22,1.5,-.1],[2.1,1.28,.03],E(2.8,3.15,q),warm11,.06,.08)
  for(let j=0;j<5;j++){let a=q*.9+j*PI11/2.5;iceWorld11(3.15+Math.cos(a)*.5,.02,-.2+Math.sin(a)*.55,.28,.35,E(.18,.42,q)*(1-E(3.6,4.1,q)))}
  impact(2.55,.1,'#ffe388',3,.65);break
 case 5:
  {let [x,o]=walk11(7,0,3.7,4,-3.5,3.28,q)
   pose11(7,x,.13,{...o,feet:o.feet.map((v,j)=>q>2.25?[v[0]*.8,v[1],v[2]]:v),tilt:o.tilt+E(2.35,2.78,q)*.30,reach:[1.55,2.54,E(2.5,3,q)],expr:'oops'})
   pose11(16,3.9,-.38,{reach:[2.1,2.65,.9],expr:'laugh',arm:.2})
   flagWorld11(-3.4,1.5,-.12,.15,'#ed526c')
   for(let j=0;j<4;j++)lightWorld11([mix(-2.6,3.1,j/3),.025,1.15],.07,warm11)
   impact(3.27,.13,'#b6fbff',2.8,.65)}
  break
 case 6:
  {let d=E(0,1.35,q),x=mix(-2.9,1.8,d),ang=E(1.1,2.7,q)*PI11*.43
   pose11(16,x,.3,{...walk11(16,0,3.4,4,-2.9,1.8,q)[1],turn:-.22,reach:[1.3,2.7,E(1.4,2,q)],expr:'confident'})
   golem11(2.28,-.15,ang,E(.5,2.25,q),q)
   lightWorld11([2.05+E(.5,2.2,q)*.9,.58,-.02],.13,'#ffbd72')
   impact(2.3,-.15,warm11,1.7,.8)}
  break
 case 7:
  pose11(3,-1.68,.1,{reach:[2.4,2.65,1],expr:'focused',turn:.12})
  pose11(19,1.56,-.04,{reach:[1.34,2.4,1],expr:'determined',turn:-.14})
  beamWorld11([-1.15,1.82,.1],[1.34,1.82,-.05],E(.25,.82,q),frost11,.65,.08*sin(q*7))
  beamWorld11([-1.15,1.82,.1],[1.34,1.82,-.05],E(.82,1.2,q),warm11,.65,.07)
  tile(-2.35,0,-.1,2.38,.75,'#91ebfa1d')
  for(let j=0;j<4;j++)sparkle11(-1.12+j*.82,2,.12,wht,E(.4,3.7,q))
  break
 case 8:
  {let b=E(.6,2.6,q),x=mix(-.8,2.52,b),air=sin(PI11*sat(E(.2,3.4,q)))*1.45
   pose11(12,-3,.5,{feet:[[-15,0,0],[19,0,0]],reach:[1.4,2.4,.85],expr:'focused',turn:-.12})
   pose11(28,-.28,.43,{reach:[2.5,2.75,E(.4,.8,q)],air:.08,expr:'effort',turn:.08})
   pose11(24,x,-.03,{air,feet:[[-19,0,-.3],[30,0,.2]],reach:[2.2,2.55,.93],tilt:.24*sin(PI11*sat(E(.2,3.4,q))),turn:.1,expr:'astonished'})
   beamWorld11([-.15,.48,.36],[-.1,1.0,.1],E(.3,1.5,q),warm11,.7,.12)
   glint11(649,258+80*air,23,warm11)
   groundWorld11(-3,.5,.5,.31,'#26194870');groundWorld11(-.28,.43,.48,.3,'#2319496b')
   impact(x,-.03,warm11,2.15,1)
  }break
 case 9:
  pose11(33,-.92,.13,{feet:[[-29,0,0],[24,0,0]],reach:[2.45,2.7,1],expr:'determined'})
  pose11(37,.95,-.08,{reach:[1.3,2.7,1],expr:'determined'})
  for(let j=0;j<3;j++){let an=q*6+j*PI11/3;iceWorld11(-3+j*3.1,.025,-.3,.33,.73,E(.3,.65,q)*(1-E(3.2+j*.3,3.7+j*.3,q)));beamWorld11([-2+j*2,.35,.5],[(-1)**j*1.25,1.75,-.13],E(.5+j*.65,1.1+j*.65,q),lilac11,.16)}
  shieldWorld11(-.02,.95,.42,1.18,1.35,E(.2,1,q),frost11)
  impact(-.02,.95,'#ecfcff',3,.8);break
 case 10:
  {let side=q<1.4?-1:1,hop=E(2.55,3.25,q)*(1-E(3.25,4.1,q))
   pose11(6,.18+side*.86*(1-E(4,4.4,q)),.06,{air:.38*hop,feet:[[-22,0,.14],[24,0,-.14]],tilt:.17,turn:.16*side,reach:[2.6,2.65,E(.25,.65,q)*(1-E(3.15,3.8,q))],expr:'playful'})
   for(let j=0;j<3;j++){let dt=q-.5-j*1.1;beamWorld11([1.65*(j%2?1:-1),2.5,.2],[-1.1,1.1,.2],sat(dt/.45),lilac11,.22,.08)}
   let [xx,yy,k]=at11(0,.02,.05);groundWorld11(.18,.05,.48,.25,'#31255a63',.025)
   for(let j=0;j<7;j++){let a=q*2.3+j*T/7;save(640+260*cos(a),200+152*sin(a),1);glint11(0,0,7,warm11);end()}
  }break
 case 11:
  pose11(4,-1.52,.13,{reach:[1.2,2.5,E(.35,.75,q)],arm:-.2,expr:'mischief'})
  pose11(14,1.16,.04,{reach:[2.7,2.62,E(.8,1.2,q)],expr:'playful'})
  for(let j=0;j<6;j++){let u=E(.3,1.6,q);save(640+u*(j%2?120:-145),335+u*65+18*sin(j*9+q*4),1);glint11(0,0,9,j%2?warm11:rose11);end()}
  king11(2.65,-.36,.8,E(.8,1.2,q))
  sparkle11(2.65,2.1,-.35,warm11,E(.5,2,q));break
 case 12:
  pose11(2,-3.05,.65,{feet:[[-28,0,0],[25,0,0]],reach:[1.35,2.45,1],tilt:.17,expr:'effort'})
  pose11(5,-1.45,.1,{reach:[2.52,2.76,1],expr:'determined'})
  pose11(22,1.52,.17,{reach:[1.2,2.5,1],expr:'focused'})
  shieldWorld11(-.2,1.25,.12,1.75,1.6,E(.1,.86,q),warm11)
  for(let j=0;j<4;j++){let a=E(.1,2,q)*4+j*.8;beamWorld11([-2.4+j*.23,2.5,.3],[1.1,1.25,.13],E(.4+j*.16,1.4+j*.16,q),j%2?frost11:'#b1faff',.45,.09)}
  groundWorld11(-3.05,.65,.35,.2,'#25225570');impact(-.2,1.25,warm11,1.25,.8);break
 case 13:
  pose11(26,-1.4,.0,{reach:[2.48,2.55,1],expr:'gentle',palm:1,turn:.13})
  pose11(22,1.36,-.15,{reach:[1.2,2.6,1],expr:'hopeful'})
  for(let j=0;j<6;j++)lightWorld11([-1.4+j*.55,.55+1.45*E(.3,2.5,q),.24],.12,warm11)
  tile(-1.66,0,-1,1.75,.8,'#a1edff17')
  for(let j=0;j<5;j++)iceWorld11(-3.1+j*.47,.025,.48,.3,.9,E(.2,.8,q)*(1-E(3,4,q)))
  sprayWorld11([-2.25,.07,.4],q-3,wht,.9,18,.55);break
 case 14:
  pose11(18,-1.17,.06,{reach:[2.45,2.7,1],expr:'focused',turn:-.1})
  pose11(17,1.35,-.05,{reach:[1.65,2.65,1],expr:'thinking'})
  prism11(644,351+4*sin(q*2),29,frost11,q*.07)
  for(let j=0;j<5;j++){let x=-3.7+j*.23,y=1+.67*j
   seg([x,y,.16],[x+.73,y+.32,.16],j%2?'#94eaff':'#fff5ce',.032)}
  for(let j=0;j<4;j++){let a=q*1.6+j*PI11/2;groundWorld11(-2.4+j*1.35,.3,.45,.21,j%2?'#9e6bff4a':'#db9f5061',.021)}
  break
 case 15:
  {let f=E(.2,3.1,q)*(1-E(3.1,4.35,q)),rise=1.48*Math.sin(PI11*sat(f*.95))
   pose11(21,-1.3,.18,{reach:[2.58,2.72,1],arm:-.34*sin(q*3),expr:'brave'})
   pose11(8,1.38,.16,{air:rise,feet:[[-18,0,-.3],[28,8,.31]],tilt:.28*sin(q),reach:[1.55,2.7,E(.4,1.4,q)],headY:4*sin(q*3),expr:'joy'})
   kiteWorld11(1.28,2.4+rise,.38,.7,.32*sin(q),true)
   beamWorld11([-1.3,.8,.6],[1.3,2.25,.39],E(.6,1.6,q),lilac11,.85,.19*sin(q*7))
   groundWorld11(1.38,.16,.55,.27,'#1d194c67')
   break
   }
 case 16:
  pose11(34,-1.6,.13,{reach:[1.38,2.42,1],expr:'curious'})
  pose11(29,1.38,.12,{reach:[2.54,2.7,1],palm:1,expr:'focused'})
  kiteWorld11(-.1,2.05,-.1,.65,q*.15,true)
  for(let j=0;j<4;j++){let u=E(.25,2,q),v=E(1,3,q);beamWorld11([.2,2.1,-.1],[-.1-u*.4,1.7+v*.18,-.02],E(.4+j*.5,1+j*.5,q),warm11,.42,.09)}
  for(let j=0;j<5;j++)lightWorld11([-.1-j*.32,1.73-j*.06,-.03],.09,warm11)
  break
 case 17:
  {let f=E(.15,2.2,q)*(1-E(2.25,3.45,q)),x=mix(-3.05,-.2,E(.15,2.25,q)),skid=E(2.15,2.85,q)
   pose11(11,x,.12,{feet:[[-36,0,-.34],[29,0,.22]],tilt:.26,reach:[2.52,2.72,.86],arm:-.4*f,turn:-.14,expr:'surprised'})
   for(let j=0;j<7;j++)lightWorld11([mix(-2.5,.8,j/6),.08,.46+.04*j],.11,frost11)
   groundWorld11(x,.12,1,.33,'#d8f8ff38')
   const[px,py,pk]=at11(.9,2.2,.17);save(px,py,pk);for(let j=0;j<16;j++)glint11(-120+j*16,75+12*sin(j*5+q*7),4+(j%3),wht);end()
    break
   }
  case 18:
  pose11(10,-1.82,.15,{reach:[2.86,2.84,E(.3,.8,q)],expr:'determined',arm:-.25*sin(q*4)})
  pose11(32,1.55,.05,{reach:[1.22,2.65,E(1,1.45,q)],tilt:.18,expr:'bold'})
  cage11(2.65,-.25,1,E(1.8,2.7,q),true)
  pose11(0,2.65,-.25,{feet:[[-25,0,0],[20,0,0]],expr:'worried',wave:.3})
  cage11(2.65,-.25,1,E(1.8,2.7,q))
  for(let j=0;j<4;j++){let an=q*2+j*T/4;beamWorld11([-2,1.3,.25],[2.64+cos(an)*.5,1.4+sin(an)*.6,-.22],E(.1,.5,q),j%2?warm11:lilac11,.17)}
  impact(2.65,-.25,frost11,3,.7);break
 case 19:
  towerClock(59.5+q*.5,Math.min(4,Math.floor(E(.6,4.5,q)*4.8)))
  cage11(-1.35,.15,1,E(.5,2.1,q),true)
  pose11(0,-1.35,.15,{reach:[1.35,2.1,.18],expr:'soft',wave:.32})
  cage11(-1.35,.15,1,E(.5,2.1,q))
  king11(2.05,-.3,.79,E(2,3,q),0)
  for(let j=0;j<4;j++){let an=q*.6+j*T/4;beamWorld11([.25,1.3,.22],[1.4+Math.cos(an)*.7,3.2+Math.sin(an)*.4,-3.5],E(.4+j*.42,1+j*.42,q),frost11,.32,.08)}
  break
 case 20:
  towerClock(59+q,Math.floor(E(.4,4.8,q)*4))
  pose11(30,-1.45,.07,{reach:[1.25,2.65,E(.2,.6,q)],expr:'clever'})
  pose11(15,1.04,.13,{reach:[2.74,2.84,E(.95,1.45,q)],tilt:.08,expr:'strong'})
  for(let j=0;j<4;j++)if(j>0||q<2.9){let an=j*PI11/2;iceWorld11(.12+1.34*cos(an),.026,-3.45+1.34*sin(an),.25,.44,E(.2,.62,q)*(1-E(1+j*.55,2+j*.55,q)))}
  gearWorld11([1.2,.7,.35],.62,q*.9,warm11);impact(1.04,.13,warm11,2,.6);break
 case 21:
  towerClock(58.5+q,1)
  pose11(20,-2.45,.10,{reach:[2.55,2.8,E(.1,.6,q)],expr:'hopeful',palm:1})
  pose11(23,0,.10,{reach:[2.45,2.67,E(1,1.5,q)],expr:'warm'})
  pose11(25,2.4,.10,{reach:[1.22,2.55,E(2,2.5,q)],expr:'hopeful',palm:1})
  for(let j=0;j<3;j++)lightWorld11([-2.5+j*2.45,2.5,.14],.13,j===1?warm11:rose11)
  save();fx(E(0,.7,q));lab(q<1.4?'Cô':q<2.8?'Cô về':'Cô về nhé!',640,250,50,vg(200,310,'#fff4cb','#ffd348'),900,'Noto Sans','#302058',10);end()
  for(let j=0;j<6;j++)sparkle11(-2.7+j,2.3,.18,warm11,E(.2,2.7,q))
  break
 case 22:
  towerClock(57+q,0)
  pose11(9,-1.24,.08,{reach:[1.37,2.55,E(.3,.85,q)],expr:'focused'})
  pose11(13,1.28,.1,{reach:[2.74,2.82,E(1,1.5,q)],expr:'effort'})
  gearWorld11([-.45,1.15,.15],.67,-q*1.1,warm11);gearWorld11([.47,1.85,.15],.48,q*1.32,lilac11)
  prism11(638,329,22,frost11,q)
  break
 case 23:
  towerClock(56+q*.5,0)
  pose11(36,-2.1,.12,{feet:[[-32,0,0],[19,0,0]],reach:[2.82,2.84,E(.3,.7,q)],expr:'straining',tilt:.08})
  pose11(27,.32,.10,{reach:[1.32,2.7,E(.4,1,q)],expr:'determined'})
  gearWorld11([-.5,1.1,.18],.65,q*.8,warm11)
  beamWorld11([-.45,1.4,.12],[1.2,1.75,.08],E(.7,1.5,q),warm11,.55)
  bellWorld11([1.12,2.6,.06],.84,.22*sin(q*5))
  break
 case 24:
  towerClock(55.5+q*.4,1)
  pose11(27,-1.15,.1,{reach:[2.56,2.7,1],expr:'confused'})
  pose11(36,1.25,.12,{reach:[1.35,2.7,1],expr:'surprised'})
  king11(2.42,-.28,.87,E(.6,1,q))
  if(q<2.2)lightWorld11([2.42,2.45,-.28],.19,warm11)
  if(q>=2.2){const[px,py,k]=at11(2.42,2.45,-.28);save(px,py,k/125,.3);bellWorld11([0,0,0],.56,0);end()}
  cage11(-1.65,.17,1,.12,true);pose11(0,-1.65,.17,{expr:'worried',wave:.25});cage11(-1.65,.17,1,.12)
  break
 case 25:
  towerClock(12-E(0,3.5,q)*11.9,1)
  prism11(646,97,22,rose11,q*.15)
  snowfall11(.08)
  break
 case 26:
  towerClock(11.98-q*.004,1)
  cage11(-.62,.22,1,.54,true)
  pose11(0,-.62,.22,{headX:2*sin(q*3),expr:'warm',eyes:0,turn:.05})
  cage11(-.62,.22,1,.54)
  for(let j=0;j<3;j++)if(q>2.52+j*.54)sparkle11(-.62,.65,.22,warm11,q-(2.52+j*.54))
  break
 case 27:
  towerClock(11.95-q*.002,1)
  pose11(4,-1.42,.13,{reach:[2.5,2.6,E(.7,1.1,q)],expr:'bright',wave:.22})
  pose11(31,1.34,.04,{reach:[1.32,2.65,E(1.2,1.6,q)],expr:'gentle'})
  lightWorld11([-2.2,2.5,.12],.17,warm11)
  prism11(638,185+8*sin(q*2),29,warm11,q*.18)
  break
 case 28:
  towerClock(11.9,1)
  // Four precise spots from a central high wide shot; one golden star is unclaimed.
  let ids=[1,37,18,27]
  for(let j=0;j<4;j++){
   let x=-4.35+j*2.9,z=.11
   pose11(ids[j],x,z,{reach:[1.5,2.5,E(.35+j*.72,1+j*.72,q)],expr:'proud',celebrate:.55*E(.4+j*.55,1.1+j*.55,q)})
   let[px,py,k]=at11(x,2.7,z);save(px,py,k/160);glint11(0,0,68,class11[ids[j]].scarf);end()
   if(q>.4+j*.55)sparkle11(x,4.1,z,class11[ids[j]].scarf,q-.4-j*.55)
  }
  prism11(640,130,37,warm11,E(1.2,2.2,q));break
 case 29:
  pose11(4,-3.06,.16,{feet:[[-12,0,0],[15,0,0]],reach:[2.55,2.66,E(.2,.5,q)],expr:'gentle',wave:.16})
  pose11(31,-1.62,.08,{feet:[[-8,0,0],[8,0,0]],reach:[2.55,2.62,.7],expr:'proud'})
  pose11(33,.12,.06,{feet:[[-12,0,0],[15,0,0]],reach:[2.5,2.7,.63],expr:'joy'})
  pose11(21,1.72,.12,{reach:[2.55,2.73,.75],expr:'gentle',palm:1})
  pose11(15,3.2,.2,{reach:[2.4,2.7,E(.55,1,q)],expr:'warm'})
  beamWorld11([-3,1.4,.2],[3.2,1.55,.2],E(.4,2,q),warm11,.8,.2*sin(q*3))
  for(let j=0;j<9;j++)glint11(420+j*52,239+48*sin(j+q*3),9,class11[j+1].scarf)
  break
 case 30:
  cage11(-.65,.16,E(3.9,4.45,q),1-E(3.55,4.1,q),true)
  pose11(0,-.65,.16,{wave:.25,expr:'loving',open:.65,feet:[[19,0,0],[-14,0,0]]})
  cage11(-.65,.16,E(3.9,4.45,q),1-E(3.55,4.1,q))
  for(let j=0;j<6;j++)lightWorld11([-.62+.24*sin(j*2+q),.4+j*.31,.3],.10,warm11)
  impact(-.65,.16,warm11,3.7,.8)
  break
 case 31:
  bellWorld11([0,3.9,.36],1.15,.19*sin(q*4)*E(.4,.85,q))
  beamWorld11([-1.25,2.2,.14],[0,3.15,.36],E(.4,.95,q),warm11,.6,.12)
  towerClock(10+q*.45,0)
  for(let j=0;j<2;j++)gearWorld11([-.67+j*1.38,.9,.2],.53,(j%2?1:-1)*q*1.5,warm11)
  sparkle11(0,4.6,.2,warm11,E(.3,2.5,q))
  if(q>3.1)fireworks11(470,160,q-3.1,warm11)
  break
 case 32:
  pose11(0,.0,.28,{feet:[[-19,0,0],[18,0,0]],expr:'soft'})
  king11(1.92,.05,mix(.88,.48,E(1,3,q)),1-E(1,2.5,q),E(2.5,4,q))
  for(let j=0;j<9;j++){let a=q*1.3+j*PI11/4;glint11(678+76*cos(a),319+65*sin(a),6,j%2?lilac11:frost11)}
  break
 case 33:
  {let x=mix(-2.2,.5,E(.35,2.4,q))
   pose11(0,x,.18,{...walk11(0,0,2.1,3,-2.2,.5,q)[1],feet:[[-22,0,0],[19,0,0]],reach:[2.4,2.75,E(2.3,3.05,q)],expr:'gentle',headY:2*sin(q*2)})
   king11(1.55,.2,mix(.5,.37,E(2.5,3.8,q)),.12,E(2.25,3.15,q))
   beamWorld11([x,1.55,.2],[1.55,.9,.2],E(2.3,3.1,q),rose11,.45)
   lightWorld11([1.2,1.32,.2],.14,rose11)
  }break
 case 34:
  pose11(4,-1.72,.14,{reach:[1.25,2.58,E(.4,.8,q)],expr:'amused',turn:.1})
  pose11(14,.42,.06,{reach:[1.26,2.55,E(1,1.4,q)],expr:'grin'})
  pose11(0,2.15,.12,{reach:[2.52,2.66,E(1.65,2.1,q)],expr:'patient',palm:1})
  king11(3.18,-.26,mix(.39,.34,E(1,2,q)),.08,E(2,3,q))
  parcelWorld11(-2.6,1.5,.4,.16*sin(q*4),.12)
  parcelWorld11(-1.85,1.3,.43,-.1*sin(q*3),.12)
  for(let j=0;j<4;j++){let a=j*PI11/2+q*.5;lightWorld11([3.18+.4*cos(a),.32,.2+.3*sin(a)],.06,warm11)}
  break
 case 35:
  // Physically tiered platform rows and deterministic left-to-right alphabetical ID.
  const groups=[{ids:Array.from({length:13},(_,j)=>j+1),y:0,z:2.7},
    {ids:Array.from({length:12},(_,j)=>j+14),y:1.85,z:.18},
    {ids:Array.from({length:12},(_,j)=>j+26),y:3.7,z:-2.34}]
  // Paint the rear risers first so each near row occludes depth naturally.
  for(let r=groups.length-1;r>=0;r--){
   let row=groups[r],wid=row.ids.length,spread=13
   let lo=-spread/2-.42,hi=spread/2+.42
   flat([[lo,row.y-.31,row.z+.55],[hi,row.y-.31,row.z+.55],[hi,row.y-.31,row.z-.55],[lo,row.y-.31,row.z-.55]],r%2?'#637aa8':'#8269a5')
   seg([lo,row.y-.3,row.z+.55],[hi,row.y-.3,row.z+.55],'#fae1a2',.035)
   for(let j=0;j<wid;j++){
    let id=row.ids[j],x=(j-(wid-1)/2)*spread/(wid-1)+.045*sin(j*2.2+r)
    pose11(id,x,row.z,{platform:row.y,wave:.24,celebrate:.58*E(.25,1.6,q),expr:'joy',turn:.025*sin(j)})
    if(j%2===r%2)lightWorld11([x,2.5+row.y,row.z],.075,class11[id].scarf)
   }
  }
  pose11(0,0,3.82,{platform:.05,expr:'warm',celebrate:.46,feet:[[-13,0,0],[18,0,0]]})
  const[px,py,k]=at11(3.4,7.05,-3.48);prism11(px,py,31,warm11,.1*sin(q))
  for(let j=0;j<9;j++){let a=j*PI11/4.5;lightWorld11([1+1.8*cos(a),4.6+1.35*sin(a),-3.0],.13,[rose11,warm11,frost11][j%3])}
  title11('11A1 • ĐỦ BA MƯƠI TÁM','Giáng sinh an lành!',640,74,.72,E(.12,.85,q))
  if(q>3.5)fireworks11(420,140,q-3.5,rose11)
  if(q>3.8)fireworks11(874,125,q-3.8,warm11)
  break
 default: throw Error('Unknown scene '+i)
 }
}
