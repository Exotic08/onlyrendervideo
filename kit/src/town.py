import sys, os, math, random
os.environ.update(MESA_SHADER_CACHE_DISABLE='true',LP_NUM_THREADS='2')
sys.path.insert(0,'deps')
import moderngl as gl
import numpy as np
from math import sin,cos,pi
from PIL import Image
ctx=gl.create_standalone_context(backend='egl')
W,H=1920,1080
def noise(size,seed):
 r=np.random.default_rng(seed)
 n=np.zeros((size,size),np.float32)
 for k,amp in [(6,.34),(19,.26),(48,.17),(110,.17),(240,.13),(size,.42)]:
  n+=np.array(Image.fromarray(r.normal(0,amp,(k,k)).astype('f')).resize((size,size),Image.Resampling.BICUBIC))
 return n
def grain():
 sz=1024
 im=np.clip(128+noise(sz,97)*44,0,255).astype('u1')
 tex=ctx.texture((sz,sz),1,im);tex.build_mipmaps();tex.anisotropy=4;return tex
tex=grain()
r=random.Random(120)
buf=[]; shadow=[]
axes=[(1,0,0,0,1), (0,1,0,-1,0), (0,-1,0,1,0)]
# local +Z points out from facade into the alley
side=0;X,Y,Z=0.,0.,0.
def ref(mx=0,my=0,mz=0,idx=0):
 global X,Y,Z,side
 X,Y,Z,side=mx,my,mz,idx
def pt(x,y,z):
 a,b,_,d,e=axes[side]
 return (X+a*x+d*z,Y+y,Z+b*x+e*z)
def rgb(s):
 return tuple(int(s[i:i+2],16)/255 for i in [0,2,4]) if type(s)==str else s
def quad(a,b,c,d,col,level=1,kind=0,u=1,v=1,cast=True):
 C=(*[h*level for h in rgb(col)],kind)
 p=[(*pt(*q),*C,m,n) for q,m,n in ((a,0,0),(b,u,0),(c,u,v),(d,0,v))]
 buf.extend([p[i] for i in [0,1,2,0,2,3]])
 if cast:shadow.extend([p[i][:3] for i in [0,1,2,0,2,3]])
def face(x,y,z,w,h,col,kind=0,k=1,cast=True):
 quad((x,y,z),(x+w,y,z),(x+w,y+h,z),(x,y+h,z),col,k,kind,w,h,cast)
def block(x,y,z,w,h,d,col,kind=0,cast=True):
 c=rgb(col);z0=z-d;y1=y+h;x1=x+w
 face(x,y,z,w,h,c,kind,cast=cast)
 quad((x,y,z0),(x,y,z),(x,y1,z),(x,y1,z0),c,.93,0,d,h,cast)
 quad((x1,y,z),(x1,y,z0),(x1,y1,z0),(x1,y1,z),c,.75,0,d,h,cast)
 quad((x,y1,z),(x1,y1,z),(x1,y1,z0),(x,y1,z0),c,1.06,0,w,d,cast)
 quad((x,y,z0),(x1,y,z0),(x1,y,z),(x,y,z),c,.73,0,w,d,cast)
def ground(x,z,w,d,color,y=0,kind=0):
 quad((x,y,z),(x+w,y,z),(x+w,y,z+d),(x,y,z+d),color,1,kind,w,d,False)
def tuft(x,y,z,l,h,c):
 for k in range(6):
  a=k*pi/3; b=a+pi/3
  quad((x+l*cos(a),y,z+l*sin(a)),(x+l*cos(b),y,z+l*sin(b)),(x+.44*l*cos(b),y+h,z+.44*l*sin(b)),(x+.44*l*cos(a),y+h,z+.44*l*sin(a)),c,.8+.18*sin(a),0)
  quad((x+.44*l*cos(a),y+h,z+.44*l*sin(a)),(x+.44*l*cos(b),y+h,z+.44*l*sin(b)),(x,y+h*1.18,z),(x,y+h*1.18,z),c,1.14)
