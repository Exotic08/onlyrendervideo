import {teacher} from '../data';
import {C,glow,grad,oval,path,spark,local,random,sin} from './paint';

function mai(c:C){
  const {outfitColor,hairColor}=teacher.appearance;
  const silk=grad(c,-53,0,49,23,'#4b164a',outfitColor,'#fb4836','#ffe299');
  const skin=grad(c,-40,-82,34,-51,'#bc697d','#ffd7ab','#fff2c9');
  const hair=grad(c,-42,-112,28,-47,'#475082',hairColor,'#230e26');
  const gold='#ffe88f';
  oval(c,-32,-110,24,23,hair,'#92f7ff',2);
  path(c,'M-44-34C-73-108-30-127 8-117Q60-107 45-58Q27-37 26-26Z',hair,'#cafbff',2);
  path(c,'M-3 28L-24 99 -4 141 8 137 1 100 31 63 34 151 46 157 59 134 45 37Z','#211632','#9deeff',1.6);
  path(c,'M-15-43L19-44 20-26 42-17 28 33Q29 71 74 131Q25 135-6 96Q-23 131-71 130Q-22 86-23 33L-42-21 -16-28Z',silk,gold,1.7);
  path(c,'M-23 22L26 16 28 27 -24 37Z','#581033',gold,1.5);
  path(c,'M13 32Q21 101 74 131L33 124Q12 92 13 32M-16 48Q-12 84-48 115L-31 112Z','#6a1037');
  path(c,'M-22-26L3-9 24-29 6 0Z','#ffd561');
  for(let i=0;i<4;i++)oval(c,5,i*5,1.5,1.5,gold);
  path(c,'M-37-23Q-53-23-51 12L-35 30 3 11 -3-3 -27 6Z',silk,gold,1.5);
  path(c,'M-4 12L-12 0 -2-7 -4-17 1-16 4-11 14-21 21-16 11 0Z',skin);
  path(c,'M23-20Q49-25 49 0L59-9 70-4Q57 40 34 22L23 5',silk,gold,1.6);
  path(c,'M-36-84Q-34-116 12-106Q46-103 37-66Q32-42 9-35Q-13-35-29-61Z',skin,'#61223c',1.4);
  local(c,4,-74,.13);
  for(const s of [-1,1]){
    local(c,s*17,0,0,s,1);
    path(c,'M-11-11Q-5-8 11-14',undefined,hairColor,2);
    path(c,'M-10 2Q1-8 11-2L8 7Q-1 11-9 7Z','#fffdf4');
    oval(c,-1,3,5.6,6.5,'#5c2e31');
    oval(c,-1,4,3.6,4.7,'#190f2b');
    oval(c,-3,1,2,2,'#fff');
    path(c,'M-10 3Q-2-8 11-5L15-8 11-1Q-3-4-10 3',hairColor);
    oval(c,4,9,4,1,'#dcffff');
    c.restore();
  }
  path(c,'M-4 24Q0 20 5 23L4 25Z','#8d3240');
  c.restore();
  path(c,'M-43-51Q-57-113-2-115Q48-120 45-68Q30-74 8-103Q6-84-24-79L-17-89Q-42-64-24-33Q-43-46-36-74Q-43-59-43-51',hair);
  path(c,'M-42-84Q-33-113 6-109L-19-103 -13-102 -30-95Z','#786988');
  path(c,'M-23-82Q-46-35-13-23M30-92Q59-76 31-36',undefined,hairColor,2);
  path(c,'M55-6L55-17 45-30Q45-35 50-33L56-28 51-43Q51-48 55-46L61-32 60-51Q61-55 65-51L67-33 72-48Q76-51 76-46L73-29 82-38Q86-38 84-33L77-19 69-13 67-4Z',skin,'#fff1bf',1.6);
}
export function cage(c:C){
  const r=random(440);
  local(c,672,315,-.103);
  glow(c,0,0,237,286,'#1cdbff',.73);
  const outline='M0-219L99-143 126-51 99 124 0 221 -99 124 -126-51 -99-143Z';
  path(c,outline,grad(c,-96,-79,109,65,'#0853a1','#1e245e','#30174d','#145689'),'#edffff',5);
  glow(c,0,-36,129,182,'#ff7045',.63);
  mai(c);
  for(const side of [-1,1]){
    local(c,0,0,0,side,1);
    path(c,'M0-219L99-143 126-51 99 124 0 221 75 108 87-43 65-128Z',grad(c,24,-159,98,142,'#dbffff','#107bd3b0','#95ffffd1','#2360ba','#ceffff'),'#b9ffff',2.4);
    path(c,'M0-219L65-128 0-145ZM0 221L75 108 0 169ZM99-143L87-43 126-51ZM99 124L87-43 126-51Z','#83e9ff8a','#8fe9ff',1.2);
    path(c,'M126-51L81 52 94-42ZM99 124L30 182 75 108ZM0-219L57-156 64-129Z','#153ba399');
    path(c,'M-6-201L59-129 24-169ZM102-127L115-61 99-67Z','#ffffff');
    c.restore();
  }
  path(c,outline,grad(c,-114,0,123,0,'#9cefffab','#80dcff0c','#56afff0d','#dfffff71'),'#cfffff',2);
  for(let i=0;i<7;i++){
    local(c,66,-26,-2.03+i*.75);
    path(c,[[0,0],[17,5],[34,-3],[36,-8],[48,1],[r(55,89),-8]],undefined,'#fffcd8cc',1.4);
    c.restore();
  }
  spark(c,-100,-144,13,'#21cbff');spark(c,99,124,16,'#56baff');
  glow(c,66,-26,61,61,'#ffa529',.86);spark(c,66,-26,20,'#ff9f24');
  const trail='M66-26C170 72 22 118 92 247Q126 300 106 357';
  path(c,trail,undefined,'#ffb12554',11);path(c,trail,undefined,'#fff6a7',2);
  for(let i=0;i<51;i++){
    const t=r(0,1),x=86+24*sin(t*9)+r(-23,23),y=t*351;
    spark(c,x,y,r(1,5));
  }
  c.restore();
}
