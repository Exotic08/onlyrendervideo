// Cú sút góc vuông • Sân bóng khu phố
// Chạy bằng Node 20+ với @napi-rs/canvas và FFmpeg.
const {createCanvas, Path2D,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs');
for(let f of ['NotoSans-Regular','NotoSans-Bold','DejaVuSansMono-Bold'])if(fs.existsSync('fonts/'+f+'.ttf'))GlobalFonts.registerFromPath('fonts/'+f+'.ttf');
const W=1280,H=720, FPS=50, seconds=24, plane=createCanvas(1920,1080);
let c=plane.getContext('2d'), t=0,T=Math.PI*2;
const ink='#271456',vio='#34126a',wht='#fffaff',yellow='#ffca38',mint='#35d6c6',D='#152442',
{sin,cos,exp,sqrt,abs,max,min,pow}=Math;
function clean(){c.lineCap='round';c.lineJoin='round';c.textAlign='center';c.textBaseline='middle'}
clean();c.scale(1.5,1.5);
function save(x=0,y=0,s=1,r=0,sy=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,sy)}
function end(){c.restore()}
function mix(a,b,x){return a+(b-a)*x}
const sat=x=>min(1,max(0,x)),lin=(a,b,x=t)=>sat((x-a)/(b-a)),ease=x=>x*x*(3-2*x),E=(a,b,x=t)=>ease(lin(a,b,x)),pop=(a,d=.31,x=t)=>{let q=lin(a,a+d,x)-1;return 1+2.6*q**3+1.6*q**2};
function paint(f,s,l,p){if(f){c.fillStyle=f;p?c.fill(p):c.fill()}if(s&&l>0){c.strokeStyle=s;c.lineWidth=l;p?c.stroke(p):c.stroke()}}
function path(d,f=null,s=ink,l=4){paint(f,s,l,new Path2D(d))}
function line(a,s=ink,l=4){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);paint(null,s,l)}
function poly(a,f,s=null,l=3){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();paint(f,s,l)}
function box(x,y,w,h,f,s=null,l=3,r=0){c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,s,l)}
function oval(x,y,a,b,f,s=null,l=3,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,T);paint(f,s,l)}
function lab(str,x,y,size,col=ink,weight=800,font='Noto Sans',edge=null,l=6){c.font=weight+' '+size+'px "'+font+'"';if(edge){c.lineWidth=l;c.strokeStyle=edge;c.strokeText(str,x,y)}c.fillStyle=col;c.fillText(str,x,y)}
function colors(g,arr){arr.forEach((f,i)=>g.addColorStop(i/(arr.length-1),f));return g}
const lg=(x,y,X,Y,...a)=>colors(c.createLinearGradient(x,y,X,Y),a),vg=(y,h,...a)=>lg(0,y,0,h,...a),rg=(x,y,r,...a)=>colors(c.createRadialGradient(x,y,0,x,y,r),a);
function seed(n){return ()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296}}
function fx(a){c.globalAlpha*=a}
function shade(x,y,w,h,a=.3){save(x,y,1,0,h/w);oval(0,0,w,w,rg(0,0,w,'rgba(23,13,69,'+a+')','#21144500'));end()}
function star(x,y,r,f,s=null,l=2){let pts=[];for(let i=0;i<10;i++){let R=i%2?r*.48:r;pts.push(x+R*sin(i*T/10),y-R*cos(i*T/10))}poly(pts,f,s,l)}
function spark(x,y,w,col='#fff9be'){poly([x-w,y,x-w*.18,y-2,x,y-w*1.38,x+2,y-2,x+w,y,x+2,y+2,x,y+w*1.38,x-2,y+2],col)}
function cached(w,h,draw){const canvas=createCanvas(w,h),old=c;c=canvas.getContext('2d');clean();draw();c=old;return canvas}
function tree(x,y,k,random){save(x,y,k);let n=random;
path('M-17 0 Q-8 -58 -20 -123 L-70 -181 L-59 -185 L-11 -151 L-5 -218 L13 -219 L11 -131 L52 -166 L61 -157 L13 -98 Q9 -25 21 0 Z',lg(-18,0,16,0,'#674135','#94614c','#b6784b'),null)
for(let j=0;j<9;j++){let X=sin(j*2.4)*n()*91,Y=-152-j*11+n()*26,R=43+45*n();
oval(X,Y,R,R*.91,rg(X+24,Y-46,R*1.26,j%3?'#c1df43':'#83ce49',j%3?'#6fc347':'#56b34c','#21864c','#176148'));
for(let a=0;a<17;a++){let xx=n()*1.5-.75,yy=-(1-xx*xx)*.7+n()*.4;oval(X+xx*R,Y+yy*R,3+n()*6,3+n()*5,'#e2f97762',null,0,n()*4)}
}end()}
function cloud(x,y,k){save(x,y,k);for(let i=0;i<6;i++) oval(i*44,0-(i>1&&i<4?18:0),52,[12,27,46,38,24,10][i],'#fffdf1');end()}
function glove(x,y,r=0,open=false,skin=wht){
save(x,y,1,r);let f=skin===wht?vg(-14,20,'#fffffa','#f5efff','#dfd2f7'):skin;
if(open){
path('M -17 13 Q -22 9 -34 -6 Q -40 -20 -26 -16 L -18 -10 L -21 -36 Q -21 -46 -12 -44 Q -8 -43 -6 -34 L -5 -45 Q -3 -56 5 -50 Q 9 -49 9 -36 Q 14 -46 20 -40 Q 23 -37 22 -27 Q 32 -36 34 -22 L 30 3 Q 21 30 -6 23 Z',f,ink,3.8);
path('M-6 -34 L-4 -15 M9 -36 L8 -15 M22 -27 L20 -12 M-19 -10 Q-7 -9 -4 1',null,ink,3)
}else{
oval(0,0,23,22,f,ink,4)
for(let j=-1;j<=1;j++)oval(j*12,9+2*cos(j*2),9,14,f,ink,3,-.2)
oval(-15,-4,10,15,f,ink,3,.68)
}end()}
function gust(u,v,q,color='#a3f9ff'){
 if(q<=0||q>=1)return;
 save(u,v,1,0,.21);let R=19+405*q**.8;fx(1-q);
 for(let r of [R,R*.59]){for(let [l,f] of [[33,color+'44'],[17,color+'98'],[5,'white']])oval(0,0,r,r,null,f,l)}
 end();
 let n=seed(66);
 for(let i=0;i<18;i++){let s=i%2?1:-1, b=n(),h=n(),f=n();
 let x=u+s*(16+q**.82*b*235),y=v-7-q*(h*60+18)+f*6;
 save(x,y);fx((1-q)**.55);
 let r=(7+f*18)*Math.min(1,q*6+.25)*(1-q*.8);
 oval(0,0,r,r*.86,vg(-r,r,'#fff8e2','#ffcc9e'),'#b2795855',1.5);end()}}
function lines(x,y,q){
 if(q<=0||q>=1)return;save(x,y);fx(sin(Math.PI*q)**.5);let n=seed(36);
 for(let j=0;j<56;j++){
 save(0,0,1,j*.112+n()*.05);let z=330+n()*340-q*130;poly([z,0,z+420,-2-n()*12,z+650,14],lg(z,0,z+480,0,'#ffffff51','#fff'));end()}end()}
// Coordonnées métriques du terrain. X vers le but, Y en hauteur et Z vers la tribune.
let eye,right,up,front,F,roll,cosR,sinR
const unit=v=>v.map(a=>a/Math.hypot(...v)),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],diff=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
function camera(p,to,f=920,r=0){
 eye=p;front=unit(diff(to,p));right=unit(cross(front,[0,1,0]));up=cross(right,front);F=f;roll=r;cosR=cos(r);sinR=sin(r)
}
function proj(a){
 let v=diff(a,eye),d=dot(v,front),k=F/max(.02,d),x=dot(v,right)*k,y=-dot(v,up)*k
 return [640+cosR*x-sinR*y,360+sinR*x+cosR*y,k,d]
}
function at(x,y,z){return proj([x,y,z])}
function in3(p,margin=200){return p[3]>.05&&p[0]>-margin&&p[0]<1280+margin&&p[1]>-margin&&p[1]<720+margin}
function edge(a,b){
 let d=dot(diff(a,eye),front),e=dot(diff(b,eye),front)
 if(d<.08&&e<.08)return null
 if(d<.08)a=a.map((v,i)=>mix(v,b[i],(.08-d)/(e-d)))
 else if(e<.08)b=b.map((v,i)=>mix(v,a[i],(.08-e)/(d-e)))
 return [proj(a),proj(b)]
}
function seg(a,b,f,l=.03,w=.68){
 const ab=edge(a,b);if(!ab)return;let [A,B]=ab
 if((A[0]<-50&&B[0]<-50)||(A[0]>1330&&B[0]>1330)||(A[1]>770&&B[1]>770)||(A[1]<-50&&B[1]<-50))return
 line([A[0],A[1],B[0],B[1]],f,max(w,l*min(600,(A[2]+B[2])/2)))
}
function flat(points,fill){
 let p=[],a=points.at(-1),d=dot(diff(a,eye),front)
 for(let b of points){let e=dot(diff(b,eye),front)
 if((d<.12)!=(e<.12)){let q=proj(a.map((v,i)=>mix(v,b[i],(.12-d)/(e-d))));p.push(q[0],q[1])}
 if(e>=.12){let q=proj(b);p.push(q[0],q[1])}d=e;a=b}
 if(p.length>4)poly(p,fill)}