def flowers(x,y,z):
 block(x-.72,y,z+.3,1.44,.24,.3,'be572d')
 block(x-.76,y+.18,z+.33,1.52,.087,.36,'f78036')
 for i in range(14):
  m=x+r.uniform(-.6,.6)
  tuft(m,y+.244,z+.18,.137,r.uniform(.06,.19),r.choice(['70982d','42a322','407726','4c941b']))
  a=y+.39+r.random()*.11
  if r.random()<.8:tuft(m,a,z+.23,.06,.065,r.choice(['fffefd','ff4432','ffca1a','ffad42']))
def balcony(x,y,i):
 block(x-1.48,y-.17,1.06,2.96,.19,1.06,'fff8df')
 metal=['292c3a','fffbeb','42414a'][i%3]
 for a in range(24):block(x-1.43+a*2.86/23,y,.992,.024,.93,.022,metal)
 for j in [-1,1]:
  for a in range(8):block(x+1.43*j,y,.12+a*.12,.022,.92,.022,metal)
  block(x+1.43*j-.009,y+.9,1,.05,.052,1,metal)
 block(x-1.46,y+.9,1.018,2.96,.055,.063,metal)
 if i%4==0:flowers(x+.36,y+.025,.57)
 elif i%4==1:
  block(x-.95,y-.18,1.057,1.04,1.16,.13,'3a9bef',7)
  block(x+.18,y+.24,1.06,.79,.74,.13,'f5341a',8)
 elif i%4==2:
  block(x+.38,y+.02,.83,.46,.48,.53,'bf643c')
  tuft(x+.6,y+.47,.57,.35,.49,'538f2a')
def window(x,y,down,i,j):
 w=1.63 if down else 1.76; h=1.77 if down else 1.98;a=x-w/2; onbal=not down and ((j==2 and i%3==1) or (j==1 and i%7==2) or (j==3 and i%2==1))
 if onbal:y-=.17;h+=.17
 stone='fffdf5'
 block(a-.15,y-.06,.04,w+.30,h+.22,.04,stone)
 face(a,y,.046,w,h,'544d4a',3)
 for s in [-1,1]:
  px=x+s*(w/2-.13)
  face(px-.125,y,.056,.24,h,r.choice(['d5471b','b8aa85','dbcbac','a19e8e','6e8170']) if not down else 'a08455',4)
 block(x-.035,y,.087,.07,h+.02,.029,'ece9dd')
 for b in [.31,.73]:block(a,y+h*b,.086,w,.042,.024,'e8e6d8')
 for s in [-1,1]:block(x+s*(w/2+.06)-.055,y-.02,.144,.11,h+.12,.115,stone)
 block(a-.12,y+h,.143,w+.24,.14,.124,stone)
 block(a-.23,y-.13,.267,w+.46,.125,.255,'fffce9')
 if down:
  block(x-.135,y+h-.046,.18,.27,.246,.18,'fffef4')
  for k in range(8):block(a+.065+k*(w-.13)/7,y,.195,.046,h,.047,'353439')
  for hh in [.21,h-.18]:block(a,y+hh,.222,w,.066,.07,'282930')
 else:
  for s in [-1,1]:
   a1=x+s*(w/2+.49)-.359
   cc=['ffb716','ff7635','25b260','149fc8','ffd129','1787f6','ff6134','f58824','1cbb89','007de1','eb5124','2b8ee9'][(2*i+(s==1)+j*5+side*3)%12]
   block(a1,y,.112,.714,h,.087,cc,5)
   block(a1,y,.124,.034,h,.03,cc)
  if onbal:balcony(x,y-.1,i+j)
  elif (i+3*j)%5==0:flowers(x,y,.08)
