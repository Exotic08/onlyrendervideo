// All effect paths follow the same camera as the GL stage. Times are shot-local.
const frost11='#6feaff', warm11='#ffd453', rose11='#ff719e', lilac11='#c59bff'
function glint11(x,y,r,col){
 if(r<=0)return
 oval(x,y,r,r,rg(x,y,r,col+'91',col+'3a',col+'00'))
}
function prism11(x,y,r,col=warm11,theta=0){
 if(r<=0)return
 save(x,y,1,theta);glint11(0,0,r*2.6,col)
 star(0,2,r,col,ink,max(1,r*.10));star(0,0,r*.88,vg(-r,r,'#fffff4',col,'#ff9748'),wht,max(1,r*.07))
 for(let i=0;i<5;i++){save(0,0,1,i*T/5);poly([0,0,0,-r*.86,-r*.21,-r*.29],'#ffffff8b');end()}
 spark(0,0,r*.26,wht);end()
}
function light11(p,r=.17,col=warm11){
 let [x,y,k]=proj(p)
 prism11(x,y,k*r,col,.14*sin(4*t+p[0]))
}
function spray11(p,age,col=warm11,span=.95,n=26,speed=1){
 if(age<0||age>span)return
 const q=age/span,R=seed(888+n),[x,y,k]=proj(p)
 save(x,y,k/160);fx((1-q)**1.45)
 glint11(0,0,130*(1-q),col)
 oval(0,0,12+q*135,12+q*135,null,col,7*(1-q))
 for(let j=0;j<n;j++){
  const a=R()*T,v=(56+R()*265)*speed,w=R()*9+4
  save(v*q*cos(a),v*q*sin(a)-q*96+q*q*198,1,a+4*q)
  if(j%3===0)spark(0,0,w)
  else poly([-w*.55,-w*.7,w*.5,-w*.9,0,w*1.6],j%4===0?wht:col,'#ffffffbe',1)
  end()
 }
 end()
}
function beam11(a,b,f,col,arch=0,jag=0){
 if(f<=0)return
 let pts=[]
 for(let j=0;j<=26;j++){
  let q=j*f/26,lift=sin(Math.PI*q),p=proj(a.map((v,i)=>mix(v,b[i],q)+(i===1?lift*(arch+jag*sin(j*13.1+t*24)):0)))
  pts.push(p[0],p[1])
 }
 line(pts,col+'38',21);line(pts,col,9);line(pts,wht,3)
 glint11(pts.at(-2),pts.at(-1),36,col)
}
function pulse11(x,z,r,col,intensity=1,y=.032){
 if(r<=.02||intensity<=.005)return
 save();fx(sat(intensity))
 for(let n=0;n<2;n++)arc3(x,y,z,r*(1-.14*n),0,T,n?wht:col,n?.013:.035)
 for(let j=0;j<8;j++){let a=j*T/8+t;seg([x+r*cos(a),y,z+r*sin(a)],[x+1.08*r*cos(a),y,z+1.08*r*sin(a)],col,.04)}
 end()
}
function shield11(x,y,z,w,h,amount,col=frost11){
 if(amount<=0)return
 let pts=[]
 for(let i=0;i<6;i++){
  let a=i*T/6
  pts.push([x+w*sin(a)*amount,y+h*cos(a)*amount,z+.18*cos(2*a)])
 }
 flat(pts,col+'38')
 for(let i=0;i<6;i++){
  let a=pts[i],b=pts[(i+1)%6]
  seg(a,b,col,.061);seg(a,b,wht,.016)
  flat([a,b,[x,y,z+.15]],i%2?'#ffffff0d':'#ffffff2c')
  let p=proj(a);spark(p[0],p[1],8*amount)
 }
}
function ice11(x,y,z,width,height,alpha=1){
 if(alpha<=0)return
 save();fx(sat(alpha))
 let [a,b,k]=at(x,y,z),w=k*width,h=k*height
 save(a,b,1,roll)
 poly([-w*.5,0,-w*.6,-h*.72,-w*.1,-h,w*.53,-h*.81,w*.5,-h*.04],lg(-w*.5,0,w*.5,-h,'#364eae','#4cdbf7','#c0fbff'),'#233672',3)
 poly([-w*.5,0,-w*.16,-h*.68,-w*.1,-h,-w*.6,-h*.72],'#b7faff')
 poly([0,0,w*.22,-h*.52,w*.53,-h*.81,w*.5,-h*.04],'#3457b98a')
 line([-w*.59,-h*.72,-w*.14,-h*.65,w*.51,-h*.81,-w*.1,-h,-w*.59,-h*.72],wht,2.7)
 line([-w*.14,-h*.65,-w*.21,-h*.2],'#ddfcff',3)
 end();end()
}
function gear11(p,r,a,col){
 let [x,y,k]=proj(p)
 save(x,y,r*k/100,a)
 for(let i=0;i<12;i++){save(0,0,1,i*T/12);box(-14,-105,28,37,col,ink,4,4);end()}
 oval(0,0,84,84,vg(-80,80,'#fff4c3',col,'#b65a31'),ink,5)
 oval(0,0,66,66,'#35275b',wht,3)
 for(let i=0;i<6;i++){save(0,0,1,i*T/6);line([0,0,0,-68],col,12);end()}
 oval(0,0,22,22,col,ink,5);oval(0,0,10,10,ink);end()
}
function bell11(p,scale,angle){
 let [x,y,k]=proj(p);save(x,y,k*scale/120,angle+roll)
 glint11(0,60,163,warm11)
 oval(0,-8,15,19,null,ink,12);oval(0,-8,15,19,null,warm11,7)
 path('M-69 91 Q-45 76 -43 43 C-38 -13 38 -13 43 43 Q45 76 69 91 Q80 115 0 117 Q-80 114 -69 91Z',lg(-60,0,60,0,'#eb7634','#fff7ac','#ffc637','#d46927'),ink,4)
 path('M-42 55 Q-9 69 42 55 L48 69 Q0 83 -48 69Z','#dc3247',ink,2)
 oval(0,100,62,13,'#873853',ink,3)
 oval(-13*sin(2*angle),108,16,16,warm11,ink,3);spark(-24,24,11,wht);end()
}
function fireworks11(x,y,age,col){
 if(age<0||age>1.82)return
 let r=seed(636),q=age/1.82
 save(x,y);fx((1-q)**.64)
 for(let j=0;j<54;j++){
  let a=T*j/54,v=73+89*r(),f=1-(1-q)**3
  let p=v*cos(a),b=v*sin(a)
  line([p*(f-.12),b*(f-.12)+68*q*q,p*f,b*f+94*q*q],j%2?col:wht,2.3)
  spark(p*f,b*f+94*q*q,2+2*r(),col)
 }
 end()
}
function snowfall11(gale){
 const R=seed(1294),drift=17+gale*159
 for(let j=0;j<132;j++){
  let f=R()**2,width=.9+f*2.65
  let x=((R()*1600+drift*t*(.9+f)+14*sin(2*t+j))%1600)-100
  let y=(R()*800+t*(28+f*61))%800-40
  if(gale>.15)line([x,y,x+gale*width*6,y+width*1.5],'#d5f2ff88',width*.69)
  else oval(x,y,width,width,j%2?'#ecfaff82':'#f5feffb4')
 }
}
function flare11(q){
 if(q<0||q>.48)return
 save();fx((1-q/.48)**2*.54);box(0,0,W,H,'#fffbe1');end()
}
function title11(title,subtitle,x,y,scale,fade){
 if(fade<=0)return
 save(x,y,scale);fx(fade)
 lab(title,0,4,59,'#92263a',800,'Noto Sans','#24143e',14)
 lab(title,0,-1,59,vg(-30,32,'#fffdec','#fff5ac','#ffc43d'),800,'Noto Sans','#3a183a',4)
 lab(subtitle,0,64,28,wht,700,'Noto Sans','#24143e',7)
 for(let f of [-1,1]){line([f*142,64,f*194,64],warm11,2.2);spark(f*206,64,7)}
 end()
}
