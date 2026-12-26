let SX11=0
const cuts11=script11.shots.map(x=>x[0]/script11.fps)
function shotAt11(time){let i=0;while(i+1<cuts11.length&&time>=cuts11[i+1])i++;return i}
function at11(x,y,z){return at(x+SX11,y,z)}
function pose11(id,x,z,extra={}){
 const costume=class11[id];if(!costume)throw Error('Unassigned classmate '+id)
 actor3(x+SX11,z,{costume,feet:[[-42,2,0],[28,0,0]],expr:'warm',...extra},costume.heightScale||1)
}
function king11(x,z,...a){frostKing(x+SX11,z,...a)}
function golem11(x,z,...a){snowGolem(x+SX11,z,...a)}
function cage11(x,z,...a){crystalCage(x+SX11,z,...a)}
function flagWorld11(x,y,z,...a){pennant11(x+SX11,y,z,...a)}
function kiteWorld11(x,y,z,...a){kite11(x+SX11,y,z,...a)}
function parcelWorld11(x,y,z,...a){parcel11(x+SX11,y,z,...a)}
function groundWorld11(x,z,...a){groundOval(x+SX11,z,...a)}
function lightWorld11(p,...a){light11([p[0]+SX11,p[1],p[2]],...a)}
function sprayWorld11(p,...a){spray11([p[0]+SX11,p[1],p[2]],...a)}
function beamWorld11(a,b,...args){beam11([a[0]+SX11,a[1],a[2]],[b[0]+SX11,b[1],b[2]],...args)}
function iceWorld11(x,y,z,...a){ice11(x+SX11,y,z,...a)}
function shieldWorld11(x,y,z,...a){shield11(x+SX11,y,z,...a)}
function gearWorld11(p,...a){gear11([p[0]+SX11,p[1],p[2]],...a)}
function bellWorld11(p,...a){bell11([p[0]+SX11,p[1],p[2]],...a)}
function pulseWorld11(x,z,...a){pulse11(x+SX11,z,...a)}
function nameplate11(ids,i){
 if(i===35)return
 const names=ids.map(id=>class11[id]?.name).filter(Boolean)
 if(!names.length)return
 save();fx(.96);lab(names.join('  ·  '),640,43,22,'#fff8e7',750,'Noto Sans','#21163e',5);end()
}
function caption11(i,q){
 if(i===35)return
 const row=script11.lines.find(a=>t>=a[0]-.19&&t<a[1]+.1)
 if(!row)return
 let txt=row[2],chunks=[]
 while(txt.length>45){let cut=txt.lastIndexOf(' ',45);if(cut<24)cut=txt.indexOf(' ',45);if(cut<0)break;chunks.push(txt.slice(0,cut));txt=txt.slice(cut+1)}
 chunks.push(txt);save();fx(.91);box(50,610,1180,77,'#16152dbe',null,0,12)
 for(let n=0;n<chunks.length;n++)lab(chunks[n],640,chunks.length>1?629+37*n:657,27,'#fff9ed',720,'Noto Sans','#17152e',4)
 end()
}
function focusV3(time){
 // The 3D world compositor accepts a gentle pixel-scale focus amount.
 const i=shotAt11(time)
 return i>=18&&i<=30?1.20:1.46
}
function shotCamera11(i,q,X){
 let cx=0,cy=3.55,cz=11.1,tx=0,ty=1.24,tz=.10,f=965,r=0
 if(i===0){cx=.06;cy=3.35;cz=12.2;tx=.5;ty=1.65;f=960}
 else if(i===1){cx=.16;cy=3.08;cz=10.5;tx=0;ty=1.38;f=980}
 else if(i===2){cx=.1;cy=3.55;cz=8.5;tx=.25+E(.1,2.2,q)*.5;ty=1.9;f=1110;r=-.022*sin(q)}
 else if(i===3){cx=-.22;cy=4.15;cz=8.3;tx=-.05;ty=2.25;f=1080}
 else if(i<8){cx=-.1;cy=3.45;cz=10.5;ty=1.3;f=950;r=.018*sin(q*.65)}
 else if(i===8){cx=-.15;cy=4.35;cz=12.7;ty=2.05;f=850;r=-.035}
 else if(i===9){cx=.2;cy=3.45;cz=10.1;ty=1.23;f=960;r=.023*sin(q)}
 else if(i===10){cx=-.1;cy=3;cz=9.1;ty=1.33;f=1060}
 else if(i===11){cx=.18;cy=3.55;cz=10;ty=1.43;f=960}
 else if(i<18){cx=0;cy=3.45;cz=11.5;ty=1.4;f=900;r=.016*sin(q*.48)}
 else if(i===18){cx=-.16;cy=3.73;cz=9.7;ty=1.5;f=1010}
 else if(i===19){cx=0;cy=4.28;cz=9.3;ty=2.2;f=930}
 else if(i===20){cx=.11;cy=4.1;cz=9.1;ty=2;f=970}
 else if(i===21){cx=0;cy=3.7;cz=10.9;ty=1.8;f=870}
 else if(i===22||i===23){cx=0;cy=4.05;cz=9.8;ty=2;f=975;r=.016*sin(q)}
 else if(i===24){cx=-.3;cy=4.55;cz=9.7;ty=2.3;f=920}
 else if(i===25){cx=-.2;cy=4.45;cz=8.3;ty=4.5;tz=-3.35;f=1080}
 else if(i===26){cx=-.2;cy=4.15;cz=7.6;tx=-.62;ty=1.35;f=1200}
 else if(i===27){cx=0;cy=3.8;cz=10.4;ty=1.8;f=920}
 else if(i===28){cx=0;cy=5.25;cz=13.6;ty=2.3;tz=-.2;f=820}
 else if(i===29){cx=0;cy=3.92;cz=12.8;ty=1.7;f=860}
 else if(i===30){cx=-.24;cy=3.95;cz=9.8;tx=-.25;ty=1.85;f=1110}
 else if(i===31){cx=-.25;cy=4.35;cz=10;ty=2.25;f=930}
 else if(i===32){cx=.08;cy=3.4;cz=9.2;tx=.65;ty=1.35;f=1000}
 else if(i===33){cx=.08;cy=3.34;cz=8.5;tx=.15;ty=1.32;f=1040}
 else if(i===34){cx=.08;cy=3.1;cz=10.4;ty=1.42;f=900}
 else {cx=0;cy=5.2;cz=15.3;ty=2.52;tz=-.42;f=760}
 let drift=sin(q/3.5*T)
 if(i===0||i===1||i===32||i===33){cx+=.14*drift;tx+=.07*drift}
 camera([X+cx,cy,cz],[X+tx,ty,tz],f*(1+.009*sin(q*1.3)),r)
}
function scene(){
 const i=shotAt11(t),start=cuts11[i],q=t-start
 const X=i<=1||i>=30?0:i<=17?40:80
 SX11=X;shotCamera11(i,q,X);field()
 if(i!==35)snowfall11(i<2?.06:i<18?.20:.10)
 act11(i,start,q,X)
 nameplate11(script11.cast[i],i);caption11(i,q)
 c.drawImage(glow,0,0)
}
function sample(i){
 const shot=shotAt11(i/FPS),begin=cuts11[shot]*FPS,end=shot+1<cuts11.length?cuts11[shot+1]*FPS:script11.frames
 for(let hit of script11.effects){let f=Math.round(hit[0]*FPS);if(f>=begin&&f<end&&abs(i-f)<7)return [-.14,0,.14]}
 return [0]
}