def facade(idx):
 w=3.38;L=10*w
 face(-L/2,0,0,L,3.97,'fff0ad',1)
 face(-L/2,0,.01,L,.66,'c49a65',2)
 face(-L/2,3.965,-.002,L,11.2,'fffdf9',6)
 for j in range(4):
  y=4+j*3.5
  block(-L/2,y-.043,.163,L,.24,.163,'f0e8de')
  block(-L/2,y,.25,L,.135,.251,'fffdf6')
 for i in range(10):
  x=w*(i-4.5)
  if i==9 or i==0:continue
  if ((i==8 and idx==0) or (i==3 and idx==1)):
   block(x-1.46,.05,.109,2.92,3.33,.10,'fffdfa')
   block(x-1.38,.05,.149,2.76,3.24,.094,'1472b3')
   block(x-.027,.05,.162,.054,3.24,.07,'243241')
   for a in [-1,1]:
    block(x+a*.67-.56,1.49,.172,1.12,1.56,.03,'1c3546')
    block(x+.107*a-.03,1,.227,.06,.26,.1,'f2b62c')
   block(x-1.52,3.36,.68,3.04,.17,.68,'1d60d9')
  else:window(x,1.54,True,i,0)
  for j in range(1,4):window(x,5.06+(j-1)*3.5,False,i,j)
 for xx in [-13.45,13.45]:
  block(xx,0,.19,.11,14.5,.139,'d2c8ad')
  for j in range(10):block(xx-.012,.61+1.5*j,.209,.137,.056,.16,'a49a8a')
# By default all geometry belongs to the same set. Episodes can provide
# camera-local draw ranges when they build several independent locations.
sets = {}
ref(0,0,-5.65);facade(0)
ref(14.12,0,6.7,1);facade(1)
ref(-19.4,0,6.7,2);facade(2)
ref()
ground(-18,-6,35,30,'e8b581',0,9)
ground(-11.4,-5.08,23.24,13.18,'12b65d',.004,10)
ground(-.858,-4.58,10.858,11.9,'ff812e',.007,10)
ground(-10,-4.58,1.4,11.9,'ff812e',.007,10)
# sideline, penalty box, penalty arc and centre mark
def stripe(x,z,w,d):ground(x,z,w,d,'fffdfa',.011,10)
def arc(x,z,radius,start,end):
 def p(a,r):return (x+r*cos(a),.011,z+r*sin(a))
 for i in range(140):
  a=start+(end-start)*i/140;b=start+(end-start)*(i+1)/140
  quad(p(a,radius-.035),p(a,radius+.035),p(b,radius+.035),p(b,radius-.035),'fffdfc',1,10,1,1,False)
for x in [-10,-.858,10]:stripe(x-.042,-4.62,.084,11.98)
for z in [-4.58,7.32]:stripe(-10,z-.04,20,.08)
for z in [-3.52,3.52]:stripe(6.68,z-.034,3.32,.068)
stripe(6.68,-3.55,.07,7.1)
arc(-.858,1.73,2.02,0,2*pi);arc(7.8,0,2.32,pi*.664,pi*1.336)
arc(7.8,0,.065,0,pi*2)
arc(10,-4.58,.6,pi/2,pi);arc(10,7.32,.6,pi,pi*1.5)
# structural shadows, sun-blocking awning and floodlight
n=len(buf)
block(-13.,4.5,11.15,8.77,.35,.94,'111111')
block(-6.5,0,8.51,.135,5.29,.15,'111111')
block(-7.63,4.65,8.34,2.5,1.05,.26,'111111')
for z in [-2.37,2.37]:
 block(9.95,0,z+.05,.1,2.32,.1,'ffffff')
 block(10.89,0,z+.034,.045,2.32,.05,'ffffff')
block(9.95,2.27,2.37,.1,.1,4.74,'ffffff')
for x in np.arange(-10,11,.4):block(x,0,7.78,.035,.67,.04,'ffffff')
block(-10,.627,7.78,21,.08,.082,'ffffff')
buf=buf[:n]
sun="""
vec3 lightSpace(vec3 p){
 return vec3((p.x+.945*p.y-1.)/27.,(p.z-1.18*p.y+4.)/26., (9.-p.y)/12.);
}
"""
if sets:
 # One static depth atlas for the three sets. Keep the player's shadow vector.
 sun = """
 #define WINTER
 vec3 lightSpace(vec3 p){
  return vec3((p.x+.945*p.y-40.)/58.,(p.z-1.18*p.y+8.)/26.,(15.-p.y)/24.);
 }
 """
