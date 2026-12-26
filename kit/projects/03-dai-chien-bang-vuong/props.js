const midnight11=[80,4.4,-3.36]
function frostKing(x,z,size=1,anger=1,scarf=0,y=0){
 if(size<=0)return
 const [a,b,k]=at(x,y,z),s=k*size/150,w=.03*sin(3.2*t),f=E(0,1,anger)
 groundOval(x,z,.76*size,.39*size,'#20125183')
 save(a,b,s,roll+w);glint11(0,-144,179,lilac11)
 path('M-54 -71 Q-85 -45 -102 0 Q-47 22 0 5 Q71 16 100 1 L53 -89Z',lg(-94,-50,96,2,'#23123e','#632788','#451c6c','#1e1848'),ink,5)
 path('M-67 -92 Q-112 -61 -114 -28 Q-78 -7 -52 -30 Q-60 -58 -42 -73 M62 -91 Q90 -98 109 -64 Q103 -54 82 -54 L52 -41',vg(-98,-28,'#b883e1','#6637a0'),ink,5)
 path('M-61 -98 Q-49 -143 49 -153 Q61 -129 63 -81 L69 -7 Q14 18 -68 -4 Q-43 -38 -61 -98Z',lg(-61,-60,66,-60,'#44236f','#9460c6','#5f399e','#301648'),ink,5)
 path('M-45 -59 Q-35 -8 4 2 L-6 -70Z','#c08af74a',null)
 oval(-36,-2,32,13,'#3d215e',ink,4);oval(33,-1,31,12,'#3a2158',ink,4)
 face(0,f>.5?'mad':'sad',0,false,0,f>.5?.35:0)
 end()
 function face(x,expr,turn,keeper,sweat,open){
  save(0,-180,1,-w)
  path('M-68 -23 Q-76 37 -44 60 Q0 94 43 63 Q83 43 68 -26 Q0 -73 -68 -23Z',vg(-61,70,'#faffff','#c9eafd','#9982cf'),ink,5)
  path('M-75 -22 Q-96 -87 -65 -110 L-40 -81 L-6 -129 L26 -84 L59 -113 Q83 -71 74 -27 Q4 -54 -75 -22Z',lg(-77,-60,75,-70,'#3f3892','#a089f9','#91f5ff','#603e9c'),ink,5)
  path('M-4 -115 L26 -83 L1 -51 L-37 -80Z','#efffff90',null)
  prism11(-1,-71,17,frost11,-w)
  for(const d of [-1,1]){
   oval(d*27,1,16,12,'#524073',ink,3)
   oval(d*27,0,7,10,frost11)
   line([d*45,-17-9*f,d*13,-10+6*f],'#392253',6)
  }
  path(f>.5?'M-26 37 Q-5 22 27 39 Q3 52 -26 37Z':'M-17 37 Q0 48 18 34',f>.5?'#563464':null,ink,4)
  if(scarf>0){
   save();fx(scarf)
   path('M22 63 L59 65 Q51 97 65 116 L31 126 Q17 94 22 63Z',vg(60,123,'#ffbe47','#da631f'),ink,4)
   path('M-58 53 Q2 68 61 53 Q72 57 61 76 Q3 97 -61 76Z',vg(53,81,'#ffe19d','#ed8c2d'),ink,4)
   line([-48,63,-18,73,20,74,57,64],'#fff3ad',3);star(29,75,9,wht);end()
  }
  end()
 }
}
function snowGolem(x,z,rollAngle=0,noseDrop=0,tip=0){
 const [a,b,k]=at(x,0,z)
 groundOval(x,z,.78,.42,'#2b276c6b')
 save(a,b,k/142,roll);save(0,-64,1,rollAngle)
 const pearl=(x,y,r)=>rg(x-16,y-20,r*1.4,'#fffefb','#e7f7ff','#9fceff','#6682bd')
 oval(0,0,70,67,pearl(0,0,73),ink,4)
 oval(-4,-91,49,47,pearl(-4,-91,50),ink,3.5)
 oval(-4,-158,38,36,pearl(-4,-158,40),ink,3.5)
 line([-38,-99,-73,-132,-88,-126],'#683e51',7)
 line([39,-98,68,-135,86,-124],'#683e51',7)
 for(let i=0;i<3;i++)oval(-5,-103+i*28,6,6,'#413651',ink,2)
 path('M-42 -186 L-34 -220 L26 -214 L31 -186Z',vg(-222,-182,'#1e1645','#543671'),ink,4)
 oval(-6,-187,52,10,'#392256',ink,4);box(-36,-202,65,10,'#e84c58',ink,2,3)
 for(let i of [-1,1])oval(i*14-4,-163,5,5,'#2b2049')
 path('M-20 -147 Q-5 -139 13 -149',null,ink,3)
 if(noseDrop<.01)poly([-10,-154,4,-146,34,-149,-7,-161],'#f98c35',ink,2)
 end()
 if(noseDrop>.001){save(22+110*noseDrop,-229*(1-noseDrop)**1.6,1,4*noseDrop);poly([-10,0,26,-7,-10,-15],'#fa8f38',ink,2);end()}
 end()
}
function crystalCage(x,z,amount=1,crack=0,back=false){
 if(amount<=.004)return

 const r=1.04*min(1,.35+amount),top=2.6
 save();fx(min(1,amount))
 if(back){
  tile(x-r,.014,z-r*.72,x+r,z+r*.66,'#72e3f75c')
  for(let j=0;j<4;j++)seg([x+r*cos(j*T/4),.05,z+r*sin(j*T/4)-.18],[x+r*.67*cos(j*T/4+.23),top-.2,z+r*.66*sin(j*T/4+.23)-.18],'#60d4f98f',.046)
  ice11(x-r*.99,.012,z-.38,.34,.93,.93);ice11(x+r*.92,.014,z-.42,.35,1.04,.96)
 }else{
  let p=[[x-r,.08,z+.22],[x-r,1.97,z+.20],[x-.45,top,z+.31],[x+.43,top,z+.33],[x+r,2.05,z+.22],[x+r,.08,z+.22],[x+.37,.015,z+.64],[x-.56,.015,z+.61]]
  flat(p,'#77e9fb14')
  flat([p[0],p[1],p[2],[x-r*.71,2.04,z+.54],[x-r*.76,.028,z+.57]],'#dcffff3d')
  flat([p[3],p[4],p[5],p[6],[x+r*.65,2.03,z+.57]],'#5bdfff31')
  for(let j=0;j<p.length;j++)seg(p[j],p[(j+1)%p.length],j%2?'#a9ecff':'#e8fbff',.031)
  for(let i=0;i<2;i++)seg(p[2+i],p[7-i],'#d0f9ff6a',.017)
  if(crack>0){
   let v=[[x-.39,1.32,z+.72],[x-.27,1.20,z+.72],[x-.36,.98,z+.72],[x-.09,.79,z+.72],[x-.16,.56,z+.72],[x+.09,.31,z+.72]]
   for(let i=1;i<=Math.ceil(crack*5);i++)seg(v[i-1],v[i],'#f3ffff',.024)
   if(crack>.42){seg(v[2],[x-.51,1.03,z+.72],frost11,.02);seg(v[3],[x+.27,.67,z+.72],frost11,.02)}
  }
  for(let d of [-1,1])ice11(x+d*.77,.02,z+.46,.26,.31,.9)
 }
 end()
}
function towerClock(seconds,locks=0){
 const [x,y,z]=midnight11
 function pt(a,r,h=.0){return [x+r*sin(a),y+r*cos(a),z+h]}
 // The face and hands occupy the front plane of the tower's 3D clock.
 for(let j=0;j<60;j++){
   let a=T*j/60,big=j%5===0
   seg(pt(a,big?1.44:1.57),pt(a,1.66),big?'#ffd989':'#c8b7d1',big?.041:.014)
 }
 for(let [a,r,col,w] of [[-.115,.83,'#ffc857',.075],[.0,1.2,'#f8de9c',.057],[(seconds%60)*T/60,1.48,'#ff646e',.026]]) {
   seg(pt(a,-.21,.012),pt(a,r,.012),ink,w+.032)
   seg(pt(a,-.21,.017),pt(a,r,.017),col,w)
   if(w>.05)seg(pt(a,r-.18,.024),pt(a,r,.024),wht,.019)
 }
 let [u,v,k]=proj(pt(0,0,.032));oval(u,v,k*.079,k*.079,warm11,ink,2)
 for(let j=0;j<locks;j++){
   let a=T*(j+.5)/4,[u,v,k]=proj(pt(a,1.23,.20))
   save(u,v,k/142,roll);glint11(0,0,47,frost11)
   oval(0,-12,15,17,null,'#b7f5ff',6)
   box(-22,-6,44,28,vg(-6,24,'#a4f5ff','#306fc3'),ink,3,6)
   oval(0,5,4,4,'#38275f');poly([-3,7,3,7,5,15,-5,15],'#38275f')
   end()
 }
}
function pennant11(x,y,z,amount,col='#ff5f72'){
 let [a,b,k]=at(x,y,z),s=.97+.025*sin(t*14)
 save(a,b,k/145,roll-.17*amount)
 line([4,115,4,-129],ink,10);line([4,115,4,-129],'#ffda8a',5)
 path('M5 -120 Q52 '+(-154+s*22)+' 117 -127 L95 -99 L116 -77 Q58 -96 5 -62Z',lg(4,-110,111,-92,'#911746',col,'#bf1d56'),ink,4)
 lab('11A1',55,-92,25,wht,900,'Noto Sans','#92234b',3)
 prism11(4,-129,11)
 end()
}
function parcel11(x,y,z,a=0,r=.21){
 let [u,v,k]=at(x,y,z);save(u,v,k*r/26,a+roll)
 box(-25,-20,50,43,vg(-20,23,'#fc7d6e','#c43060'),ink,3.4,6)
 box(-27,-24,54,14,'#ff8b78',ink,3,3)
 box(-6,-24,13,46,warm11,null)
 path('M0 -23 C-26 -24 -19 -46 0 -28 C14 -53 27 -32 0 -23',null,warm11,4);end()
}
function kite11(x,y,z,s=1,b=0,model=false){
 let [u,v,k]=at(x,y,z);save(u,v,k*s/130,b+roll)
 glint11(0,0,100,model?frost11:rose11)
 path('M-130 4 Q-82 -50 -12 -47 L4 -64 L19 -43 Q88 -40 130 0 L33 4 L6 23 L-33 6Z',lg(-126,0,129,-10,model?'#5442a5':'#af2251',model?'#7ff6ff':'#ffe291',model?'#3879c8':'#db3559'),ink,4.5)
 poly([-115,0,-13,-39,0,19,-35,0],model?'#b9faff88':'#ffce9c88')
 line([-115,0,-13,-39,2,17,18,-36,117,0],'#fffdeacc',3)
 if(model){oval(6,-10,13,13,ink);oval(6,-10,7,7,frost11);for(let d of [-1,1])line([d*45,-22,d*74,-32,d*109,-22],wht,3)}
 end()
}
