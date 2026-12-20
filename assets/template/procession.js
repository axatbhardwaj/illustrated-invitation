function paintProcession(p,people,scenery){
 const {sin,cos,PI}=Math;
 const {tau,at,fade,layer,silk,halo,glow,dot,box,path,line,bead,flower,star,mix,gold,cream,red,ink,ease,arc}=p;
 const {actor,arm,garland,palm,thread,cloth,clothFill}=people;
 const {leaf,shower}=scenery;
 const stride=174;
 function road(walk){
  // Track the horse. Carry the original floral border and fallen petals
  // past its feet at exactly the speed of a planted hoof.
  box(-480,186,960,128,silk(0,186,0,314,'#163d41','#235251','#163d41'));
  for(const y of [187,192,226,250,276])box(-480,y,960,y===187?3:1,'#ffb96764');
  for(let i=-3;i<=5;i++){
   const x=(i-walk%3)*stride;
   for(let j=0;j<3;j++)flower(x+j*stride/3,262,18,'#ffd17855','#163d41');
   const n=(i+3)%3;
   dot(x+22,201+6*n,8,'#ffb040',null,0,3,-.24);
   dot(x+55,235-4*n,10,'#ed5a44',null,0,4,.32);
   dot(x+66,230-4*n,5,cream,null,0,2,-.18);
   dot(x+125,216+10*sin(n*3+1),7,'#ffdb85',null,0,3,.11);
  }
 }
 function steed(t,walk){
  const cycle=walk*tau;
  const bob=3.5*cos(2*cycle-.5),nod=.036*sin(2*cycle-1);
  const white=silk(0,-52,0,66,'#fffde6','#ffebcb','#ce957a');
  function leg(near,front,beat){
   // Each hoof supports the body for 62% of a stride. Ease through
   // one full stride in world space only while off the ground.
   const phase=(walk+1-beat/4)%1,stance=.62;
   const swing=Math.max(0,(phase-stance)/(1-stance));
   const flex=sin(PI*swing)**2;
   const lift=(front?37:30)*flex;
   const dx=stride*(stance/2-phase+ease(phase,stance,1));
   const x=dx+(front?10:-7),floor=near?219:211;
   const y=floor-lift-bob;
   dot(x,floor-bob,21-7*flex,'#230f265e',null,0,4-2*flex);
   // Rotate about the sole. The fetlock follows the pastern, the
   // fore knee folds forward and the hind hock points back.
   const angle=flex*(.48-.58*swing);
   const ankleX=x-5*cos(angle)+30*sin(angle);
   const ankleY=y-5*sin(angle)-30*cos(angle);
   const jointX=.53*dx+(front?8+32*flex:-26-9*flex);
   const jointY=ankleY-Math.sqrt(76**2-(jointX-ankleX)**2);
   const upperX=front ? .26*dx-6+16*flex : .42*dx+12+9*flex;
   const upperY=jointY-Math.sqrt((front?62:78)**2-(jointX-upperX)**2);
   const color=near?'#fce5c7':'#bd8169';
   line([ankleX,ankleY,x,y-14],color,18);
   line([jointX,jointY,ankleX,ankleY],color,15);
   line([upperX,upperY,jointX,jointY],color,21);
   // Taper the forearm and gaskin towards the joint.
   dot(mix(upperX,jointX,.32),mix(upperY,jointY,.32),front?15:18,
    color,null,0,front?34:41,Math.atan2(upperX-jointX,jointY-upperY));
   line([0,5,upperX,upperY],color,front?37:47);
   dot(0,8,front?30:44,color,null,0,56,-.1);
   dot(jointX,jointY,13,color);
   dot(ankleX,ankleY,11,color);
   at(x+12*sin(angle),y-12*cos(angle),angle,1,()=>{
    path('M-11 -7L9 -7L22 12L-14 12Z',ink,gold,1);
    for(let i=0;i<3;i++)line([-11,-10-i*6,11,-10-i*6],i%2?red:gold,5);
   });
  }
  road(walk);
  dot(0,217,249,'#2d12286e',null,0,15);
  at(0,bob,0,1,()=>{
   at(-119,0,0,1,()=>leg(false,false,2));
   at(119,0,0,1,()=>leg(false,true,3));
   at(-157,-27,.13*sin(cycle),1,()=>{
    path('M12 0C-104 -11 -35 143 -118 179Q-43 189 -26 108Q-12 66 8 46',silk(-95,8,2,72,'#e1ac78','#fff8c6','#c27c5c'));
    path('M-78 167Q-38 141 -32 61M-68 147Q-47 117 -41 67',null,'#b76b48',3);
   });
   path('M-170 -32C-134 -114 24 -22 121 -85L166 -36C172 59 83 92 -8 75C-112 52 -159 81 -170 17Z',white,'#c0764e',2);
   at(-123,0,0,1,()=>leg(true,false,0));
   at(120,0,0,1,()=>leg(true,true,1));
   at(106,-10,nod,1,()=>{
    path('M-64 -28Q-18 -241 85 -206Q153 -186 178 -73Q157 -43 127 -78L79 -126Q68 29 10 54Z',silk(6,-60,121,-90,'#ca825d','#fff3ce','#fffceb'));
    path('M13 -115Q22 -220 86 -210Q28 -224 -8 -177L-30 -150L-13 -156L-58 -84L-39 -92L-52 -47Z','#e5b075');
    path('M61 -197L49 -245Q73 -238 83 -201L89 -246Q106 -234 100 -189','#fff3d4','#c9856e',2);
    path('M134 -99Q166 -121 175 -93Q194 -61 170 -56Q151 -56 134 -99','#e7ad89');
    dot(166,-78,5,ink);path('M157 -61Q170 -63 173 -67',null,ink,2);
    path('M71 -196L91 -118L150 -90M134 -95L162 -112M52 -169L117 -195',null,red,11);
    path('M71 -196L91 -118L150 -90M134 -95L162 -112M52 -169L117 -195',null,gold,2);
    dot(107,-157,8,ink,gold,2,6);dot(110,-159,2,cream);
    for(let i=0;i<9;i++)bead(60+i*7,-155-i*3,4,i%2?red:cream);
    at(92,-195,.18*sin(cycle),1,()=>{
     path('M0 0Q-28 -29 1 -76Q32 -42 0 0',red,gold,3);thread(0,-30,14,red);bead(0,0,12,red);
    });
    garland(-22,-81,68,-60,69);
   });
   path('M-103 -58L85 -66L77 91Q-16 146 -113 90Z',clothFill('bride',109),gold,6);
   for(let i=-5;i<5;i++)thread(i*17-4,85-i*i*.68,9,red);
   const hand=[72+3*sin(cycle),-82+4*cos(cycle)];
   const rein=new Path2D();
   rein.moveTo(...hand);
   rein.quadraticCurveTo(177,-15,
    106+150*cos(nod)+92*sin(nod),-10+150*sin(nod)-92*cos(nod));
   path(rein,null,'#802236',5);
   actor(t,-24,-209,.92,1,'groom',{
    man:true,half:true,tilak:1,tilt:.04*sin(cycle),
    touch:[...hand,-.29]
   });
   path('M-15 -46Q44 -64 50 -30L44 45L15 44L5 -12L-20 -6',white,gold,2);
   path('M12 35L46 36Q53 49 76 41Q79 61 12 55',red,gold,3);
   path('M-82 -79Q-124 -52 -116 55L-87 68L-44 -77',clothFill('bride'),gold,4);
  });
 }
 function ghudchadhi(t){
  const walk=t*9/12;
  // Close the actors' breathing and blinks on the same beat as the walk.
  const sway=.94*sin(walk*tau/3);
  for(let i=0;i<8;i++){
   const k=i%2?1:-1,b=walk*tau+i*1.2;
   actor(sway+i,77+115*i+9*cos(b),466-12*sin(b)**2,.47,-k,
    i%2?'plum':'teal',{
     man:i%3===0,hand:[90,-18+37*sin(b),-1.24],
     far:[-48,-10-35*sin(b),-2],tilt:.07*cos(b)
    });
  }
  at(480,467,0,1.09,()=>steed(sway,walk));
  shower(t,66,6,'#ff4534');
 }
 function flame(x,y,size,t){
  at(x,y,.10*sin(t*7),size,()=>{
   glow(0,-24,67,'#ff8b16',.76);
   path('M0 1C-35 -3 -12 -42 3 -68C-9 -44 39 -10 0 1',silk(0,-69,0,0,'#ff6707','#ffbe00','#fff374'));
   path('M0 0Q-21 -10 1 -43Q18 -6 0 0','#fffde4');
  },size*(1+.12*sin(10*t)+.06*cos(19*t)));
 }
 function diya(x,y,t,k){
  at(x,y,0,k,()=>{
   path('M-44 -1Q0 68 44 -1Z',silk(-41,0,43,0,'#88421f',gold,'#be5c22','#823620'),gold,2);
   dot(0,0,44,'#88391b',cream,2,8);
   flame(0,1,1,t);
  });
 }
 function aarta(t){
  const cycle=t*tau/4;
  const a=cycle+.14*sin(cycle);
  const x=472+61*cos(a),y=437+52*sin(a);
  actor(t,647,312,1.45,-1,'groom',{
   man:true,tilak:1,nod:.18+.09*cos(a),
   closed:arc(t%4,1.6,2.4,3.2,4),hand:[44,156,-.5]
  });
  actor(t,260,345,1.33,1,'teal',{
   nod:.10+.1*sin(a),tilt:.09+.05*cos(a),
   touch:[x-30,y+22,-.13],farTouch:[x+39,y+19,-.18]
  });
  for(let j=1;j<26;j++){
   const b=a-.045*j;
   fade((1-j/26)*.65,()=>{
    dot(472+61*cos(b),374+52*sin(b),5-j*.15,cream);
   });
  }
  at(x,y,0,1,()=>{
   glow(0,-60,246,'#ff9012',.46);
   dot(0,0,97,'#e8881c',gold,5,15);
   for(let i=-6;i<=6;i++)flower(i*13,-2,10,i%2?cream:red,gold,12);
   diya(0,-32,t,1.16);
  });
  for(let s of [-1,1]){
   for(let i=0;i<3;i++){
    let h=i*58,X=480+s*(189+89*i);
    box(X-7,681-h,14,h+75,gold);dot(X,681-h,21,'#be6c29',cream,2,16);
    diya(X,662-h,t+i,1);
   }
  }
  shower(t,33,6,'#ed4e29');
 }
 function jaimala(t){
  const first=t<6,u=first?t:t-6;
  const size=1.27,dir=first?1:-1;
  const lift=ease(u,.15,1.7),over=ease(u,1.2,2.55);
  const settle=ease(u,2.55,3.86),release=ease(u,3.86,5.25);
  const bow=arc(u,.42,1.98,3.88,5.24);
  const raise=lift*(1-release);
  const left=347,right=613;
  // The receiving partner bends their knees and bows. The other steps
  // in and lifts a shallow loop, then lets it fall around the shoulders.
  const dip=(first?102:69)*bow;
  const step=29*raise;
  const receiver=actor(t,first?right:left,(first?310:334)+dip,size,-dir,
   first?'groom':'bride',{
    man:first,nod:.11+bow*.36,closed:bow,tilak:first?1:0,
    tilt:bow*.33,
    touch:[first?511:449,(first?487:511)+dip,-.32],
    farTouch:[first?522:438,(first?487:511)+dip,-.32]
   });
  const home=first?left:right;
  // Both ends rise together, pass over the bow and settle on
  // the recipient's shoulders. Let go only once fully seated.
  function end(far){
   const [x,y]=receiver.point(far?-13:52,far?60:66);
   const take=first?1:ease(u,0,.4);
   const grip=home+dir*mix(far?91:102,far?152:106,take);
   const high=first?269:251;
   const extend=lift*(1-settle)*(far?-4:-12)+24*sin(PI*lift);
   return [
    mix(grip,x,over)+dir*extend,
    mix(mix(first?511:487,high,lift),y,settle)
   ];
  }
  const near=end(false),far=end(true);
  function follow([x,y],back){
   return [mix(x,home+dir*(back?91:102),release),
    mix(y,first?511:487,release),
    -.32-.74*raise*(1-settle)];
  }
  const giver=actor(t,home+dir*step,(first?334:310)-14*raise,size,dir,
   first?'bride':'groom',{
   man:!first,tilak:first?0:1,nod:.11,tilt:.11*raise,
   touch:follow(near),farTouch:follow(far,true)
  });
  function wreath([x,y],[X,Y],direction,depth){
   at(x,y,0,direction*size,()=>{
    garland(0,0,(X-x)*direction/size,(Y-y)/size,depth);
   },size);
  }
  if(!first){
   wreath(giver.point(-13,60),giver.point(52,66),-1,121);
  }
  fade(first?1:ease(u,0,.4),()=>{
   wreath(far,near,-dir,112+9*settle-81*lift*(1-settle));
  });
  shower(t,31,6,'#d2243e');
  shower(t-3.1,150,3.2,'#de1d39',true);
  shower(t-9.15,211,4.4,'#e12c54',true);
 }
 function havan(t){
  at(480,600,0,1,()=>{
   glow(0,-42,180,'#ff9825',.7+.17*sin(7*t));
   for(let j=0;j<20;j++){
    const u=(t*.5+j*.21)%1;
    fade(ease(u,0,.09)*(1-u),()=>star(58*sin(j*4+u*2),-46-219*u,6,t+j));
   }
   for(let j=0;j<9;j++)flame(j*13-52,-13,1.79-.19*Math.abs(j-4)+sin(4*t+j)*.21,t+j);
   for(let j=0;j<4;j++){
    const w=104-j*12;
    box(-w,-10+j*19,2*w,23,silk(-w,0,w,0,'#62152e','#bd3d18','#8e152c','#5e2131'));
    box(-w,-10+j*19,2*w,3,gold);
    for(let x=15-w;x<w;x+=17)flower(x,1+j*19,6,gold,red);
   }
  });
 }
 function phere(t){
  layer('dais',-20,412,1000,401,()=>{
   dot(480,662,532,silk(0,440,0,782,'#ae5726','#e38d37','#98321d','#541329'),cream,4,228);
   for(let j=0;j<7;j++)dot(480,639,415-29*j,null,'#ffb844',1.8,193-15*j);
   for(let j=0;j<44;j++){
    const a=tau*j/44;
    flower(480+365*cos(a),639+165*sin(a),15,'#ffb742',red,9);
   }
  });
  const folks=[0,1].map(i=>{
   let a=t*tau/14-.8-i*.99;
   const depth=sin(a),s=.81+depth*.14;
   return {x:480+232*cos(a),y:624+112*depth,s,depth,i};
  });
  folks.sort((a,b)=>a.y-b.y);
  function walk({x,y,s,depth,i}){
   const b=t*PI*2+i*PI;
   const bend=Math.abs(depth);
   const profile=ease(bend,.06,.134);
   const height=y-425*s+3*cos(2*b);
   dot(x,y,130*s,'#45132342',null,0,17);
   fade(ease(bend,.06,.092),()=>{
    actor(t,x,height,s,depth<0?1:-1,i?'bride':'groom',{
     man:!i,tilak:i?0:1,step:sin(b),nod:.18+.045*cos(2*b),
     hand:[32+27*profile,122,-.49],wreath:true,
     spin:i ? .14*sin(b) : 0
    });
   });
   fade(1-profile,()=>at(x,height,0,s,()=>{
    people.turning(!i,x<480);
   }));
  }
  let front=false;
  const [a,b]=folks;
  for(let f of folks){
   if(f.depth>0&&!front){havan(t);front=true}
   walk(f);
  }
  if(!front)havan(t);
  const X=mix(a.x,b.x,.5);
  const Y=mix(a.y-280*a.s,b.y-280*b.s,.5)+53;
  const ribbon=new Path2D();
  ribbon.moveTo(a.x,a.y-280*a.s);
  ribbon.quadraticCurveTo(X,Y+53,b.x,b.y-280*b.s);
  path(ribbon,null,gold,19);path(ribbon,null,'#c42137',14);
  flower(X,Y,14,gold,red);
  for(const s of [-1,1])at(s===1?0:960,0,0,s,()=>{
   p.c.translate(-58,0);
   layer('mandap',30,-20,207,814,()=>{
    box(113,0,57,750,silk(113,0,170,0,'#602223','#f69f49','#fff1a1','#c67520','#671a28'));
    for(let j=0;j<17;j++)thread(141,45*j,14,red);
    path('M33 0Q205 280 101 681Q165 582 180 317L213 0Z',silk(70,0,187,0,'#8e1425','#ec3c35','#791333'),gold,3);
    for(let j=0;j<38;j++)flower(163+34*sin(j*.26),j*17,13,j%2?'#ff8c17':gold,red,14);
   });
  },1);
  shower(t,44,7,'#ffae14');
 }
 return {
  ghudchadhi:{duration:12,color:'dawn',frame:ghudchadhi,
    sun:[557,242],loop:true,blend:.016},
  aarta:{duration:12,color:'saffron',frame:aarta,sun:[384,276],
    loop:true},
  jaimala:{duration:13.6,color:'rani',frame:jaimala},
  phere:{duration:14,color:'saffron',frame:phere,sun:[480,247],
    loop:true}
 };
}