function tile(x,y,z,X,Z,f){flat([[x,y,z],[X,y,z],[X,y,Z],[x,y,Z]],f)}
function arc3(x,y,z,R,lo,hi,f,w){let prev;for(let i=0;i<=44;i++){let a=mix(lo,hi,i/44),p=[x+R*cos(a),y,z+R*sin(a)];if(prev)seg(prev,p,f,w);prev=p}}
function groundOval(x,z,dx,dz,f,y=.01){flat(Array.from({length:28},(_,i)=>[x+dx*cos(i*T/28),y,z+dz*sin(i*T/28)]),f)}
// Phông nền 3D và camera nhân vật dùng chung ma trận.
const data=new Uint8ClampedArray(1920*1080*4), view=new (require('@napi-rs/canvas').ImageData)(data,1920,1080)
function field(){
 if (process.argv[2]==='cams'){
  const ax=right.map((v,i)=>cosR*v+sinR*up[i]),ay=up.map((v,i)=>cosR*v-sinR*right[i])
  fs.writeSync(1,[...eye,...ax,...ay,...front,F,t<2.64?2.04:t>5.5&&t<6.88?2.08:t>20.88||t>=11.28&&t<13.56?1.62:t>8.39&&t<9.04?1.34:1.02].join(' ')+'\n');throw 42;
 }
 for(let i=0;i<data.byteLength;){
  let a=fs.readSync(0,data,i,data.byteLength-i)
  if(!a)throw Error("Video background closed");
  i+=a
 }
 c.putImageData(view,0,0)
}
// Nhân vật vẽ tách khớp. Đơn vị cơ thể 210 px / mét.
// Volume souple le long de la courbe de l'articulation
function form(a,base,w,dark,lit,arm,near){
 let [x,y,m,n,u,v]=a
 let L=Math.max(.001,Math.hypot(x-m,y-n)),R=Math.max(.001,Math.hypot(u-m,v-n))
 let bend=1+((x-m)*(u-m)+(y-n)*(v-n))/(L*R)
 let b1=arm?.57:.33,b2=arm?.58:.29
 let src=[x,y],el=[m,n],dst=[u,v]
 let lerp=(a,b,f)=>[mix(a[0],b[0],f),mix(a[1],b[1],f)]
 let pts=[src,lerp(src,el,(1-b1)*.55)]
 let aa=lerp(el,src,b1),bb=lerp(el,dst,b2)
 for(let i=0;i<=10;i++){let s=i/10;pts.push(lerp(lerp(aa,el,s),lerp(el,bb,s),s))}
 pts.push(lerp(dst,el,(1-b2)*.55),dst)
 let radii=pts.map((_,i)=>arm?[.53,.55,.54,.539,.53,.525,.524,.519,.518,.515,.511,.506,.5,.478,.42][i]:[.618,.61,.596,.588,.57,.551,.541,.535,.531,.525,.529,.534,.54,.523,.495][i])
 let angles=pts.map(([px,py],i)=>{
 let a=pts[max(0,i-1)],b=pts[min(i+1,pts.length-1)];return Math.atan2(b[1]-a[1],b[0]-a[0])
 })
 function offset(q,i,f=0){
 let a=angles[i],p=pts[i],r=w*radii[i]*q
 return [p[0]+cos(a+f)*r,p[1]+sin(a+f)*r]
 }
 const outline=new Path2D()
 for(let j=0;j<2;j++){
 for(let k=0;k<pts.length;k++){
 let i=j?pts.length-k-1:k,side=j?-1:1
 let p=offset(side,i,T/4)
 if(!j&&!k)outline.moveTo(...p);else outline.lineTo(...p)
 }
 let i=j?0:pts.length-1
 for(let k=1;k<=12;k++)outline.lineTo(...offset(1,i,(j?-.25:.25)*T-Math.PI*k/12))
 }
 outline.closePath()
 let fabric=arm?lg(x-24,y,u+24,v,lit,base,base,dark):vg(y-10,max(y+51,v),dark,base,base,dark)
 c.fillStyle=fabric;c.fill(outline)
 save();c.clip(outline)
 function along(q,lo,hi,cl,wd){
 let e=pts.map((p,i)=>offset(q,i,T/4)).slice(lo,hi)
 line(e.flat(),cl,wd)
 }
 along(-.72,0,15,'#16073b23',w*.44)
 along(-.84,2,15,'#20093419',w*.30)
 along(.48,0,15,'#a2b3ff0d',w*.45)
 along(.55,0,15,'#7bcfff18',w*.263)
 along(.62,0,14,'#aad6ff0f',w*.18)
 along(.84,0,15,arm?'#a6e2ff35':'#9cc8ff23',w*.091)
 if(arm){
 oval(x-7,y+2,16,16,rg(x-9,y+1,17,'#ffffff26','#ffffff00'))
 oval(x,y-5,30,30,rg(x,y-5,31,'#31105d35','#22104b00'))
 }
 let [px,py]=pts[7];save(px,py,1,angles[7]-1.57)
 oval(1,-4,w*.66,w*.69,rg(1,-4,w*.64,arm?'#d6eeff14':'#adbcf627','#ffffff00'))
 if(bend>.035){
 fx(min(1,bend*1.14))
 path('M-19 -6 Q-5 0 6 0 Q-4 4 -21 -1Z','#0f144e43',null)
 path('M-17 4 Q-10 6 -5 5',null,'#0e194633',1.6)
 path('M-13 0 Q-4 3 4 1',null,'#96baf629',1.3)
 }
 end()
 oval(u,v+19,46,46,rg(u,v+12,42,arm?'#ff916634':'#ffca9834','#ffc19800'))
 end()
 c.strokeStyle=ink;c.lineWidth=arm?3.35:3.0;c.stroke(outline)
}
function mitten(openness=0){
 let p=openness
 let fill=rg(-6,-11,38,'#fffaff','#fffbff','#f5edff','#d3c6f1')
 if(p>.02){
 // unfolding fingers
 save(0,1,.89+.11*p,0,.65+.35*p)
 let fingers=[[-15,-3,-16-7*p,-19-20*p],[-4,-9,-5-1*p,-20-29*p],[6,-9,8+4*p,-20-25*p],[15,-6,17+10*p,-17-16*p]]
 for(let [a,b,x,y] of fingers)line([a,b,x,y],ink,16.6)
 oval(0,1,21,22,ink,ink,3.5)
 for(let [a,b,x,y] of fingers){line([a,b,x,y],fill,10.7)}
 oval(0,1,20,20,fill)
 line([-11,8,-19,-2,-33,-12],ink,16.4);line([-11,8,-19,-2,-33,-12],fill,10.2)
 path('M-6 16 Q-14 12 -18 1 L-10 0 Q-2 5 -6 16',fill,null)
 path('M-20 -10 L-12 -6 Q-5 -4 -3 3',null,'#422160',2.2)
 path('M-6 14 Q13 15 16 1',null,'#c5bae776',3.65)
 end()
 }else{
 path('M-20 -7 Q-17 -23 -4 -23 Q17 -25 21 -8 Q25 -4 19 18 C16 25 10 25 6 22 Q-4 30 -10 23 Q-20 23 -20 15 Z',fill,ink,3.2)
 path('M-20 10 Q-9 19 -3 16 Q12 20 20 5 L18 17 Q13 25 7 19 Q1 27 -8 20 Q-16 24 -20 10','#cebfe748',null)
 path('M-7 7 Q-8 20 -9 23 M6 6 Q9 13 6 22',null,ink,2.5)
 path('M-16 -11 C-29 -10 -30 14 -20 14 Q-13 15 -10 4 Q-3 -5 -9 -8',fill,ink,3)
 }
}
function boot(near,val=90,theta=0){
 save(0,0,1,theta)
 let accent=near?'#2865f2':'#29439f',md=near?'#a4cafc':'#7685c6'
 for(let i of [-23,8,28,47])box(i,-6,9,7,'#455183',ink,1.7,2)
 path('M-31 -8 L-29 -35 Q-26 -52 10 -39 L23 -28 Q37 -17 52 -15 Q65 -10 62 -4 L-30 -3Z',lg(14,-52,-8,4,'#f9faff','#cedcfd',md,'#7775be'),ink,3.3)
 path('M-32 -33 L-18 -37 L-8 -13 Q7 -23 31 -14 L46 -19 L59 -13 L64 -5 L-31 -5Z',accent,ink,2.3)
 path('M-34 -11 Q5 -7 62 -11 L62 -5 Q44 2 -31 -3Z',near?'#fcfffb':'#b3c3ed',ink,2.2)
 path('M-24 -29 L-20 -25 M-13 -30 L-11 -24 M-6 -30 L-4 -24',null,'#210d5f',1.25)
 path('M-27 -6 Q11 -3 59 -8',null,'#8faaf4',1.2)
 path('M28 -12 Q36 -19 43 -17 Q48 -16 49 -13',null,'#c3f9ff',1.3)
 path('M27 -3 Q49 -4 59 -7',null,'#ffac727d',2.1)
 for(let i=0;i<4;i++){line([11+5*i,-40+i*4,6+i*5,-33+i*4],ink,4);line([11+5*i,-40+i*4,6+i*5,-33+i*4],'white',1.7)}
 if(near){
 box(-38,-44,51,21,'#18386c',ink,2,5);box(-35,-42,45,17,vg(-45,-20,'#2b5e9c','#071044'),md,.8,4)
 path('M-31 -29 L-31 -36 L-26 -36 M-28 -38 L-25 -36 L-28 -33',null,'#a7fafa',1.3)
 lab(val+'°',-8,-34,14,val==90?'#fff6be':'white',700)
 for(let j=0;j<4;j++)box(-33+j*9,-26,8,1,j<val/23?'#80f4ff':'#415ba6')
 save(-19,-16,1,(E(5.51,5.7)+E(5.81,5.96)+E(6.04,6.2))*.96);oval(0,0,6.4,6.4,'#9db7e3',ink,1.4);for(let a=0;a<T;a+=.57)line([4*cos(a),4*sin(a),6*cos(a),6*sin(a)],ink,.7);end()
 }end()
}
function face(d=1,expr='cool',turn=0,keeper=false,sweat=0,open=0){
 save(0,0,1,turn);oval(0,0,82,82,rg(12,-6,107,'#ffffff','#fffefe','#fffaff','#f8edf2','#cab0ec'),ink,3.7)
 save();c.beginPath();c.arc(0,0,80,0,T);c.clip()
 oval(1,99,102,101,rg(3,101,90,'#ff9a604b','#fbbc8d16','#fbd4ea00'))
 path('M-77 -13 Q-65 -79 8 -78 Q-44 -80 -73 -12', '#fffffff0',null)
 end()
 if(keeper){
 path('M-83 -1 Q-84 -74 -29 -81 Q42 -103 76 -44 L88 -26 L68 -30 L80 -9 Q31 -17 17 -48 Q16 -33 21 -23 Q-23 -25 -31 -46 Q-48 -11 -83 -1Z',vg(-76,-10,'#ae562b','#63233d'),ink,4)
 path('M-78 -35 Q-8 -64 77 -37 L83 -20 Q17 -40 -81 -17Z','#e53239',ink,3)
 line([-74,-26,-44,-35,-16,-38],'#ff8260',4)}
 let a=abs(d),profile=!keeper?E(.70,1,a):0
 save(d*43+11*profile,2,1-.34*a*a+.10*profile,0,1)
 for(let s of [-1,1]){
 if(s==1&&profile>.995)continue;
 let x=s*33+23*profile;save(x,1,s==1?1-profile:1,0,1)
 let slope=expr=='focused'?-s*.138:expr=='oops'?s*.18:s*.045
 save(0,expr=='shock'?-29:-22+1.5*sin(t*3.3),1,slope)
 path('M-17 1 Q-6 -2 15 0',null,vio,6.5);end()
 let blink=keeper?max(0,1-abs(11.366-t)/.056,1-abs(16.416-t)/.042,1-abs(21.396-t)/.075):max(0,1-abs(t-3.094)/.062,1-abs(t-5.028)/.06)
 save(0,0,1,0,1-.96*ease(blink))
 if(expr=='grin')path('M-16 6 Q1 -15 15 6',null,vio,5.7)
 else if(expr=='shock'||expr=='oops')oval(0,2,11,expr=='shock'?21:16,vio)
 else if(expr=='blink')path('M-16 0 Q0 7 15 0',null,vio,5)
 else {save(0,4,1,slope*.62);path('M-14 -2 C-13 17 12 17 14 -2Z',vio,vio,2);line([-20,-3,20,-3],vio,7);end()}
 end();end()}
 save(3.7*profile,28)
 if(expr==='grin'||open>0){path('M-20 -4 Q2 2 19 -6 Q15 21 -3 16 Q-13 14 -20 -4Z',vio,vio,2);oval(0,11,9,4,'#ff7d8c')}
 else if(expr==='shock')oval(0,4,9,13,vio)
 else if(expr==='focused')line([-6,2,6,1],vio,4.5)
 else if(expr==='oops')path('M-12 6 Q0 -5 12 6',null,vio,5)
 else path('M-14 1 Q-6 12 14 0',null,vio,5)
 end();end()
 if(sweat>0){save(d>0?-53:53,-18+42*sweat,min(1,5*sweat));path('M0 -16 Q-21 13 -2 14 Q15 13 0 -16Z','#88eafd',ink,2.2);line([-4,4,-3,9],wht,2);end()}
 end()
}
function shirt(g,d,o){
 if(o.costume)return winterCoat(o,d)
 let col=g?'#ff4834':'#0050ff',shade=g?'#c02039':'#002bc5',lit=g?'#ff8255':'#0689ff';
 if(!g){
 save(-52-(o.lag||0)*3,7+2*sin(13*t)+(o.hoodY||0),1,-.16+.027*cos(t*15)-.11*(o.lag||0))
 path('M0 52 Q-43 32 -30 -25 Q-24 -58 4 -40 Q34 -41 48 0 Q32 50 0 52Z',lg(-30,5,35,24,'#168eff','#0059f7','#002eca'),ink,3.7)
 path('M-13 34 Q-33 3 -15 -23',null,'#359bff',3);end()
 }
 path('M-47 7 Q-29 -16 13 -12 Q51 0 49 25 Q44 65 59 103 Q12 116 -56 103 Q-42 35 -47 7Z',lg(-56,50,47,28,shade,col,col,lit),ink,3.35)
 path('M-46 7 Q-4 -8 44 12 L48 32 Q12 48 -46 32Z',vg(0,41,'#19045e77','#05054300'),null)
 path('M-48 96 Q-27 74 -5 83 Q-37 85 -48 96',g?'#d4222b':'#004de4',null)
 path('M-41 92 Q-39 64 -40 55',null,'#c2ebff2b',3.7)
 path('M49 72 Q38 78 31 79',null,'#3229584b',1.9)
 save(d*27,0,1-.39*abs(d),.0)
 if(!g){path('M-25 11 L-10 0 L17 -1 L24 18',null,ink,7)
 for(let u of [-1,1]){let v=4*sin(t*5+u*.62)+(o.lag||0)*8, a=[u*25,14,u*17+v*.4,28,u*18+v,47];line(a,ink,9);line(a,'#57c3ff',4);oval(u*18+v,47,3,5,'#86d9ff',ink,1)}
 path('M-33 92 L-23 71 Q2 76 24 71 L34 92Z','#125aff',ink,2.7)}
 else{poly([-35,5,2,29,38,4,27,-8,-26,-5],'#f6ecbd',ink,3);lab('1',2,55,44,'#fffdeb',800);star(-29,34,11,yellow,ink,2)}
 end()
 path('M-56 96 Q-10 106 59 96 L60 111 Q0 119 -58 110Z',shade,ink,3)
}
function player(x,y,k,o={},shadow=false){
 let g=o.g,d=o.d??1,bob=o.bob||0,lean=o.lean||0,feet=o.feet||[[-23,6,0],[22,0,0]],swing=o.arm||0
 save(x,y,k,shadow?0:roll)
 if(o.mirror)c.scale(-1,1)
 let pelvis=-137-bob,side=g?0:E(.6,1,abs(d)),bent=o.tilt||0
 for(let i=0;i<2;i++){
 let [xx,yy,tilt]=feet[i],hx=lean+(i?8:-8),ankle=-yy-25*cos(tilt),ax=xx+25*sin(tilt)
 let u=ax-hx,v=ankle-pelvis,L=max(1,Math.hypot(u,v)),h=59.8**2-L*L/4
 let s=sqrt((h+sqrt(h*h+15500))*.5)*.93,dir=g?-.7:.97
 let Kx=hx+u*.5+v/L*s*dir,Ky=pelvis+v*.5-u/L*s*dir
 if(o.knee&&i){Kx=o.knee[0];Ky=o.knee[1]}
 let pts=[hx,pelvis,Kx,Ky,ax,ankle]
 if(shadow)line(pts,ink,39)
 else form(pts,i?'#1e3264':'#192751',34,i?'#111845':'#0d1032',i?'#345086':'#273f74',false,i)
 save(xx,-yy,g?-1:1,0,1);boot(!g&&i,o.val??90,tilt);end()}
 save(lean,pelvis,1,bent)
 function arm(near){
 let s=near?1:-1,hand=near?1:0
 let S=[s*(40-side*40),-81]
 let el=[s*61,-30],H=[s*59,17],wave=0
 if(!g){
   let b=swing*s,run=o.run||0,shoulder=s*(39-side*44)+b*8.6
   S[0]=shoulder
   let back=.88*run
   let A=b*.86-.23*side-back*.41
   el=[shoulder+55*sin(A),-81+55*cos(A)]
   let fore=.36*side+(b-.16*(o.lag||0)*s)*.75+run*.68-.14*s
   H=[el[0]+51*sin(fore),el[1]+51*cos(fore)]
   if(o.kick){let q=o.kick,v=o.follow||0
   el=[mix(el[0],near?33-73*v:-56+61*v,q),mix(el[1],near?-46-4*v:-64+11*v,q)]
   H=[mix(H[0],near?78-122*v:-93+146*v,q),mix(H[1],near?-64+69*v:-35-41*v,q)]}
   if(o.celebrate){let a=o.celebrate
   el=[mix(el[0],(86+8*sin(t*6.4))*s,a),mix(el[1],-106+10*sin(t*7.4+s*.72),a)]
   H=[mix(H[0],(118+9*sin(t*7.4+s))*s,a),mix(H[1],-155+13*sin(t*7.4+s*.7-.42),a)]}
 }else{
   let breath=sin(t*4)
   el[0]+=s*breath*2;H[0]+=s*breath*4
   if(near&&o.wave>0){
    let a=o.wave,h=1-.94*E(16.26,16.66)+.78*E(21.66,22.45)
    wave=h*(.4*sin(13.4*t-.36)+.073*sin(6.7*t))+.059*sin(16*t)*h
    el=[mix(el[0],94+6*sin(t*7)*h,a),mix(el[1],-62+4*sin(t*7.6)*h,a)]
    let phi=mix(.03,2.69-.68*wave-.07*h*sin(13.4*t+.45),a)
    H=[el[0]+61*sin(phi),el[1]+61*cos(phi)]
   }
 }
 if(o.costume){
   const p=near?o.reach:o.left
   if(p){
    const [a,b,w]=p
    el=[mix(el[0],S[0]+55*sin(a),w),mix(el[1],S[1]+55*cos(a),w)]
    H=[mix(H[0],S[0]+55*sin(a)+51*sin(b),w),mix(H[1],S[1]+55*cos(a)+51*cos(b),w)]
   }
 }
 let dark=g?'#bb2432':'#0736c8',color=g?'#ff482c':near?'#025afd':'#0046d4'
 if(o.costume){dark=o.costume.dark;color=near?o.costume.col:o.costume.mid}
 if(shadow)line([...S,...el,...H],ink,39);else form([...S,...el,...H],color,36,dark,o.costume?o.costume.lit:g?'#fe9358':near?'#087aff':'#015ce6',true,near)
 const a=Math.atan2(H[1]-el[1],H[0]-el[0])-Math.PI/2
 save(H[0],H[1],1,a)
 box(-17.8,-10,35.6,16,o.costume?o.costume.scarf:g?'#ce2b35':'#1048e7',ink,3,3)
 for(let j=-12;j<=12;j+=5)line([j,-7,j,-.5],'#24136072',1.4);end()
 const open=o.costume?(near?o.palm:0):g&&near?E(.45,.88,o.wave):0
 let gangle=g&&near?(-1.48*E(.05,.45,o.wave)+E(.45,.98,o.wave)*(1.48+wave)):a
 save(H[0]-sin(a)*14,H[1]+cos(a)*14,g?.91:.78,gangle+.09*(o.lag||0)*s)
 mitten(open||0);end()
 }
 arm(false);save(0,-108,1-.18*side,0,1.034);shirt(g,d,o);end()
 arm(true);save(d*8+(o.headX||0),-165+(o.headY||0),g?.964:(t>=7.68&&t<8.4?.86:.92))
 if(o.costume)winterHead(o,d,(o.turn||0)-bent*.78,shadow)
 else face(d,o.expr,(o.turn||0)-bent*.78,g,o.sweat||0,o.open)
 end();end()
 end()
}
const silhouette=createCanvas(900,970),sc=silhouette.getContext('2d')
function actor3(x,z,opts={},k=1){
 let floorY=(opts.platform||0)+.013
 let [a,b,K,D0]=at(x,floorY,z),sz=K/210*k
 if(D0<.05||!in3([a,b,K,D0],480*sz+100))return
 let air=opts.air||0
 // ombre articulée, projetée au sol
 let old=c;c=sc;sc.resetTransform();sc.clearRect(0,0,900,970);clean()
 player(450,920,2,opts,true)
 sc.globalCompositeOperation='source-in';box(0,0,900,970,'#221325');sc.globalCompositeOperation='source-over';c=old
 let rad=1.92,sh=(u,v)=>at(x+.945*(v+air)+u,floorY,z-1.18*(v+air))
 let s0=sh(0,0),su=sh(1,0),sv=sh(0,rad)
 save();if(opts.costume)fx(opts.platform?.24:.55);c.transform((su[0]-s0[0])*k/420,(su[1]-s0[1])*k/420,(s0[0]-sv[0])*k/(420*rad),(s0[1]-sv[1])*k/(420*rad),s0[0],s0[1])
 // Soft penumbra on the cast silhouette
 for(let [dx,dy,o] of [[0,0,.244],[-4,0,.125],[4,0,.125],[0,-5,.119],[0,5,.119],[-9,7,.044],[8,-8,.044]]){
 save();fx(o);c.drawImage(silhouette,-450+dx,-920+dy);end()
 }
 end()
 if(opts.feet)for(let [dx,dy,tilt] of opts.feet){
 let cx=x+(dx+9)*k/210
 let h=air+max(0,dy-abs(sin(tilt))*32)/210
 let delta=at(cx,.013,z),fall=exp(-h*9)
 let sx=(dx+9)*sz*(opts.mirror?-1:1)
 let X=a+sx*cosR,Y=b+sx*sinR-min(7,dy)*sz+1.58*sz
 save(X,Y,1,roll)
 shade(0,0,sz*97,max(2,sz*(12+48*h)),.56*fall)
 shade(0,1,sz*70,max(1.5,sz*(6.5+19*h)),.84*fall)
 end()
 }
 let v0=at(x,air+floorY,z)
 player(v0[0],v0[1],sz,opts)
}
// Ballon sur une sphère. Les faces viennent d’un icosaèdre tronqué.
const pan=(()=>{
 let V=[],hex=[],penta=[],phi=(1+sqrt(5))/2
 for(let a of [-1,1])for(let b of [-phi,phi])V.push([0,a,b],[a,b,0],[b,0,a])
 let cuts=(a,b)=>unit(V[a].map((x,i)=>x*2+V[b][i]))
 for(let i=0;i<12;i++){
 let P=V[i],adj=V.map((Q,k)=>k).filter(k=>abs(Math.hypot(...diff(P,V[k]))-2)<.01)
 let A=unit(cross(P,[1,0,0])),B=unit(cross(A,P))
 let az=k=>Math.atan2(dot(B,V[k]),dot(A,V[k]))
 adj.sort((a,b)=>az(a)-az(b))
 penta.push(adj.map(j=>cuts(i,j)))
 for(let d=0;d<5;d++){let a=adj[d],b=adj[(d+1)%5]
 if(i<a&&i<b)hex.push([cuts(i,a),cuts(a,i),cuts(a,b),cuts(b,a),cuts(b,i),cuts(i,b)])}
 }
 return [...hex,...penta].map(p=>p.flatMap((a,i)=>[a,unit(a.map((x,j)=>x+p[(i+1)%p.length][j]))]))
})()
function orb(cx,cy,r,ang=0,q=1){
 save(cx,cy,r/100,0,r/100*q)
 oval(0,0,100,100,rg(-25,-39,153,'#ffffff','#fffffc','#fbf8fc','#cfceed','#8393c2'))
 save();c.beginPath();c.arc(0,0,99.9,0,T);c.clip()
 const rot=ang*.88-.92,w=ang*.61+.37,v=.24
 function turn([x,y,z]){
 let a=x*cos(rot)-z*sin(rot),b=x*sin(rot)+z*cos(rot),d=y*cos(v)-b*sin(v)
 return [a*cos(w)-d*sin(w),d*cos(w)+a*sin(w),y*sin(v)+b*cos(v)]
 }
 for(let face of pan){
  let p=face.map(turn)
  if(p.every(a=>a[2]<0))continue
  let pts=[]
  for(let [x,y,z] of p){
   let rr=z>=0?100:100/Math.hypot(x,y)+4
   pts.push(x*rr,y*rr)
  }
  poly(pts,p.length==10?'#11214a':null,'#101435',2.25)
 }
 oval(0,0,101,101,rg(-35,-48,152,'#ffffff5a','#ffffff04','#311d4200','#16104629'))
 oval(-33,-52,25,9,'#ffffff56',null,0,-.63)
 oval(0,96,125,89,rg(14,120,114,'#ff944094','#ffb27124','#fff3e000'))
 path('M-87 38 Q-55 101 20 93 Q-43 101 -77 66Z','#e6baff4b',null)
 end()
 oval(0,0,100,100,null,ink,3.15)
 end()
}
const BX=1.55,BZ=2.85,bR=.185
function flight(time=t){
 let q=sat((time-8.68)/7.52)
 let u=q===0?0:q<.18?.18*q+.3526*(1-(1-q/.18)**1.72):q<.68?.385+.18*(q-.18):.475+.18*(q-.68)+.4674*pow((q-.68)/.32,1.56)
 let a=u*Math.PI/2,X=10-BX,Z=1.39-BZ
 let x=BX+.5*((X-Z)*sin(a)+(X+Z)*(1-cos(a))),z=BZ+.5*((X+Z)*sin(a)-(X-Z)*(1-cos(a)))
 let y=bR+4*1.10*u*(1-u)+1.52*u
 if(time>=16.2){
 let h=time-16.2,impact=1-(1-lin(0,.185,h))**1.19
 x=10+1.315*impact-.99*E(.18,.95,h)
 y=1.705-.2*impact-1.32*lin(.15,.81,h)**2
 if(h>.81)y=bR+.32*abs(sin((h-.81)*10))*exp(-(h-.81)*3.68)
 z=1.39-.34*impact-.26*E(.2,.97,h)
 }
 return [x,y,z]
}
function ball3(time=t,trail=0){
 const [x,y,z]=flight(time),P=at(x,y,z),rad=bR*P[2]
 if(!in3(P,rad*2))return
 let dx=y*.88,dz=-y*1.12;
 let B=at(x,0,z)
 for(let m=0;m<5;m++)groundOval(x+dx,z+dz,.179+.024*m,.13+.017*m,'#2411321d')
 shade(B[0],B[1],B[2]*.345,.04*B[2],.85*exp(-4*(y-bR)))
 if(trail&&time>8.68&&time<16.43){
 for(let i=1;i<=6;i++){
 let n=i/6,prev=proj(flight(time-.33*n)),p=proj(flight(time-.33*(n-.1667)))
 for(let j of [-1,0,1]){
 let off=j*rad*.64;save();fx(trail*(1-n*.86));line([prev[0],prev[1]+off,p[0],p[1]+off],j?'#e1feff':'#77efff',max(1,rad*(j?.09:.46)*(1-.78*n)));end()}}
 }
 orb(P[0],P[1],rad,(time<8.68?-.81:time<16.6?-.81+(time-8.68)*8.1:63.342+2.7*(1-exp(-(time-16.6)*3))),1-.14*max(0,1-abs(time-16.38)*9))
}
// But en trois dimensions. Filet déformé autour de la balle, puis amortissement.
const gate=2.37,high=2.32
function cage(){
 let n=t-16.286,stretch=n<0?0:n<.096?E(0,.096,n):cos((n-.096)*26)*exp(-(n-.096)*6)
 let white='#fffef0',net='#f7ffffc9'
 let point=(y,z)=>[10.89+.17*(1-y/high)+.68*stretch*exp(-((y-1.55)**2+(z-1.08)**2)*1.7),y,z]
 function wire(g,a,b){let p=g(0);for(let i=1;i<=b;i++){let q=g(i/b);seg(p,q,net,a,.7);p=q}}
 for(let j=0;j<=26;j++){let z=gate*(j/13-1);wire(u=>point(u*high,z),.011,12);seg([10,high,z],point(high,z),net,.012)}
 for(let i=0;i<=13;i++){let y=i*high/13;wire(u=>point(y,(u*2-1)*gate),.011,20)
 for(let z of [-gate,gate])seg([10,y,z],point(y,z),net,.012)}
 for(let z of [-gate,gate]){
 seg(point(0,z),point(high,z),'#99a4af',.051)
 for(let j=1;j<=6;j++)seg([10+j*.174,0,z],[10+j*.145,high,z],net,.012)
 for(let y of [0,high])seg([10,y,z],point(y,z),'#e6eff4',.055)
 }
 seg(point(high,gate),point(high,-gate),'#d0e3ff',.057)


}
function post(){
 function pipe(a,b){
 seg(a,b,'#3c4467',.135);seg(a,b,'#8994b4',.118);seg(a,b,'#ebedf7',.105);seg(a,b,'#fffdf2',.086)
 }
 for(let z of [-gate,gate]){pipe([10,0,z],[10,high,z]);for(let y of [.06,.27])seg([10,y,z],[10,y+.095,z],'#f23e42',.125)}
 pipe([10,high,-gate],[10,high,gate])
}
function flag3(z){
 seg([10,0,z],[10,1.06,z],'#fffaf0',.032)
 let p=at(10,1.08,z)
 if(in3(p)){save(p[0],p[1],p[2]/100,roll);poly([0,0,36,6+sin(t*8)*3,0,23],'#ff4236','#a32234',1);end()}
}
function board(x,y,z,zoom=1){
 let p=at(x,y,z);if(!in3(p,600))return;save(p[0],p[1],p[2]*zoom/145,roll)
 for(let side of [-1,1]){box(side*103-5,21,10,410,lg(side*103-5,0,side*103+4,0,'#253654','#90acb8','#293952'))}
 box(-180,-88,360,177,'#142040','#374373',7,9);box(-174,-82,348,165,null,'#8ecbe2',3,6)
 box(-173,-80,346,43,vg(-80,-37,'#eb5030','#ff8b42'));lab('CHUNG KẾT',0,-59,32,'#fffefa',900)
 let score=t<16.4?'1':'2',z1=1+.2*max(0,1-abs(t-16.6)*4)
 lab('●',0,-1,14,'#ffee93');lab('●',0,27,14,'#ffee93');lab(score,-83,15,100*z1,'#6de8ff',700,'DejaVu Sans Mono');lab('1',80,15,100,'#ff9058',700,'DejaVu Sans Mono')
 end()
}
function fan(color,i=0){
 let n=seed(2+i)
 return cached(178,328,()=>{
 save(88,305,.85)
 for(let s of [-1,1]){line([s*21,-92,s*26,-14,s*32,-11],ink,34);line([s*21,-90,s*26,-18],D,28);line([s*29,-8,s*37,-8],wht,13)}
 box(-49,-202,98,126,vg(-202,-72,color,'#27335f'),ink,4,12)
 for(let s of [-1,1]){let y=i%2?-246:-120,x=s*88;line([47*s,-175,x,y],ink,32);line([47*s,-175,x,y],color,25);oval(x,y,15,17,'white',ink,4)}
 oval(0,-242,71,71,wht,ink,5)
 if(i%3!==2){path('M-71 -231 Q-93 -325 9 -320 Q83 -309 75 -225 L41 -268 L37 -242 L20 -271 L-51 -266Z',i%3?'#673746':'#1a2755',ink,3)}
 for(let s of [-1,1]){oval(s*28,-232,9,13,ink);line([s*28-10,-239,s*28+10,-239],ink,4)}
 path('M-15 -209 Q0 -185 15 -209Z',ink,ink,3)
 end()})
}
let fans=['#ed4437','#1fc290','#f79d33','#ffe029','#2c67ee','#ab48ca'].map(fan)
function audience(){
 // Loa sân và bảng tỉ số đứng sau vạch cầu môn.
 for(let [x,z] of [[8.86,-5.05],[13.11,5.13]]){
 let p=at(x,0,z)
 if(in3(p,800)&&!(t>=13.56&&t<15.08)){
 for(let a of [0,2.09,4.18])seg([x,.8,z],[x+.45*cos(a),.02,z+.45*sin(a)],'#211c2b',.034)
 seg([x,.39,z],[x,1.67,z],'#362e37',.032)
 save(p[0],p[1],p[2]/125,roll)
 box(-41,-281,80,108,lg(-45,0,33,0,'#2b2730','#2d2932','#15131c'),'#1c1821',2,4)
 box(-39,-280,21,105,'#342d39')
 for(let a of [0,1]){let y=a?-208:-258,r=a?23:15;oval(9,y,r,r,rg(11,y,r,'#100e19','#231f2c','#3b3742'),'#0d0b12',3);oval(9,y,r*.39,r*.39,'#3e3545','#1b1823',2)}
 end()}
 }
 if(t<13.56||t>=15.08)board(11.93,3.35,-4.64,1.14)
}
function rail(){
 for(let x=-9;x<12;x+=.4)seg([x,0,7.78],[x,.668,7.78],'#197847',.04)
 for(let y of [.11,.669]){seg([-10,y,7.78],[12,y,7.78],'#135034',.081);seg([-10,y+.025,7.78],[12,y+.025,7.78],'#1a9653',.035)}
}
function keeper(){
 let u=E(11.43,12.04),j=E(16.37,16.93),l=E(21.29,21.81),wave=E(11.61,12.03)
 let shock=E(16.31,16.45)-E(16.47,16.92),breath=sin(4.52*t)
 let d=-.68+.49*u+.62*j-.56*l+.059*sin(3*t)+.164*shock
 let lean=-10*u+19*j-10*l+9*shock
 actor3(9.67,-.25,{g:true,d,wave,turn:-.111*u+.222*j+.042*sin(5.1*t)*l-.105*shock,expr:t<11.38?'focused':t<16.415?'grin':t<21.415?'shock':'cool',sweat:E(21.44,22.69),feet:[[-51,5,0],[49,0,0]],bob:2.23*breath-11*(E(11.38,11.58)-E(11.58,11.9))+13*shock-8*l,lean,tilt:-.035*u+.017*sin(5.62*t)*wave+.055*shock+.054*l,headY:1.24*sin(4.52*t-.52)+7*l,headX:1.3*sin(4.9*t)+7*shock},1.035)
}
function pitch(g=true){
 field();audience();cage();if(g)keeper();post()
}
// Actions. La phase d'appui reste fixe dans les coordonnées du terrain.
function steps(s0,s1,steps,from,to,sign=1){
 let h=lin(s0,s1)*steps,i=min(steps-1,Math.floor(h)),p=h-i,dx=(to-from)/steps,go=sign===1
 let settle=go?E(0,.54,h):E(0,.48,h)*(1-E(steps-.48,steps,h))
 let x=from+h*dx,wave=sin(Math.PI*p),feet=[],a=go?1:.51
 for(let k=0;k<2;k++){
 let swing=(i+k)%2==1,xx=(i+.5)*dx+from
 let f=go?p-.84*sin(T*p)/T:ease(p)
 if(swing)xx+=dx*(2*f-1)
 let toe=(go?.86:-.4)*sin(T*p)*(.62+.38*cos(Math.PI*p))
 let lift=swing?(go?59:31)*wave**1.56*(go?1+.29*cos(Math.PI*p):1):0
 feet.push([(xx-x)*210,(lift)+(k?0:7),swing?min(toe,lift/62):0])
 }
 return [x,{feet,bob:((go?13:8)*(sin(Math.PI*(p-.24))**2-.51))*settle,arm:cos(Math.PI*h-.24)*sign*(go?.96:.55)*settle,turn:.024*sin(Math.PI*h-.6)*settle,run:go?settle:0}]
}
function kickpose(){
 const start=-1.36,stop=.909,runA=7.42,runB=8.49
 let x=.92,o={d:1,feet:[[-33.39,7,0],[33.39,0,0]],expr:'cool',bob:1.82*sin(t*4.42),tilt:.023*sin(t*4.42),arm:.064*sin(t*3.51)}
 if(t<2.64){let lift=E(.82,1.22)-E(1.53,1.93),brake=E(1.225,1.372)-E(1.372,1.77);o.feet[1]=[33.39+7*lift-6*brake,lift*15+8*brake,-.195*lift-.102*brake];o.bob-=lift*7;o.lean=-9*brake;o.arm=.34*lift-.18*brake;o.tilt=-.054*lift;o.lag=.66*brake}
 else if(t<3.23){o.bob-=6*E(2.97,3.2);o.turn=.13*(1-E(2.77,3.28))}
 else if(t<4.73){
 let r=steps(3.23,4.73,5,.92,start,-1)
 x=r[0];Object.assign(o,r[1]);
 let p=E(3.23,3.53),v=E(4.43,4.73)
 o.feet[0][0]+=14.49*(1-p)-14.49*v
 o.feet[1][0]+=-14.49*(1-p)+14.49*v
 let h=lin(3.23,4.73),p1=5*Math.PI*h,s1=sin(Math.PI*h)**.42
 o.tilt=-.058*sin(Math.PI*h)+.021*s1*cos(2*p1)
 o.bob=-4.7*cos(2*p1-.28)*s1-6*(1-E(3.23,3.43))
 o.arm=.44*cos(p1-.3)*s1;o.lag=.62*sin(p1-.45)*s1
 o.headY=2.6*sin(2*p1-.65)*s1;o.headX=1.72*sin(p1-.71)*s1
 o.turn=.029*sin(p1-.26)*s1+.128*(E(4.21,4.6)-E(4.61,4.73))
 o.hoodY=-3.45*sin(2*p1-.7)*s1
 }else if(t<runA){
 let f=lin(4.78,5.15),q=E(6.73,7.38);
 x=start;o.feet=[[33.39+21.875*ease(f),7+18*sin(Math.PI*f)**1.4,-.14*sin(T*f)],[-33.39,0,0]]
 o.expr='focused';o.tilt=.08*E(4.85,5.27)+.13*q
 o.turn=.24*(E(4.85,5.36)-E(6.44,6.84));o.bob+=-16*q-5*sin(f*Math.PI);o.arm-=.26*q
 }else if(t<runB){
 let last=E(8.33,8.49)
 x=mix(-1.19+2.706*(t-7.67),stop,last)
 function leg(i,startT,endT,prev,next){
  let p=lin(startT,endT),h=sin(Math.PI*p),f=p-sin(T*p)/T
  let pitch=.97*sin(T*p+.088)*(.78+.183*cos(Math.PI*p))*h**.315
  let px=mix(prev,next,f),lift=54*h**1.53*(1+.38*cos(Math.PI*p))
  return [(px-x)*210,max(lift,(pitch>0?54:-22)*sin(pitch))+(i?0:5),pitch]
 }
 let phase=(t-7.805)/.269,pi=Math.PI*phase
 o.feet=[t<7.91?leg(0,7.5,7.805,-1.57,-.42):leg(0,7.967,8.348,-.42,1.055),leg(1,7.742,8.077,-1.16,.319)]
 o.tilt=.124+.021*cos(2*pi-.85);o.expr='focused';o.run=1
 o.bob=8.8*cos(2*pi+.49)-4
 o.arm=.75*cos(pi-.28);o.lag=sin(pi-.28)
 o.headY=-3.5*sin(2*pi-.35);o.headX=1.7*sin(pi-.24)
 o.hoodY=5.1*sin(2*pi-.85);o.turn=.013*cos(pi-.43)
 if(t>=8.155){
 let b=E(8.155,8.49);o.kick=b;o.bob-=(19+o.bob)*b;o.tilt=mix(o.tilt,.061,b)
 let heel=E(8.225,8.49)
 o.feet[1]=[mix((.319-x)*210,-118,heel),83*heel,.99*heel]
 let a0=o.feet[1][0]+25*sin(.99*heel),a1=-83*heel-25*cos(.99*heel),px=-137-o.bob
 let u=a0-8,v=a1-px,L=Math.hypot(u,v),h=59.8**2-L*L/4,r=sqrt((h+sqrt(h*h+15500))*.5)*.902
 o.knee=[mix(8+u*.5+v/L*r,-31,heel),mix(px+v*.5-u/L*r,-65,heel)]
 o.bob+=9*(E(8.154,8.275)-E(8.275,8.38))-5*(E(8.284,8.373)-E(8.373,8.47));o.turn+=.093*b;o.lag=mix(o.lag,.77,b);o.headY*=1-b;o.headX*=1-b;o.hoodY*=1-b
 }
 }else{
 // Follow the thigh first, then the ankle. Interpolate position and velocity across impact.
 let q=lin(8.49,8.68),v=lin(8.68,8.993),r=E(9.05,9.57)
 let thigh=ease(lin(8.49,8.776)),shin=q*q*(1.18-.18*q),up=1-(1-v)**2.39
 let recoil=E(8.532,8.723)-E(8.723,9.034)
 x=stop+.127*ease(q)+.131*ease(v)+.05*r
 o.feet=[[(1.055-x)*210,5,0],[-118+132*shin+105*up-88*r,83-66*ease(q)+121*ease(v**.685)-138*r,.99-.936*shin-1.095*up+1.041*r]]
 o.bob=-19+10*ease(q)+10*ease(v)-1*r;o.kick=1-r;o.follow=E(8.636,8.936)*(1-r)
 o.expr='focused';o.tilt=.061-.258*recoil-.022*thigh+.049*r
 o.knee=[-31+96*thigh-42*r,-65-19*ease(q)-56*up+67*r];o.arm=-.15*r
 o.turn=.093*(1-ease(q))-.047*sin(Math.PI*v);o.headY=4.38*sin(Math.PI*q)-4.6*sin(Math.PI*v)
 o.hoodY=-6*sin(Math.PI*q)+8*sin(Math.PI*v);o.lag=.77*cos(Math.PI*thigh)
 if(t>9.56){
 o.d=1-.79*E(17.8,18.92)-.17*E(19.55,20.44);o.expr=t<16.2?'oops':'grin'
 o.arm=-.15+.08*sin(t*5);o.celebrate=pop(18.35,.35);o.tilt=.042*sin(8*t);o.turn=-.086*E(18.5,19.1)+.04*sin(7*t)
 o.lag=sin(t*3.7)*.17;o.headY=-1.7*cos(t*5.4);o.hoodY=.83*sin(4*t)
 if(t>18.52){
 let u=(t-18.56)/.85,phi=((u%1)+1)%1,h=lin(.05,.6,phi),jumps=min(2,max(0,Math.floor(u)))
 let air=4*h*(1-h),load=sin(Math.PI*lin(.55,.83,phi)),push=sin(Math.PI*lin(.83,1,phi))
 o.air=(.256-jumps*.047)*air
 o.feet=[[-36-18*air,7+32*air,.54*air],[34+17*air,24*air,-.27*air]]
 o.bob=-26*load-8*push+6*air;o.celebrate=.96-.41*load+.07*air
 o.lag=sin(T*(phi-.1));o.hoodY=8*o.lag;o.headX=2.8*cos(T*phi);o.headY=-6.45*sin(T*phi-.22)
 o.tilt=.072*sin(t*6.88)-.041*load;o.turn=-.09+.062*cos(T*phi)
 o.lean=6*sin(t*5.63);delete o.knee
 }
 }
 }
 o.val=t<5.64?0:t<5.91?30:t<6.16?60:90
 if(t>4.85&&t<4.99||t>10.55&&t<10.65||t>19.36&&t<19.46)o.expr='blink';actor3(x,BZ,o)
}
const glow=cached(1280,720,()=>{box(0,0,W,H,rg(643,344,830,'#fff8de00','#fff8de00','#2a12380b','#12113a40'))})
function flash(a,d){save();fx((1-lin(a,a+d))**2*.75);box(0,0,W,H,'#fffbba');end()}
function strike(){
 let u=lin(8.68,9.11)
 let o=at(BX,.01,BZ),p=at(BX,bR,BZ)
 if(u>0&&u<1) {
 save(o[0],o[1],1,roll);fx(.94*(1-u)**.7)
 save(0,0,1,0,.164)
 oval(0,0,278,278,rg(0,0,278,'#ffffec9f','#b8fbff73','#a4eaff00'))
 for(let i of [1,.72]) {
 let a=(1-(1-u)**2.5)*355*i
 for(let [w,col] of [[39,'#b9eff427'],[19,'#fffdee71'],[6,'#ffffff']])oval(0,0,a,a,null,col,w*(1-u*.7))}
 end()
 for(let side of [-1,1]){
 let r=seed(side*4281)
 for(let j=0;j<7;j++){
 let dv=r(),z=r(),dx=r(),k=(.24+.91*(sin(u*2.14))**.57)*(.4+.63*z)
 let xx=side*(15+(45+132*dx)*pow(u,.71))+u*24,yy=-5-(18+48*dv)*u
 save(xx,yy,k,-side*.13)
 let rad=21
 oval(0,0,rad*2,rad,rg(0,-4,rad*1.56,'#fffbf4cf','#fff5ec85','#ffffff00'))
 oval(0,-3,rad,rad*.93,vg(-20,18,'#fff4daee','#efb585d3'),'#8f584c77',1.24)
 path('M-13 -7 Q-8 -19 2 -16 M-2 -9 Q6 -15 11 -8',null,'#fff9e8b0',2)
 end()}}
 end()
 }
 if(u>0&&u<.7){
 save(p[0],p[1],pop(8.68,.2))
 fx(1-u/.7)
 let n=seed(3)
 for(let i=0;i<19;i++){save(0,0,1,T*i/19)
 let d=55+n()*90,r=70+n()*129;poly([r,-4,r+d,0,r,4],i%2?'#fffdac':'#fff');end()}
 end()}
 if(t>8.68)flash(8.675,.044)
}
function replayMarks(){
 let f=E(13.52,13.78)*(1-E(14.8,14.98)),q=lin(8.68,16.2)
 for(let i=0;i<100*q;i++){
 let p=flight(8.68+7.52*i/100),u=flight(8.68+7.52*min(q,(i+.66)/100))
 seg([p[0],.08,p[2]],[u[0],.08,u[2]],'#fff8ae',.078)
 }
 if(t>=13.53&&t<14.98){save(176,126,f);box(-105,-56,210,112,'#121d61ec','#ebfaff',5,16)
 line([-77,19,-77,-19,-39,-19],'#86fffa',8)
 poly([-49,-35,-27,-19,-49,-3],'#86fffa')
 lab('90°',36,-3,52,'white');end()}
}
function cheer(){
 let n=seed(135)
 for(let j=0;j<106;j++){let x=n()*1520-120,y=((t-16.1)*(.46+n()*.47)+n())*850%975-120,s=.28+n()*.8
 save(x+43*sin(t*4+j),y,s,5*t+j);box(-5,-9,10,19*sin(t*7+j),['#ff5a44','#ffcd2a','#65fff1','#fdfaff','#537cfe'][j%5]);end()}
}
function scene(){
 if(t<2.64){
 let q=lin(0,2.64)
 camera([1.57,.221,4.6],[1.32-.05*q,.195,2.85],1360+101*q,-.008)
 field();kickpose()
 let gap=.98*(1-E(.095,1.37))-.026*(E(1.09,1.37)-E(1.37,1.88))
 let p=at(BX+gap,bR+.057*abs(sin((t-.509)*8.18))*(1-E(.28,1.379)),BZ)
 let h=bR+.057*abs(sin((t-.509)*8.18))*(1-E(.28,1.379))
 for(let k=0;k<4;k++)groundOval(BX+gap+h*.84,BZ-h*1.12,.18+.023*k,.14+.023*k,'#22132528')
 shade(p[0],at(BX+gap,.01,BZ)[1],p[2]*.277,19,.81);shade(p[0],p[1]+bR*p[2],p[2]*.17,7,.54*exp(-(h-bR)*40))
 orb(p[0],p[1],bR*p[2],gap/bR-.81)
 }else if(t<5.52){
 let u=lin(2.64,5.52)
 camera([-1.44-.70*u,2.23-.17*u,12.99-.22*u],[3.76-1.31*E(3.17,4.87),1.937-.174*u,2.22],1117+22*u)
 pitch();kickpose();ball3();rail()
 }else if(t<6.88){
 let u=E(5.52,6.85)
 camera([-1.384,.23,3.92],[-1.494-.042*u,.178,2.85],1230+229*u,-.023)
 field();kickpose()
 if(t>=6.16&&t<6.66){let p=at(-1.532,.216,2.85);spark(p[0],p[1],33*sin(Math.PI*lin(6.16,6.66)))}
 }else if(t<7.68){
 let q=E(6.88,7.58),k=E(7.3,7.68)
 camera([-1.21-.31*q,.25+2.11*q,4.21+4.9*q],[-1.43+11.21*q,.17+1.26*q,2.85-3*q],1220-260*q+520*k,.072*sin(Math.PI*q))
 pitch();kickpose();ball3()
 }else if(t<8.4){
 let f=lin(7.68,8.4)
 let coast=E(7.741,8.103),decel=E(8.122,8.328)
 let tracking=(3.72-7.34*coast+12.81*decel)/62
 camera([.36+f*1.45,1.177,12.66],[.251+1.32*f-tracking,1.082-.004*f,2.85],1754-8*f)
 pitch();kickpose();ball3()
 }else if(t<9.04){
 let q=lin(8.4,9.04)
 camera([1.1+.48*q,.21,5.87],[1.033+.63*q,.783,2.86],1007+23*q,-.084+.026*q)
 pitch();kickpose();ball3(t,.9);strike()
 }else if(t<11.28){
 let u=lin(9.04,11.28),[x,y,z]=flight(),q=E(9.28,11.25)
 camera([x-2.91-3.4*q,2.12+4.75*q,z+2.72+1.68*q],[x+.22+q*1.22,y-.12-.25*q,z-.54-1.66*q],971+220*q,-.045+.105*u)
 pitch();ball3(t,.84)
 }else if(t<13.56){
 let q=E(11.28,13.66)
 camera([5.7+.42*q,1.09,1.12],[9.66,1.15,-.143],1550+230*q)
 pitch()
 }else if(t<15.08){
 let q=lin(13.56,15.08)
 camera([4.28+q*1.35,13.5-2*q,5.23],[5.7+q*.7,.08,1.45],915,-.085+.12*q)
 pitch();kickpose();replayMarks();ball3(t,.8)
 }else if(t<16.2){
 let u=lin(15.08,16.2),[x,y,z]=flight()
 camera([x-3.2,1.85+.06*u,z+2.41],[x+.97,y-.29,z-.91],1093-63*u,-.055+.04*u)
 pitch();ball3(t,1)
 }else if(t<17.48){
 let u=lin(16.2,17.48)
 camera([5.96+.82*u,1.37+.4*u,4.42-1.06*u],[9.9,1.09-.17*u,.61],1133-93*u,.024*sin(61*t)*exp(-(t-16.2)*5))
 pitch();ball3(t,.66);lines(690,265,lin(16.2,16.55));flash(16.24,.1)
 }else if(t<18.52){
 let q=1-(1-lin(17.48,18.49))**2.28
 camera([9.55,.51+q*.48,1.6],[11.93,3.35,-4.64],1980+555*q,-.038)
 field();audience();cheer()
 }else if(t<20.88){
 let u=lin(18.52,20.88)
 camera([3.95-u*1.31,1.39,6.12],[1.245,1.16+.082*E(18.52,19.66),2.85],1021+141*u,-.04+.07*u)
 field();audience();kickpose();cheer()
 }else{
 let u=E(21.38,22.2)
 camera([5.66+u*.63,1.16,1.12],[9.66,1.17+.19*u,-.11],1510+u*518,.042*u)
 pitch();ball3()
 }
 c.drawImage(glow,0,0)
}
function frame(i){t=i/FPS;save();try{scene()}catch(e){if(e!==42)throw e}end()}
function sample(i){
 if(i>346&&i<361) return [-.15,0,.15]
 if(i>429&&i<441) return [-.095,0,.095]; if(i>454&&i<469||i>792&&i<810) return [-.114,.114]
 return [0]
}
const tmp=Buffer.alloc(1920*1080*4)
function composite(i){
 const phases=sample(i)
 if(phases.length===1){frame(i);return plane.data()}
 let parts=[]
 for(let phase of phases){frame(i+phase);parts.push(Buffer.from(plane.data()))}
 const [a,b,d]=parts,L=tmp.length
 if(d)for(let j=0;j<L;j++)tmp[j]=(a[j]+2*b[j]+d[j]+2)>>2
 else for(let j=0;j<L;j++)tmp[j]=(a[j]+b[j]+1)>>1
 return tmp
}
if(process.argv[2]==='cams'){
 if(process.argv.length>3)for(let s of process.argv.slice(3))frame(Math.round(Number(s)*FPS))
 else for(let i=+(process.env.ST||0);i<+(process.env.END||seconds*FPS);i++)for(let phase of sample(i))frame(i+phase)
}
if(process.argv[2]==='render'){
 for(let i=+(process.env.ST||0);i<+(process.env.END||seconds*FPS);i++){
 if(i%25===0)console.error(i,Date.now());let raw=composite(i),p=0;
 while(p<raw.length)p+=fs.writeSync(1,raw,p,raw.length-p)
 }
}
if(process.argv[2]==='check'){
 for(let s of process.argv.slice(3)){frame(Math.round(Number(s)*FPS));fs.writeFileSync('frames/d'+s+'.jpg',plane.toBuffer('image/jpeg',90))}
}
// Xuất PNG có nền trong suốt để dựng thêm cảnh trong phần mềm khác.
if(process.argv[2]==='assets'){
 fs.mkdirSync('PNG',{recursive:true})
 function art(key,draw,w=1440,h=1440){
 let p=cached(w,h,draw);fs.writeFileSync('PNG/'+key+'.png',p.toBuffer('image/png'))}
 t=4.96
 art('01-San-pho',()=>{c.scale(1.5,1.5);camera([-1.8,1.92,10.33],[3.58,1.27,.14],1030);field();audience();cage();post()},1920,1080)
 art('02-San-sat-dat',()=>{c.scale(1.5,1.5);camera([2,.19,5.62],[1.45,.71,2.86],965,-.067);field();audience();cage();post()},1920,1080)
 art('03-Goc-cao',()=>{c.scale(1.5,1.5);camera([5.28,12.9,5.23],[6.1,.08,1.45],915,-.06);field();audience();cage();post()},1920,1080)
 roll=0;
 art('Cau-thu',()=>player(720,1330,3.35,{d:.88,feet:[[-34,7,0],[32,0,0]]}))
 art('Lay-da',()=>player(720,1330,3.35,{d:1,feet:[[45,7,0],[-85,34,.48]],arm:.9,expr:'focused',tilt:.18}))
 art('Sut',()=>player(720,1330,3.35,{d:1,feet:[[18,7,0],[126,133,-.85]],kick:1,knee:[55,-125],expr:'focused',tilt:-.28}))
 art('An-mung',()=>player(720,1330,3.35,{d:.62,expr:'grin',celebrate:1}))
 art('Thu-mon',()=>player(720,1330,3.35,{d:-.65,g:true,expr:'focused',feet:[[-44,5,0],[44,0,0]]}))
 art('Vay-tay',()=>player(720,1330,3.35,{d:-.4,g:true,expr:'grin',wave:1,turn:-.14}))
 art('Bat-ngo',()=>player(720,1330,3.35,{d:-.2,g:true,expr:'shock',wave:1,sweat:.8}))
 art('Bong',()=>orb(512,512,485,.4),1024,1024)
 art('Giay',()=>{save(585,947,12);boot(true,90);end()})
 for(let i=0;i<12;i++){art('Bui-'+String(i+1).padStart(2,'0'),()=>{c.scale(1.5,1.5);gust(640,405,(i+.5)/12)},1920,1080)}
}
