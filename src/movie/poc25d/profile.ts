import type {Student} from '../types';
import {C,grad,path,oval,local,spark,random} from './paint';

export function locks(c:C,s:Student){
  const style=s.appearance.hairStyle;
  if(s.gender==='male')return;
  const pony=style==='ponytail',short=style==='shoulder_straight'||style==='bob_cute';
  local(c,-38,pony?-43:-2,pony?.68:short?-.23:.08,short?.48:1,short?.62:1);
  const hair=grad(c,-84,-50,-71,134,'#304976','#190f2a','#0b102b','#55304b');
  path(c,pony?'M16-9C-53-99-135 38-245-28Q-197 44-99 26Q-138 50-194 43Q-81 102-23 21L8 31Z':
    'M15-33Q-32-36-69 22C-131 105-185 29-246 56Q-195 58-181 96L-207 84Q-167 166-68 110Q-108 143-154 147Q-68 195 22 63Z',hair,'#86e8ff',2);
  const r=random(s.stt);
  for(let i=0;i<19;i++){
    const y=r(0,54),x=r(108,264);
    path(c,pony?`M5 0Q-42 ${-y-10}-103 ${y*.36}T${-x} ${y-19}`:
      `M12 0C-86 ${y}-59 ${156+y} ${-x} ${45+y}`,undefined,
      i%4?'#70518083':'#9defff9e',r(.4,1.45));
  }
  if(pony){
    oval(c,0,0,14,20,s.appearance.scarfColor,'#ffeba0',2);
    path(c,'M0 0L-36-17 -24 8 -65 34 -20 23Z','#e52328','#ffb248',1);
  }
  c.restore();
}

export function profile(c:C,s:Student){
  const {hairStyle:style,glasses,mask}=s.appearance;
  const girl=s.gender==='female',spiky=style.includes('spiky')||style.includes('messy');
  const hair=grad(c,-65,-45,53,10,'#3f5081','#17162f','#110d24','#442137');
  const skin=grad(c,-30,9,58,0,'#792e4d','#e3876c','#ffcc92','#fff9c9');
  const line='#31142c',gold='#fff597';
  const fringe=girl?'M-67 16Q-79-46-36-59Q6-82 53-37L70-4Q52-10 38-28L44-11Q25-24 19-42Q27-10 2 12Q4-2 1-7Q-4 22-27 34L-28 62Q-59 52-69 25Z':
    'M-58 37L-75 14 -65 13 -83-11 -65-7 -81-31 -55-26 -67-51 -23-45 -26-63 8-54 41-60 37-50 66-41 54-37 72-13 51-20 60-6Q46-8 30-26L37-6 19-19 12-2 8-14 -5 15 -13 7 -26 50 -30 37 -47 59Z';
  path(c,'M-36 11L-27 73 15 86 21 34Z',skin,line,2);
  path(c,'M-25 24L20 50 17 68 -26 57Z','#92334e');
  path(c,'M-54-11Q-50-84 20-54Q55-50 55-10L53 3 64 15 55 19 54 26 50 27 54 30 49 43Q46 49 40 49L9 42 -19 24 -33 31Z',skin,line,2);
  path(c,'M55-11L53 3 64 15 55 19M54 30L49 43Q46 49 40 49L19 45',undefined,'#fffbd2',2.5);
  path(c,'M-1-26L44-24 51-6 28-12 11 10 4 33 -29 18Z','#a7484b80');
  path(c,'M13-4Q31-10 45-2L42 11Q33 17 24 12Z','#fffdf3');
  oval(c,35,4,7.3,10.2,'#27142b');
  oval(c,36,7,5.6,6,s.stt%2?'#dd5e1f':'#168aaf');
  oval(c,37,1,3.7,6.3,'#090d23');
  oval(c,39,-1,2.4,2.4,'#ffffff');oval(c,33,9,1.4,1.4,'#fffbc1');
  path(c,'M9-9Q27-9 45-4L48-1Q29-6 19 1L23 10Z','#200f20');
  path(c,'M6-21Q24-13 47-10L45-7Q22-9 6-21',line);
  if(girl)path(c,'M22-4L9-3 22 0 14 1 23 3Z',line);
  path(c,'M24 13Q36 17 42 11',undefined,'#8e4c47',1.15);
  path(c,'M35 29L54 24 53 31 44 36Z','#6e1633');
  path(c,'M37 29L54 24 52 27 42 30Z','#fff');
  if(mask){
    path(c,'M-19 7L58 12 58 32 47 49 13 45Z',grad(c,5,40,45,8,'#112949','#3474a2','#80fcff'),'#a4faff',1.4);
    path(c,'M8 16L55 21M15 26L53 31M20 35L48 40',undefined,'#ceffff',1);
  }
  if(glasses){
    path(c,'M-19 0L16-6 55-7 52 14Q33 20 21 13L16-6', '#5edaff30','#0d173b',3);
    path(c,'M26-6L39-6 28 14 23 10ZM42-6L48-6 35 15 31 15Z','#ffffffb0');
    spark(c,51,-5,10,'#27ceff',.15);
  }
  if(spiky)path(c,'M-58-7L-94-33 -60-35 -85-65 -39-47 -53-77 -1-56 7-79 26-50 66-69 48-33Z',hair,'#79f1ff',1.8);
  path(c,fringe,hair,'#0b1024',1.6);
  path(c,girl?'M-67 16Q-79-46-36-59Q6-82 53-37L70-4 57-13':'M-58 37L-75 14 -65 13 -83-11 -65-7 -81-31 -55-26 -67-51 -23-45 -26-63 8-54 41-60 37-50 66-41 54-37 72-13',undefined,grad(c,-41,-20,42,-42,'#77eaff','#ababed',gold),2.6);
  path(c,'M-63-18Q-36-54 9-50L-20-44 -3-45 -32-34 -25-34 -48-24 -43-30Z','#8070a563');
  path(c,'M18-45Q47-25 53-13L38-24 41-17Z','#e67c3e');
  for(let i=0;i<7;i++){
    path(c,`M${i*6-45} ${-52+i} Q${i*8-64} ${-11-i} ${i*10-54} ${21+i*4}`,undefined,i%2?'#131328':'#65548482',1);
  }
  oval(c,-10,14,11,14,'#db7663',line,1.7,-.45);
  path(c,'M-17 15Q-18 0-6 12L-8 18',undefined,'#843951',2.1);
  if(girl){
    oval(c,-9,25,3,3,'#fff4b2');
    path(c,'M0-29Q14 14-2 37L3 21Q0 46-19 68Q1 36-6 11Z',hair);
    path(c,'M4-16Q15 31-6 49',undefined,'#eb906e',1);
  }
}
