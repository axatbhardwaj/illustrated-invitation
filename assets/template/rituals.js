function paintRituals(p,people,scenery){
 const {sin,cos,PI}=Math;
 const {tau,at,fade,layer,silk,halo,glow,dot,box,path,clip,line,bead,flower,star,random,mix,gold,cream,red,ink,ease,arc}=p;
 const {actor,arm,garland,palm,thread,cloth,clothFill}=people;
 const {leaf,shower}=scenery;
 function platter(x,y,s,contents){
  at(x,y,0,s,()=>{
   const brass=silk(-120,0,120,0,'#75340f','#ffc348','#fff9bd','#ba641d',cream,'#883e18');
   path('M-122 0Q-112 43 -45 48L-54 57H54L45 48Q105 41 122 0Z',brass,gold,2);
   for(let i=-6;i<=6;i++)bead(i*15,28-i*i*.25,5.4,i%2?red:'#05705d');
   dot(0,0,124,'#a84f10',cream,4,19);
   contents();
   path('M-123 0Q0 41 123 0',null,brass,9);
  });
 }
 function haldi(t){
  const a=arc(t,.15,1.8,2.7,4.35),b=arc(t,4.6,6.45,7.4,9.3);
  const bride={
   nod:.055+.09*a,tilt:.09*b,closed:a,
   paint:arc(t,1.7,2.35,8.95,9.9)
  };
  const groom={
   man:true,nod:.085*b,tilt:.08*a,closed:b,
   paint:arc(t,6.35,7,8.95,9.9)
  };
  const left=[t,332,334,1.49,1],right=[t,628,308,1.47,-1];
  function dab(k,[x,y],home){
   return [mix(home,x,k),mix(565,y,k)-22*sin(PI*k),
           -.55+.45*k,38];
  }
  const smear=4*sin(4*t);
  bride.touch=dab(b,people.pose(...right,groom).face(16+smear,13),462);
  groom.touch=dab(a,people.pose(...left,bride).face(16+smear,13),503);
  const her=()=>actor(...left,'yellow',bride);
  const him=()=>actor(...right,'lemon',groom);
  if(t>4.5){him();her()}else{her();him()}
  layer('haldi',280,542,400,252,()=>platter(480,687,1.32,()=>{
    path('M-106 0Q-61 -7 -28 -52Q0 -86 32 -51Q50 -17 106 0Q0 30 -106 0',silk(0,-69,0,0,cream,'#ffb900','#e96601'));
    const rnd=random(912);
    for(let i=0;i<312;i++){
     let y=rnd()*63-59;
     dot((rnd()-.5)*(187+2.6*y),y,rnd()*2.9,i%2?'#fff49c':'#d8660f');
    }
    for(let i=0;i<15;i++)flower(i*15-105,12-.0015*(105-i*15)**2,9,i%2?'#ff8b0d':red,gold,11);
  }));
  star(428,721,14+9*sin(3*t),t*.42);
  shower(t,38,5,'#ffbc17');
  shower(t-1.6,61,2.8,'#ff8b04',true);shower(t-6,64,3,'#ffb200',true);
 }
 function gift(x,y,s,t,name){
  at(x,y,0,s,()=>platter(0,0,1,()=>{
   for(let j=0;j<3;j++){
    const n=[name,'yellow','bride'][j];
    at(-77,-21-j*18,0,1,()=>{
     box(0,0,153,19,clothFill(n,130));box(6,1,4,18,gold);box(132,1,10,18,gold);
     for(let i=0;i<9;i++)flower(18+i*13,9,5,gold,cloth[n][0],5);
    });
   }
   for(let i=0;i<5;i++)leaf(4,-57,-1.3+i*.63,68,'#124536','#60823a');
   path('M-4 -141Q-40 -107 -20 -84Q0 -61 19 -84Q38 -111 -4 -141',silk(-20,0,23,0,'#753022','#bd6939','#6e3625'),gold);
   for(let i=0;i<9;i++)flower(-50+i*13,-69,11,i%2?cream:red,gold);
   star(60,-46,10+6*cos(t*4),t);
  }));
 }
 function bhaat(t){
  // Separate turns for each household. The gold wash masks the cut to evening.
  const u=t%6,night=t>=6,offer=arc(u,.35,2.9,4.65,5.95);
  if(night)box(-40,-20,1040,850,silk(0,0,0,800,'#1c113cc9','#36215e85','#1d0e35aa'));
  for(let i=0;i<22;i++){
   let x=40+i*42,y=102+108*sin(i*PI/21);
   glow(x,y,24,'#ffaf3d',.54+.34*cos(t*3+i));dot(x,y,4.5,cream);
  }
  const x=mix(374,482,offer),y=532-22*sin(PI*offer)-15*offer;
  const receive=ease(offer,.12,.89);
  actor(t,236,346,1.25,1,'rose',{
   man:true,tilt:offer*.08,nod:.18*offer,tilak:1,
   touch:[x-76,y+46,-.2],farTouch:[x+8,y+62,-.13]
  });
  actor(t,715,night?337:353,1.25,-1,night?'navy':'teal',{
   man:night,nod:.29*offer,tilt:.05*offer,
   touch:[mix(611,x+80,receive),mix(560,y+46,receive),-.22]
  });
  gift(x,y,1.12,t,night?'navy':'teal');
  shower(t,29,6,night?'#f06798':'#ffb324');
  fade(arc(t,5.45,6,6,6.52),()=>box(-30,-20,1020,860,'#ffdf95'));
 }
 function godh(t){
  // The gift moves only once. The empty hand returns to the giver's heart.
  const k=ease(t,.1,3.55);
  const handoff=ease(k,.06,.41);
  const raise=ease(t,3.15,5.3),rest=ease(t,6.6,8.35);
  const bless=arc(t,3.55,5.3,6.6,7.95);
  const x=429+117*k,y=512+98*k-12*sin(k*PI);
  const seated=actor(t,641,367,1.44,-1,'plum',{
   nod:.1+.24*bless,closed:bless,tilt:.11*bless,
   touch:[mix(537,x+62,handoff),mix(621,y+59,handoff),-.13]
  });
  const [X,Y]=seated.face(3,-48);
  // She lets go while both hands support the tray. The recipient lowers it.
  const carry=mix(k,.5,ease(k,.41,.59));
  const holdX=349+117*carry,holdY=562+98*carry-12*sin(carry*PI);
  const lean=arc(t,.1,2.1,6.6,8.35);
  actor(t,333+25*lean,298+30*lean*(1-raise),1.32,1,'leaf',{
   nod:.09+.1*lean,tilt:.19*lean,
   touch:[mix(mix(holdX,X,raise)-50*sin(PI*raise),385,rest),
          mix(mix(holdY,Y,raise)-38*sin(PI*raise),413,rest)-24*sin(PI*rest),
          -.2-.04*raise-.47*rest,29+3*raise]
  });
  gift(x,y,1.18,t,'teal');
  shower(t-4.4,102,3.2,'#e93953',true);
  // Separate the settled pose from the next offering at the loop seam.
  fade(ease(t,9.12,9.78),()=>box(-30,-20,1020,860,
   halo(548,564,720,'#fff6ce','#f8b969','#a72f41')));
 }
 // Each contour is traced by the same moving tip that deposits the henna.
 const contours=[];
 function petalRing(n,r,h,w,phase=0,taper=0){
  for(let i=0;i<n;i++){
   const a=tau*i/n+phase;
   contours.push(Array.from({length:25},(_,j)=>{
    const b=tau*j/24,L=r+h*(1-cos(b))*.5;
    const W=w*sin(b)*(1+taper*cos(b));
    return [L*cos(a)+W*sin(a),L*sin(a)-W*cos(a)];
   }));
  }
 }
 for(let r of [15,20])petalRing(1,-r,2*r,r);
 petalRing(9,22,17,6);
 petalRing(18,43,17,5.3,.1,-.4);
 petalRing(18,64,22,8,.1,.43);
 // Only the tips separate. Each valley flows into a shaded contact
 // line between two fingers, fading out at the fold of the palm.
 const handShape='M-81 440C-72 311 -60 166 -80 126'+
  'C-101 86 -116 53 -114 4C-112 -34 -104 -60 -102 -94'+
  'C-100 -119 -105 -133 -102 -154C-100 -174 -102 -195 -100 -211'+
  'C-98 -232 -72 -232 -69 -211Q-67 -193 -64 -192'+
  'C-62 -192 -64 -211 -62 -231C-60 -249 -64 -277 -42 -278'+
  'C-19 -280 -25 -252 -21 -235Q-19 -221 -17 -222'+
  'C-14 -222 -13 -252 -10 -267C-8 -282 -11 -307 11 -307'+
  'C34 -307 30 -282 33 -267Q34 -248 36 -248'+
  'C39 -248 36 -284 58 -285C77 -286 80 -264 80 -243'+
  'C80 -222 85 -208 83 -188C81 -162 86 -144 85 -122'+
  'C84 -99 98 -84 98 -62'+
  'C96 -31 101 -12 116 -33C128 -49 138 -55 149 -69'+
  'C164 -88 191 -102 199 -87C209 -68 181 -45 172 -30'+
  'C162 -11 155 -3 149 18C139 58 122 86 95 110'+
  'C66 136 69 162 71 206L86 440Z';
 const henna='#722525';
 // Root, length, angle and half-width, also used to seat the ring.
 const digits=[
  [-80,-92,134,-.033,18],[-38,-105,173,-.022,22],
  [10,-113,194,.005,24],[58,-108,177,.005,23],
  [124,-8,108,.75,24,true]
 ];
 function nail(x,y,len,r,w){
  at(x,y,r,1,()=>at(0,-len,0,w/22,()=>{
   path('M-11 8C-11 -6 -4 -17 0 -18C4 -17 11 -6 11 8Z',
    silk(-11,0,11,0,'#ffd9ba','#c97875','#954558','#eb977c'),
    '#883e38',1.8);
   path('M-8 -3Q-6 -10 -2 -12',null,'#ffe1c9',1.8);
  }));
 }
 function wash(x,y,w,h,r,color,opacity){
  at(x,y,r,w,()=>glow(0,0,1,color,opacity),h);
 }
 function decorateDigit(x,y,len,r,w,thumb=false){
  at(x,y,r,1,()=>{
   wash(-w*.8,-len*.51,11,len*.64,0,'#a9432b',.65);
   wash(w*.86,-len*.55,9,len*.61,0,'#bd4925',.52);
   wash(1,-len*.46,w*.88,len*.69,0,'#ffecb3',.93);
   wash(-1,15-len,w,32,0,'#ed7956',.55);
   wash(4,21-len,w*.68,24,0,'#fff0c0',.79);
   wash(-4,-len*.26,w*.76,26,0,'#ffe2ac',.75);
   wash(-1,-6,w*1.16,38,0,'#ffd895',.83);
   // A narrow scalloped cuff leaves the round pad visible.
   at(0,-len,0,w/22,()=>{
    path('M-17 27Q0 41 17 27M-18 33Q0 47 18 33',null,henna,2);
    for(let i=-2;i<=2;i++)dot(i*6,45-i*i*.85,1.65,henna);
    path('M-2 19Q-7 11 1 8Q7 15 -2 19',henna);
    dot(-2,24,1.6,henna);
    for(const a of [-1,1])dot(a*7,20+a,3.8,henna,null,0,1.65,-a*.67);
   });
   if(thumb){
    flower(0,-24,13,henna,'#ffbf83');
    return;
   }
   for(const k of [.37,.69]){
    at(0,-len*k,0,w/22,()=>{
     path('M-14 -1Q-2 4 14 -2M-9 4Q0 7 8 3',null,
      '#ae4a3180',1.45);
    });
   }
   const centre=-len*.54;
   at(0,centre,0,w/22,()=>{
    for(const s of [-1,1])at(0,0,0,1,()=>{
     path('M-17 8Q0 28 17 8',null,henna,2.7);
     path('M-17 14Q0 33 17 14',null,henna,1.8);
     for(const a of [-1,1])dot(15*a,0,1.8,henna);
    },s);
    flower(0,0,10.5,henna,'#ffb878');
   });
   // Fit the vine between the flower and the web.
   at(0,centre+30,0,w/22,()=>{
    path('M0 0Q-5 12 0 25T-1 48',null,henna,2);
    for(let i=0;i<4;i++){
     const a=i%2?1:-1;
     dot((i<2?-2:2)+a*6,i*9+4,7,henna,null,0,3,-a*.7);
    }
    dot(0,48,3,henna);
   },(-centre-47)/48);
  });
 }
 function paintHand(){
  for(const d of digits)nail(...d);
  path(handShape,silk(-114,0,114,0,'#c86442','#f59b69',
   '#ffc48b','#ffbe82','#e98354'));
  clip(handShape,()=>{
   wash(7,-190,157,166,0,'#ffb877',1);
   wash(169,-45,72,81,.5,'#ffba7d',1);
   wash(-78,21,42,99,-.19,'#ffbc7a',.84);
   wash(95,49,47,105,.53,'#ffdc96',.92);
   wash(47,64,78,26,-.94,'#ce582e',.4);
   wash(-3,6,89,80,0,'#ef835c',.48);
   for(const d of digits)decorateDigit(...d);
   for(const [x,y,a,seam] of [
    [-60,-94,-.04,'M-64 -192C-62 -174 -64 -155 -61 -140S-62 -112 -60 -94'],
    [-14,-110,-.024,'M-17 -222C-18 -201 -13 -188 -15 -167S-14 -136 -14 -110'],
    [35,-115,.01,'M36 -248C36 -222 33 -203 35 -187S34 -139 35 -115']
   ]){
    path(seam,null,'#96342629',7);
    path(seam,null,'#862a207d',2.2);
    wash(x,y,10,26,a,'#9b3b2b',.64);
    at(x,y,a,1,()=>path('M0 0Q-1 7 2 14M0 4Q-3 7 -6 7',null,
     '#94342578',1.5));
   }
   path('M-108 -46C-59 -84 19 -51 45 -82M-101 -34Q-84 -45 -68 -44'+
    'M-76 25C-32 -6 15 -5 76 -50M89 -37C43 -9 60 71 13 111'+
    'M99 -21Q74 -9 70 27M135 -19Q142 -3 158 -5'+
    'M-51 109Q-31 114 -17 111',null,'#a343305e',1.9);
   path('M-95 -51Q-59 -67 -26 -62M57 39Q68 3 65 -6'+
    'M146 -13L153 -11',null,'#ffdb9cba',1.8);
  });
  path(handShape,null,'#923729',2.45);
 }
 // Back of the bride's left hand. Keep the same finger axes as the ring,
 // but place the nails, knuckles and tendons on the visible surface.
 function bridalHand(){
  const silhouette='M-77 440C-72 326 -46 198 -59 134C-66 95 -98 47 -99 -9'+
   'L-99 -96Q-100 -144 -99 -201C-99 -230 -77 -238 -72 -206L-63 -113'+
   'Q-61 -105 -59 -120L-56 -217C-55 -251 -57 -277 -43 -278'+
   'C-24 -280 -26 -244 -24 -217L-19 -123Q-17 -111 -14 -125L-8 -267'+
   'C-7 -290 -6 -307 10 -307C28 -307 25 -284 27 -259L31 -130'+
   'Q33 -116 36 -132L44 -249C45 -274 48 -285 60 -285'+
   'C77 -284 74 -255 75 -238L76 -122Q80 -86 82 -57'+
   'Q84 -15 113 -36C142 -58 178 -106 193 -94C213 -76 180 -54 160 -18'+
   'C135 31 126 62 83 101Q48 132 55 187L79 440Z';
  path(silhouette,silk(-114,0,124,0,'#bf573b','#ef925b','#ffca91','#ffc08a','#dd734e'));
  clip(silhouette,()=>{
   wash(52,12,126,126,.13,'#fff0c1',.48);
   wash(136,3,33,86,.67,'#ffdea2',.84);
   for(const [x,y,len,r,w,thumb] of digits){
    at(x,y,r,1,()=>{
     wash(0,-len*.49,w*1.1,len*.8,0,'#ffe7b0',.79);
     wash(w*.86,-len*.55,9,len*.61,0,'#b85539',.58);
     if(!thumb){
      wash(0,6,w,20,0,'#fff2c5',.89);
      wash(0,89,10,109,x/260,'#ffe7ac',.54);
      for(const k of [.35,.67]){
       at(0,-len*k,0,w/22,()=>{
        wash(0,1,19,15,0,'#ffb580',.91);
        path('M-11 0Q-2 -5 11 0M-6 4Q0 1 7 4',null,'#ad543c89',1.45);
       });
      }
     }
     at(0,-len*.52,0,w/22,()=>{
      path('M-19 6Q0 18 19 6M-19 11Q0 23 19 11',null,henna,2);
      flower(0,0,10,henna,'#f8bc6f',6);
      for(let j=0;j<3;j++)dot(0,22+j*6,2.4-j*.48,henna);
     });
    });
   }
   path('M79 -47Q87 -5 68 35',null,'#ab503744',3);
   // A diagonal trail of henna runs from the index knuckle to the cuff.
   path('M-58 136C-72 47 66 40 56 -90M-52 138C-65 46 72 46 62 -87',null,henna,2.2);
   for(const [x,y,r] of [[-41,96,12],[-8,51,24],[34,-3,19],[57,-52,11]]){
    for(let i=0;i<10;i++){
     const a=tau*i/10;
     dot(x+cos(a)*r*1.25,y+sin(a)*r*1.25,2.1,henna);
    }
    flower(x,y,r,henna,'#ffbe80',9);
    dot(x,y,r*.25,henna);
   }
   for(const [x,y,a] of [[-31,73,-1.7],[-34,41,-2.5],[6,22,-1.7],
                          [17,47,.2],[58,1,.42],[28,-27,-2.55],[58,-28,.1]]){
    at(x,y,a,1,()=>{
     path('M0 0Q8 -16 29 0Q10 10 0 0',henna);
     path('M2 -1Q10 -4 20 -1',null,'#ffbf84',1.5);
    });
   }
  });
  path(silhouette,null,'#923729',2.45);
  for(const [x,y,len,r,w] of digits){
   at(x,y,r,1,()=>at(0,-len,0,w/22,()=>{
    path('M-11 13C-11 -1 -5 -12 0 -15C7 -11 12 1 11 14L11 19C9 29 -9 31 -11 18Z',
     silk(-13,0,14,0,'#6b0d27','#d72646','#bc0d30','#870f28'),'#8c2635',1.65);
    path('M-10 20Q0 28 11 18',null,gold,1.9);
    path('M-7 11Q-8 -1 -3 -5',null,'#ffac99',2.5);
    dot(0,17,1.9,cream);
   }));
  }
  // Curve the chooda around the wrist, alternating pearls and red enamel.
  const metal=silk(-70,0,70,0,'#af5a1a',cream,gold,'#a24d0d',cream);
  const ruby=silk(-70,0,70,0,'#710f32','#e8214a','#ff8050','#ce123e','#6b0d27');
  for(let i=0;i<12;i++)at(0,167+i*12,0,1,()=>{
   path('M-65 0Q0 24 65 0',null,henna,16);
   path('M-65 0Q0 24 65 0',null,i%3?ruby:metal,13);
   if(i%3===0)for(let j=-5;j<=5;j++)bead(j*12,12-j*j*.4,5,cream);
  });
 }
 // The lid pivots about its back seam. The outside and lining share
 // the groom's navy silk and the gold thread motif from his cuff.
 function lid(lift,trim){
  const height=(236-33*lift)*cos(PI*lift);
  at(0,303+29*ease(lift,0,.5),0,1,()=>{
   const rim='M-246 0H246Q266 0 269 19L288 202Q290 236 255 236H-255Q-290 236 -288 202L-269 19Q-266 0 -246 0Z';
   if(lift<.5)at(0,25*(1-lift*2),0,1,()=>path(rim,clothFill('navy',290),trim,4),height/236);
   if(Math.abs(height)<1)return;
   at(0,0,0,1,()=>{
    path(rim,clothFill('navy',280),trim,6);
    path('M-235 15H235Q252 15 254 37L268 192Q271 219 242 219H-242Q-271 219 -268 192L-254 37Q-252 15 -235 15Z',
     halo(0,125,280,'#294a79','#13234c','#090f2b'),gold,2);
    for(const s of [-1,1])at(0,118,0,s,()=>{
     path('M46 1C94 61 125 -71 177 -17Q192 3 169 10Q151 13 158 -5M79 19Q167 -10 222 43',
      null,gold,2.4);
     for(const [x,y,a] of [[90,4,.9],[120,-18,.32],[185,20,1.15],[213,36,1.8]])
      at(x,y,a,1,()=>thread(0,0,15,red));
     for(let i=0;i<9;i++)dot(27*i+9,82,2.2,gold);
    },1);
    for(let i=0;i<12;i++)at(0,118,i*PI/6,1,()=>thread(0,-39,16,red));
    flower(0,118,32,gold,red,12);
    bead(0,118,12,red);
   },height/236);
  });
 }
 function solitaire(t,scale){
  at(0,0,0,scale,()=>{
   bead(0,0,15,'#b1ece9');
   path('M-12 0L-8 -9L1 -12L10 -7L12 3L6 11L-6 10Z','#00637c',cream,1);
   path('M-12 0L1 -12L10 -7L3 -5L-5 3Z','#88fff3');
   path('M-12 0L-5 3L6 11L-6 10ZM3 -5L12 3L6 11Z','#21baca');
   path('M-5 3L-2 -5L3 -5L6 3L0 7Z','#e7ffff');
   for(const a of [-1,1])for(const b of [-1,1])dot(a*10,b*10,1.9,gold);
   star(-8,-8,6+3*sin(t*4)+13*arc(t,8.5,9,9.12,9.7),t*.6);
  });
 }
 function ringBox(lift,t){
  const trim=silk(-270,0,270,0,'#a35920',cream,gold,'#ad6124',cream,gold);
  const seat='M-232 331H232Q259 331 264 352L288 508Q294 551 245 551H-245Q-294 551 -288 508L-264 352Q-259 331 -232 331Z';
  wash(0,636,357,64,0,'#420b21',.85);
  path('M-288 517L-283 590Q-281 630 -241 630H241Q281 630 283 590L288 517Z',
   clothFill('navy',282),trim,5);
  line([-275,611,275,611],trim,3);
  for(let i=0;i<6;i++)for(const s of [-1,1])thread(s*(58+i*37),589,12,red);
  path(seat,clothFill('navy',290),trim,6);
  path('M-233 518Q-269 518 -260 487L-242 373Q-240 350 -213 350H213Q240 350 242 373L260 487Q269 518 233 518Z',
   silk(0,350,0,520,'#050a23','#162952','#263e6a','#070c23','#38507c'),gold,2);
  line([-251,331,251,331],trim,8);
  if(lift>=.5)lid(lift,trim);
  for(const s of [-1,1])at(100*s,495,0,1,()=>{
   wash(0,0,110,19,0,'#02021b',1);
   line([-87,1,87,1],'#080e28',6);
   at(0,0,0,1,()=>{
    const band=silk(-83,0,83,0,'#9b480b','#fff7cc','#ffc146','#aa5209','#fff6a2','#f9af32','#fff8ca');
    const inside=silk(0,-140,0,0,'#fff7c0','#f19b20','#9f4306',gold);
    dot(0,-69,69,null,'#521f18',s<0?27:18,67);
    dot(0,-69,69,null,band,s<0?23:14,67);
    dot(0,-66,s<0?60:64,null,inside,7,59);
    path('M-61 -105Q-43 -139 -4 -138M69 -71Q68 -39 44 -22',null,cream,3);
    if(s>0)for(const d of [-1,1])for(let i=0;i<3;i++)
     bead(d*(29+i*10),-130+i*6,5-i*.5,cream);
    if(s>0 && lift<1)at(0,-140,0,1,()=>solitaire(t,2.25));
   },.49+.51*lift);
   path('M-91 4Q0 -5 91 4Q0 24 -91 4Z','#243961');
  });
  if(lift<.5)lid(lift,trim);
  at(0,564,0,1,()=>{
   path('M-39 -12H39Q36 22 0 29Q-36 22 -39 -12Z',trim,'#9a4f20',3);
   bead(0,5,14,red);
  });
 }
 function engagement(t){
  const lift=ease(t,4.41,5.63),cut=6.55;
  const flash=arc(t,6.21,cut,cut,6.98);
  if(t<cut){
   at(480,0,0,1,()=>{
    if(lift<1)ringBox(lift,t);
    else fade(1-ease(t,6.32,cut),()=>layer('ring-box',-360,77,720,634,()=>ringBox(1)));
    if(lift===1)at(100,355,0,1,()=>{
     solitaire(t,2.25-1.03*flash);
    });
    star(-152,375,28*arc(t,5.55,5.79,5.85,6.32),t);
   });
  }else{
   // Anchor the turn to the ring finger so the stone never slips.
   const turn=ease(t,6.8,10.05),settle=ease(t,10,12);
   const angle=.62-.26*turn+.065*settle;
   const [x,y,,r]=digits[1];
   at(580-112*turn+10*settle,355-17*turn+9*settle,angle,1.22,()=>{
    at(-x-29*sin(r),-y+29*cos(r),0,1,()=>{
     fade(ease(t,cut,6.84),()=>{
      p.c.shadowColor='#59201891';
      p.c.shadowOffsetY=14;
      p.c.shadowBlur=21;
      layer('bridal-hand',-158,-340,390,788,bridalHand,1.65);
      p.c.shadowColor='transparent';
      star(35,212,14+9*sin(4*t),t);
      wash(-120+224*turn,-6,57,195,-.32,'#fff5b4',.16*sin(turn*PI));
      at(x,y,r,1,()=>at(0,-29,0,1,()=>{
       const front='M-19 0C-19 13 19 13 19 0';
       path(front,null,'#934121',10);
       path(front,null,silk(-22,0,22,0,'#a24d0d',gold,cream,gold,'#a24d0d'),7);
       for(const a of [-1,1])bead(a*15,6,3,cream);
      }));
     });
    });
    glow(0,0,73,'#fff5b4',.36);
    solitaire(t,1);
   });
  }
  fade(flash,()=>{
   glow(580,355,247,'#ffc554',.77);
   glow(580,355,106,'#fff6bc',.91);
   star(580,355,76*flash,t*.72);
   for(let i=0;i<7;i++){
    const a=tau*i/7+t*.62,r=57+37*flash;
    star(580+cos(a)*r,355+sin(a)*r,6+5*sin(i+t*7),a);
   }
  });
 }
 function bangles(width){
  for(let i=0;i<6;i++)at(0,111+9*i,0,width,()=>path('M-70 0Q0 56 70 -3',null,henna,i%2?2:5));
  at(0,0,0,width,()=>{
   for(let i=0;i<12;i++){
    let y=193+i*9;
    line([-91,y,90,y],i%3?red:gold,10);
    if(i%3===0)for(let j=-5;j<=5;j++)bead(j*16,y,6,cream);
   }
  },1);
 }
 function mehendiHand(t,progress){
  layer('mehendi-palm',-158,-340,390,788,paintHand,1.65);
  bangles(1);
  let tip=[0,0],n=progress*contours.length;
  // Lift the cone between petals instead of teleporting to the next.

  contours.forEach((pts,i)=>{
   if(n<i)return;
   if(i&&n-i<.23){
    const u=ease(n-i,0,.23);
    tip=tip.map((v,j)=>mix(v,pts[0][j],u));
    return;
   }
   const index=24*ease(n-i,i ? .23 : 0,1);
   const k=1+Math.floor(index);
   if(k<1)return;
   line(pts.slice(0,k).flat(),henna,i<11?4:3.2);
   tip=pts[k-1];
   const next=pts[k];
   if(next){
    const u=index%1;
    tip=[mix(tip[0],next[0],u),mix(tip[1],next[1],u)];
    line([...pts[k-1],...tip],henna,3.2);
   }
  });
  fade(ease(progress,.91,1),()=>{
   flower(0,0,9,henna,'#ffb878',6);
   for(let j=0;j<18;j++){
    const a=tau*j/18+.1;
    fade(ease(n,contours.length-18+j+.8,contours.length-17+j),()=>{
     dot(73*cos(a),73*sin(a),4.7,henna,null,0,2.4,a);
    });
   }
   for(let j=0;j<40;j++)dot(93*cos(tau*j/40),93*sin(tau*j/40),2.7,henna);
  });
  fade(1-ease(progress,.97,1),()=>{
   at(...tip,sin(t*2)*.1-.58,1,()=>{
    const foil=silk(0,-35,0,35,'#0e3839','#61c5a5','#124747','#072836');
    path('M0 0L334 -56L334 52Z',foil,gold,2);
    for(let j=1;j<=6;j++)line([48*j,-j*7,48*j,j*7],gold,3);
    for(let j=0;j<3;j++)flower(166+48*j,0,14,gold,'#08785f');
   });
  });
 }
 function mehendi(t){
  const k=arc(t,0,3.7,7.3,11.8);
  fade(.39,()=>box(-30,-30,1020,860,'#022828'));
  for(let s of [-1,1])for(let i=0;i<4;i++){
   let x=480+s*(227+i*49),y=545+91*cos(i*4+t+s);
   at(x,y,i+t*.25,1,()=>{
    flower(0,0,39,'#ff7091',gold,12);flower(0,0,29,'#c82259','#ffde83',9);flower(0,0,16,'#ff7091',cream);
   });
  }
  at(448,507+22*k,.045*sin(t*tau/12)-.335,1.13+.11*k,()=>{
   mehendiHand(t,.08+.92*ease(t,.15,9.45));
  });
  for(let i=0;i<5;i++)star(371+i*38,754+5*sin(i+t),9+7*cos(2*t+i),t);
  shower(t,21,6,'#ed4a6d');
 }
 function sagai(t){
  if(t<3.86){
   const k=arc(t,0,1.45,2,3.5);
   const groom=actor(t,599,323,1.66,-1,'navy',{
    man:true,nod:.22*k,closed:k,tilak:ease(t,1.36,1.86)
   });
   const [x,y]=groom.face(31,-12);
   actor(t,268,354,1.51,1,'teal',{
    man:true,tilt:.14*k,
    touch:[mix(411,x,k)-26*sin(k*PI),mix(557,y,k),-.65,38]
   });
  }else{
   box(-35,-35,1030,870,silk(0,0,0,800,'#761237','#af2951','#431436'));
   glow(480,442,457,'#ffa236',.61);
   for(let j=0;j<24;j++)at(480,413,tau*j/24+t*.032,j%2?1:.86,()=>{
    path('M0 -190Q-100 -337 0 -467Q100 -337 0 -190',
     silk(0,-190,0,-467,'#ffab4900','#cd124870','#f3426380'),'#ffde8466',2);
    path('M0 -412Q-36 -344 0 -263Q36 -344 0 -412',null,'#ffcf6e52',1.5);
    dot(0,-428,3,'#ffdc7f99');
   });
   for(let j=0;j<14;j++){
    const a=tau*j/14+.024*t;
    star(480+330*cos(a),413+263*sin(a),8+8*sin(j*13+3*t),a+t*.4);
   }
   shower(t-6.46,86,4.3,'#ff9b90',true);
   engagement(t);
  }
  fade(arc(t,3.32,3.84,3.88,4.35),()=>{
   box(-30,-20,1020,860,'#ffdf95');
  });
 }

 function fireworks(t,x,y,size,color){
  const u=t%4;
  if(u<.55){glow(x,y+770*(1-u/.55),18,cream);return}
  const rnd=random(x),k=(u-.55)/3.45;
  fade(1-ease(k,.25,.85),()=>{
   glow(x,y,185,color,.5*(1-ease(k,0,.32)));
   for(let i=0;i<65;i++){
    const r=size*(.35+.65*rnd()),a=tau*i/65;
    const pos=s=>[x+cos(a)*r*(1-(1-s)**3),y+sin(a)*r*(1-(1-s)**3)+170*s*s];
    const end=pos(k);
    line([...pos(Math.max(0,k-.067)),...end],color,1.75);
    dot(...end,2.4,cream);if(i%6===0)star(...end,6+k*2,t);
   }
  });
 }
 function sangeet(t){
  fireworks(t+.85,289,213,181,'#ffb843');fireworks(t+2.6,694,266,206,'#ff758e');
  for(let i=0;i<4;i++)at(165+i*215,25,.45*sin(t*tau/4+i),1,()=>{
   path('M0 0L-115 812H115Z',silk(0,0,0,820,'#ffeffc85','#ff85e008'));
  });
  const beat=t*tau/1.6;
  for(let i=0;i<4;i++){
   const s=i%2?-1:1,back=i<2,b=beat+PI*(i%2)+.18*i;
   const a=sin(b*.5),h=cos(b),hop=sin(b)**2;
   const x=480-s*(back?284:118)+19*a;
   const y=(back?384:327)-16*hop;
   dot(x,back?690:704,112-12*hop,'#170e374f',null,0,13);
   const clap=arc(t%3.2,1.08,1.58,1.73,2.24);
   const touch=back?null:[
    mix(x+95*s,480-7*s,clap),mix(y+12+57*a,285,clap),
    mix(-.88+.77*a,-1.34,clap)
   ];
   actor(t+i,x,y,back?.72:.895,s,['teal','rose','plum','navy'][i],{
    man:i===3,spin:sin(b),step:sin(b),tilt:.09*a,nod:.13*h,
    touch,hand:[92+16*h,28+72*a,-.88+.77*a],
    far:[-56+20*a,10-65*h,-1.7+.7*h]
   });
  }
  const rnd=random(94);
  for(let i=0;i<134;i++){
   let u=(rnd()+t*1.25)%1,s=i%2?1:-1;
   let x=480+s*(334+(rnd()-.48)*197*u),y=749-925*u+694*u*u;
   const radius=3+5*rnd();
   fade(ease(u,0,.055)*(1-u),()=>{
    line([x,y,x+s*2,y+11],gold,2.4);star(x,y,radius,t);
   });
  }
  shower(t,46,16/3,'#ff5e8a');
 }
 return {
  haldi:{duration:10,color:'saffron',frame:haldi},
  mehendi:{duration:12,color:'grove',frame:mehendi,sun:[343,300]},
  bhaat:{duration:12,color:'dawn',frame:bhaat},
  sagai:{duration:12,color:'rani',frame:sagai},
  godh:{duration:10.5,color:'rani',frame:godh,sun:[564,273]},
  sangeet:{duration:16,color:'peacock',frame:sangeet,loop:true}
 };
}