vs="""#version 330
in vec3 pos; in vec4 albedo; in vec2 uv;
out vec3 world;out vec4 alb;out vec2 UV;
uniform vec3 eye, right, up, front; uniform float f;
void main(){
 vec3 v=pos-eye;
 float z=dot(front,v);
 gl_Position=vec4(dot(right,v)*f/640.,-dot(up,v)*f/360.,z*1.001-.065,z);
 world=pos;alb=albedo;UV=uv;
}
"""
frag="""#version 330
in vec3 world;in vec4 alb;in vec2 UV;
uniform sampler2D grain; uniform sampler2DShadow map;
uniform vec3 eye;
out vec4 color;
"""+sun+"""
float border(vec2 uv,vec2 scale,float w){
 vec2 p=uv/scale;
 vec2 f=max(fwidth(p)*scale,vec2(.0005));
 vec2 h=vec2(1.)-smoothstep(vec2(w)-f*.5,vec2(w)+f*.5,abs(fract(p+.5)-.5)*scale);
 return max(h.x,h.y);
}
float screen(float v, float scale){
 float w=max(.0001,fwidth(v*scale));
 return mix(.5,.5+.5*sin(v*scale*6.283),1.-smoothstep(.24,.85,w));
}
#ifdef WINTER
float starSeed(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
vec3 sky(vec3 v){
 vec2 p=v.xy/max(.25,abs(v.z));
 float h=smoothstep(-.24,.51,v.y);
 vec3 blue=mix(vec3(.40,.60,.84),vec3(.105,.148,.39),h);
 blue=mix(blue,vec3(.035,.046,.17),smoothstep(.24,.87,v.y));
 float rim=.19+.075*sin(p.x*4.+.6)+.039*sin(p.x*8.-.38);
 float rays=.86+.08*sin(p.x*84.+p.y*4.)+.06*cos(p.x*132.-p.y*2.);
 blue+=vec3(.005,.31,.24)*rays*exp(-abs(v.y-rim)*13.)*smoothstep(-.18,.32,v.y);
 blue+=vec3(.124,.045,.126)*exp(-abs(v.y-rim-.12)*10.);
 for(int i=0;i<2;i++){
   vec2 uv=p*(i==0?24.:59.);
   float m=starSeed(floor(uv)+.6);
   float d=length(fract(uv)-.5);
   float b=i==0?.057:.084;
   blue+=smoothstep(.82,.97,m)*(1.-smoothstep(0.,b,d))*(i==0?.88:.48);
 }
 return blue;
}
#endif
void main(){
 vec3 q=world;
 vec3 color0=alb.rgb;
 int m=int(alb.a+.4);
#ifdef WINTER
 if(m==11){color=vec4(sky(normalize(q-eye)),1.);return;}
#endif
 float n=texture(grain,(q.xz+q.y*vec2(.11,.93))*.32).r-.48;
 float dark=0.;
 if(m==1||m==2){
   vec2 scale=m==1?vec2(1.39,.707):vec2(.82,.326);
   vec2 pt=UV;pt.x+=mod(floor(UV.y/scale.y),2.)*.5*scale.x;
   float b=border(pt,scale,m==1?.010:.006);
   float tile=fract(243.38*sin(dot(floor(pt/scale),vec2(1.5,12.8))));
   color0+=b*(m==1?.217:.121)+n*.13+(tile-.5)*vec3(.025,.035,.059);
   color0+=vec3(.042,.046,.046)*exp(-abs(2.-q.y)*.84);
   color0+=vec3(.031,-.004,-.032)*exp(-.72*q.y);
   color0*=1.-.22*exp(-5.*q.y);
   if(m==1)dark+=.145*exp(-4.*max(0.,4.-q.y));
 }
 if (m==3){
   color0+=(.12*screen(UV.x,26.)+.09*screen(UV.x,52.))-.045;
   color0+=.14*smoothstep(0.,1.,UV.y)+.13*n;
   color0*=.59+.41*smoothstep(.0,.35,min(min(UV.x,1.58-UV.x),1.86-UV.y));
   vec3 dir=normalize(eye-q);
   float reflected=UV.y-1.11-.45*dir.y+.31*UV.x+.18*dir.x;
   color0+=vec3(.195,.192,.156)*exp(-reflected*reflected/.065);
   float ribbon=UV.x+.33*UV.y+.35*dir.x;
   color0+=smoothstep(.38,.60,ribbon)*(1.-smoothstep(.68,.74,ribbon))*vec3(.076,.086,.101);
   color0*=1.-.29*exp(-6.*max(0.,1.84-UV.y));
   color0+=vec3(.016,.022,.044);
 }
 if(m==4)color0*=.64+.31*screen(UV.x,9.);
 if(m==5){
   color0*=.866+.288*screen(UV.y,15.);
   color0*=1.-.15*exp(-19.*abs(UV.x-.015))-.136*exp(-20.*abs(UV.x-.699));
   color0+=.036*pow(max(0.,sin(UV.x*5.12)),2.);
 }
 if(m==6){color0+=n*.039;dark+=.146*exp(-7.*(3.5-mod(UV.y-.04,3.5)));}
 if(m==7||m==8){color0=mix(color0,vec3(1,1,.9),border(UV,vec2(m==7?2.:.074,m==7?.093:.074),.011)*.65);}
 if(m==9){
   vec2 p=UV;p.x+=mod(floor(UV.y/.265),2.)*.33;
   float w=border(p,vec2(.66,.265),.008);
   color0+=(fract(sin(dot(floor(p/vec2(.66,.265)),vec2(3.345,5.721)))*9949.)-.5)*.12+n*.22-w*.13;
 }
 if(m==10){
   vec3 V=normalize(eye-q);
   float graze=pow(1.-clamp(V.y,0.,1.),4.);
   float lobe=pow(max(dot(normalize(vec3(.945,1.,-1.18)), V),0.),10.);
   float fleck=texture(grain,q.xz*.72).r-.5;
   color0+=n*.031+.044*fleck;
   color0+=vec3(.062,.052,.068)*graze*(.87+.52*n)+vec3(.048,.024,.003)*lobe;
   color0+=vec3(.013,.020,.012)*exp(-.069*dot(q.xz-vec2(5,1),q.xz-vec2(5,1)));
 }
#ifdef WINTER
 // Snow and polished ice share a granular, eye-dependent base. Light
 // footprints are locked to the decorations in the plaza and tower.
 vec3 V=normalize(eye-q);
 float dst=length(eye-q);
 if(m==12||m==13){
   float fleck=texture(grain,q.xz*.78).r-.48;
   float graze=pow(1.-clamp(V.y,0.,1.),4.);
   color0+=(n*.092+fleck*.063)+vec3(.075,.086,.09)*graze;
   color0+=smoothstep(.32,.5,fleck)*.28;
   if(m==12){
     if(q.x<20.){
       vec2 s=q.xz-vec2(3.4,-3.5);
       color0+=vec3(.30,.107,-.073)*exp(-dot(s,s)*.116);
       s=vec2(abs(q.x)-6.1,q.z+3.2);
       color0+=vec3(.22,.094,-.06)*exp(-dot(s,s)*.26);
       color0*=1.-.28*exp(-max(length(s)-.15,0.)*3.);
     }else{
       color0+=vec3(.21,.086,-.04)*exp(-.082*dot(q.xz-vec2(80.,-3.6),q.xz-vec2(80.,-3.6)));
     }
   }else{
     vec2 st=vec2(q.x+.075*sin(5.*q.z)+n*.055,q.z);
     float seam=border(st,vec2(1.86,4.5),.007);
     float streak=sin(12.*V.x+1.9*V.z+.27*q.z+1.42*q.x+.13*fleck);
     color0+=vec3(.079,.142,.167)*(seam+.7*smoothstep(.83,.95,streak)+.69*graze);
     color0+=vec3(.0,.19,.2)*smoothstep(1.36,2.29,abs(q.z+.25));
   }
 }
 if(m==14){ // Warm illuminated windows and lanterns
   float d=length((UV-.5)*1.36);
   color0+=vec3(.022,.20,.32)*(1.-smoothstep(.02,.82,d))+.026*n;
 }
 if(m==15){ // Icy facets
   float crest=UV.x+.4*UV.y+.38*V.x;
   color0+=vec3(.13,.20,.21)*smoothstep(.82,1.,sin(crest*7.4))+.032*n;
   color0+=vec3(.08,.19,.19)*pow(UV.y,3.);
 }
 if(m==16){ // Distant mountain layers
   color0+=.04*n+vec3(.078,.092,.072)*smoothstep(.64,.97,UV.y);
 }
 if(m==17){ // Lacquered metallic and glass trim
   float glint=1.-smoothstep(0.,.32,abs(.3+V.x+sin(q.x*5.6+q.y*2.2)));
   color0+=glint*vec3(.16,.16,.135)+n*.026;
 }
 if(m==18){ // Christmas baubles, tiny light sources
   vec2 a=(UV-.5)*2.;
   float d=dot(a,a);
   if(d>1.)discard;
   color0*=1.-.34*d;
   color0+=vec3(.5,.48,.29)*(1.-smoothstep(0.,.52,length(a-vec2(-.36,.4))));
   color0+=vec3(.27,.16,.16)*smoothstep(.53,.96,d);
 }
 if(m==19){ // Snow banks, roof trim
   color0+=vec3(.064,.068,.065)*n+.065*UV.y;
 }
#endif
 vec3 st=lightSpace(q)*.5+.5;
 float vis=0.;
 vec3 norm=normalize(cross(dFdx(q),dFdy(q)));
 float normalDot=abs(dot(norm,vec3(.945,1.,-1.18)));
 st.z-=(m==10?.00094:.00124)/max(normalDot,.56);
 vec2 a=vec2(.000242,0), b=a.yx;
 vis=.28*texture(map,st)+.18*(texture(map,st+a.xyy)+texture(map,st-a.xyy)+texture(map,st+b.xyy)+texture(map,st-b.xyy));
 float off=m==10?.000899:.000457;
 vec3 u1=vec3(off,off*.4,0.),u2=vec3(-off*.4,off,0.);
 vis=.53*vis+.1175*(texture(map,st+u1)+texture(map,st-u2)+texture(map,st+u2)+texture(map,st-u1));
 float nearWall=max(max(exp(-4.*abs(14.12-q.x)),exp(-5.*abs(q.z+5.65))),exp(-4.*abs(q.x+15.5)));
 if(m==9||m==10)dark+=nearWall*.4;
 if(m==0)color0+=n*.029;
 if (m<=6) color0*=vec3(1.071,1.057,1.034);
 if (m==1||m==6){
    float u=fract((q.x+.005)/3.38)*3.38;
    float h=(m==1?q.y-1.54:mod(q.y-5.06,3.5));
    if (q.z< -5.64){
    dark+=.415*exp(-10.*length(vec2(max(0.,abs(u-1.75)-1.02),h+.189)));
    dark+=.223*exp(-6.5*abs(h+.235))*smoothstep(.24,.6,u)*(1.-smoothstep(2.7,3.04,u));
    if(m==1)dark+=.19*exp(-8.*abs(q.y-3.85));
    if(m==1&&h>1.71)dark+=.12*exp(-14.*max(0.,h-1.78));
    }
 }
 color0*=1.-dark;
 vec3 shaded=color0*vec3(.477,.449,.448)+vec3(.026,.021,.038);
 if(m==3||m==4)shaded+=vec3(.027,.029,.035);
 if(m==1||m==2||m==6)shaded+=vec3(.058,.046,.025)*exp(-.27*q.y);
 if(m==10)shaded*=vec3(.85,.89,.893);
 color0=mix(shaded,color0,vis);
 float haze=clamp(length(eye-q)-5.,0.,20.)*.0027;
#ifdef WINTER
 if(m==14||m==18){color0=alb.rgb*.55+color0*.56;}
 float mist=.34*smoothstep(4.,25.,dst)+.15*smoothstep(20.,40.,dst);
 if(m==14||m==18)mist*=.52;
 color0=mix(color0,vec3(.25,.36,.65),mist);
 color=vec4(color0,1.);
#else
 color=vec4(mix(color0,vec3(1.,.95,.86),haze),1.);
#endif
}
"""
shaders=ctx.program(vertex_shader="#version 330\nin vec3 pos;"+sun+"void main(){gl_Position=vec4(lightSpace(pos),1.);}",fragment_shader="#version 330\nvoid main(){}")
vao=ctx.vertex_array(shaders,[(ctx.buffer(np.array(shadow,'f')),'3f','pos')])
depth=ctx.depth_texture((4096,4096));depth.filter=gl.LINEAR,gl.LINEAR
light=ctx.framebuffer(depth_attachment=depth);light.use()
ctx.enable(gl.DEPTH_TEST);light.clear(depth=1.);vao.render()
prog=ctx.program(vertex_shader=vs,fragment_shader=frag)
mesh=ctx.vertex_array(prog,[(ctx.buffer(np.array(buf,'f')),'3f 4f 2f','pos','albedo','uv')])
frame=ctx.texture((W,H),4)
ms=ctx.simple_framebuffer((W,H),components=4,samples=4);fbo=ctx.framebuffer(color_attachments=frame,depth_attachment=ctx.depth_renderbuffer((W,H)))
fbo.use();depth.use(1);tex.use(0)
prog['map']=1;prog['grain']=0
# focus falloff
blur=ctx.program(vertex_shader="""#version 330
out vec2 p;
void main(){p=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(2.*p-1.,0.,1.);}
""",fragment_shader="""#version 330
in vec2 p;uniform sampler2D field; uniform float amount;out vec4 color;
void main(){
 vec2 d=amount*vec2(1./1920.,1./1080.)*(.86+.62*dot(p-.5,p-.5));
 vec3 v=texture(field,p).rgb*.24;
 v+=.19*(texture(field,p+d).rgb+texture(field,p-d).rgb+texture(field,p+vec2(-d.x,d.y)).rgb+texture(field,p+vec2(d.x,-d.y)).rgb);
 vec3 haze=vec3(0.);
 for(int i=0;i<6;i++){
  float a=float(i)*1.04719755;
  haze+=texture(field,p+vec2(cos(a),sin(a))*d*4.2).rgb;
 }
 haze/=6.;
 float l=dot(haze,vec3(.24,.62,.14));
 v+=max(0.,l-.71)*.148*haze;
 v= mix(v,haze,.118);
 v=(v-.36)*1.052+.36;
 color=vec4(v,1.);
}""")
screen=ctx.vertex_array(blur,[]);res=ctx.simple_framebuffer((W,H),components=4)
frame.repeat_x=frame.repeat_y=False;blur['field']=2;frame.use(2)
def render(cam):
 ms.use();ctx.enable(gl.DEPTH_TEST); ms.clear(.49,.8,1.,1.,depth=1.)
 for i,name in enumerate(['eye','right','up','front']):prog[name]=tuple(cam[i*3:i*3+3])
 prog['f']=cam[12]
 if sets:
  first,count=sets[min(sets,key=lambda x:abs(cam[0]-x))]
  mesh.render(vertices=count,first=first)
 else:mesh.render()
 ctx.copy_framebuffer(fbo,ms)
 res.use();ctx.disable(gl.DEPTH_TEST);blur['amount']=cam[13];screen.render(vertices=3)
 return res.read(components=4,alignment=1)
if __name__=='__main__':
 for line in sys.stdin:
  cam=list(map(float,line.split()))
  if len(cam)<14:continue
  data=render(cam)
  if len(sys.argv)>1:Image.frombytes('RGBA',(W,H),data).convert('RGB').save(sys.argv[1],quality=95)
  else:sys.stdout.buffer.write(data)
