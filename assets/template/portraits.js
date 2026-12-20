function paintPeople(p){
 const {sin,cos,PI,atan2,hypot,sqrt}=Math;
 const {tau,at,fade,layer,silk,halo,glow,dot,box,path,clip,line,bead,flower,star,random,mix,gold,cream,red,ink}=p;
 const cloth={
  bride:['#5b0d2b','#bf1739','#fe583b'], groom:['#a5502b','#f4be72','#fff4cc'],
  yellow:['#a33513','#f39700','#ffdf36'], lemon:['#a34a15','#ffc52a','#fff2a1'],
  plum:['#380d43','#93245f','#ff6f94'], rose:['#822040','#f46064','#ffb56c'],
  teal:['#062839','#016565','#17b694'], navy:['#0b102b','#182652','#446692'],
  leaf:['#10322f','#397763','#99c85a'], lilac:['#38174d','#7c428b','#e996bf']
 };
 function thread(x,y,r,accent){
   at(x,y,0,r/10,()=>{
    path('M0 10Q-21 -1 0 -19Q21 -1 0 10Z',null,gold,1);
    flower(0,-2,6,gold,accent,6);dot(0,-12,1.4,cream);dot(0,13,1.2,gold);
   });
 }
 function clothFill(name,w=56){const [lo,mid,hi]=cloth[name];return silk(-w,0,w,0,lo,mid,hi,mid,lo)}
 const skin='#d98352',light='#ffbd7d',lineColor='#8c402b';
 function face(man,outfit){
   dot(-12,-7,44,'#201323',null,0,49);
   if(!man){
    dot(-52,-3,25,ink);
    for(let i=0;i<11;i++)flower(-50+24*cos(1.3+i*.33),-3+24*sin(1.3+i*.33),7.2,cream,'#df8e3c');
   }
   path('M-16 -23Q3 -50 30 -28Q37 -18 36 -4L45 8Q46 11 37 11L39 16L36 18Q40 20 36 23Q36 38 24 36Q-1 35 -17 9Z',silk(-20,25,35,-18,'#8e3e2d',skin,light,'#ffd092'),lineColor,1.1);
   dot(16,12,15,halo(16,12,15,'#ed5a4870','#ff562600'));
   path('M35 10q4 2 7 -1M11 -7q12 -10 20 -3q-12 -3 -20 3',ink,'#63352b',1.25);
   path('M25 14Q33 17 36 15L39 17L36 18L38 19Q32 24 25 14','#9e1d32');
   path('M28 16q5 3 10 2',null,'#551c26',1);
   path('M-29 12Q-28 -7 -12 -3Q13 -16 17 -31Q24 -21 35 -17Q24 -52 1 -47Q-42 -53 -43 -12Z','#251722');
   for(let i=0;i<5;i++)path('M-37 -2Q-22 -35 10 -36Q-7 -26 -37 -2',null,'#73433469',1+i*.36);
   dot(-15,7,7,skin,lineColor,1,11,-.3);
   path('M-18 9Q-22 0 -16 1Q-11 0 -13 8',null,lineColor,1.3);
   if(man){
    path('M-25 -5L-9 -7Q-5 9 2 14Q12 23 25 20L30 17Q39 20 37 31Q35 48 19 46Q-4 40 -10 24L-13 13Q-9 -2 -20 -1Z','#231520');
    path('M39 14Q33 10 28 13Q18 19 14 12Q16 22 30 18Q35 15 39 16Z','#1d1118');
    path('M30 19L37 19Q34 22 30 19','#d56352');
    path('M-4 25Q10 40 20 38M-3 20Q11 36 25 35',null,'#492529',1.4);
    bead(-14,17,3.8,cream);
    const hat=outfit==='groom'?'bride':outfit==='lemon'?'yellow':outfit;
    path('M-49 -7Q-72 -50 -35 -64Q10 -87 32 -57Q44 -48 40 -28L8 -21L-40 -5Z',clothFill(hat),gold,1.3);
    for(let i=0;i<6;i++)at(0,i*-6,0,1,()=>path('M-50 -9Q-24 -25 39 -30',null,i%2?cloth[hat][0]:gold,1.6));
    path('M-50 -41Q-32 -16 10 -24Q-24 -16 -49 -8Q-61 -24 -50 -41',clothFill(hat),gold,2);
    path('M-39 -57Q-30 -30 11 -24M-46 -52Q-33 -25 -3 -21',null,gold,2);
    path('M18 -38Q49 -69 12 -111Q24 -82 7 -68Q-2 -57 18 -38Z',silk(14,-100,14,-37,cream,'#f8eab9','#cc8543'),gold);
    path('M18 -43Q29 -67 17 -88',null,'#edba6d',2);
    for(let j=0;j<2;j++)for(let i=0;i<21;i++)dot(-47+i*3.1,-28+8*sin(i*.21)+j*5,1.72,cream);
    bead(16,-40,10,'#05755e');bead(16,-26,4,red);
   }else{
    path('M-38 -14Q1 -14 15 -39Q23 -23 34 -20',null,gold,2);
    for(let i=0;i<15;i++)bead(-40+i*3.8,-13-.009*i*i*i,2.4,i%2?cream:red);
    bead(17,-26,8,'#13776b');bead(18,-16,3,cream);
    dot(33,-9,2.3,'#b20f29');
    path('M-14 15Q16 34 39 10',null,gold,1.1);
    dot(37,18,10,null,'#ffec92',1.7);bead(37,28,2.9,red);
   }
 }
 function earring(t){
  at(-15,15,.10*sin(t*3),1,()=>{
   bead(0,0,6,'#097365');bead(0,9,3,red);
   path('M-10 21Q0 0 10 21Z',gold,cream,1);
   for(let i=-2;i<=2;i++)bead(i*4,22-i*i*.6,2.5,cream);
   bead(0,28,4,'#007561');
  });
 }
 function skirt(name,bell){
   const d='M-39 163Q-93 214 -162 397Q-7 456 166 397Q103 277 42 163Z';
   clip(d,()=>{
    box(-190,150,380,300,clothFill(name,162));
    for(let i=-8;i<=8;i++){
     at(i*17,374,-.063*i,1,()=>{
      path('M-4 -220L-23 74L16 73Z',silk(-19,0,16,0,'#1f061c66','#fff38b33','#1d0d2626'));
      for(let j=0;j<3;j++)thread(0,-50-41*j,7-j,cloth[name][0]);
      thread(0,2,12,cloth[name][0]);
     });
    }
    for(let i=0;i<5;i++)at(0,-i*8,0,1,()=>path('M-180 394Q0 459 180 394',null,i===2?cloth[name][0]:gold,i===2?11:2));
    for(let i=-12;i<=12;i++)flower(i*13,410-i*i*.19,5,gold,red,6);
   });
   path(d,null,cream,1.8);
 }
 function coat(name){
  const d='M-40 58Q-60 133 -48 165L-77 309Q-10 337 84 299L52 145Q64 72 26 53Z';
  path(d,clothFill(name,85),gold,1.6);
  clip(d,()=>{
   for(let i=-3;i<5;i++)for(let j=0;j<10;j++)thread(i*21+10*(j%2),68+j*28,5,cloth[name][0]);
   for(let j=0;j<5;j++)at(0,-j*4,0,1,()=>path('M-77 309Q-10 337 84 299',null,j%2?gold:cloth[name][0],2));
   path('M38 66L44 138L61 312',null,cloth[name][0],3);
   for(let i=0;i<9;i++)bead(40+i,95+15*i,3,red);
  });
 }
 function bodice(name,man){
  if(man)coat(name);
  else{
   path('M-43 63Q-62 89 -41 120L-37 178L42 174L41 136Q82 109 40 73L23 56Z',clothFill(name),gold,2);
   for(let i=-1;i<3;i++)for(let j=0;j<4;j++)thread(i*17+2*j,90+22*j,5,cloth[name][0]);
   path('M-42 94Q33 136 49 164L44 188Q6 171 -49 131Z',clothFill(name),gold,3);
   for(let j=0;j<12;j++)bead(j*8-44,122+j*5.2,3.7,j%2?cream:'#116657');
  }
  path('M-17 10Q-11 43 -28 58Q-4 80 37 75L30 57Q14 53 21 24Z',silk(1,20,1,70,'#792e23',skin,light));
  for(let j=0;j<3;j++){
   for(let i=0;i<=22;i++){
    const f=i/22;bead(-29+72*f,53+14*f+(14+j*14)*sin(f*PI),j===1?3:2.6,j===1?'#008471':cream);
   }
  }
  thread(11,110,10,'#11645b');bead(11,121,5,red);
 }
 function veil(name){
  const d='M24 -40Q-31 -103 -69 -22Q-77 22 -83 63Q-111 172 -179 297Q-113 358 -57 340Q-17 166 -34 55Q-53 -21 24 -40Z';
  path(d,clothFill(name,180),gold,3);
  clip(d,()=>{
   for(let i=0;i<8;i++)for(let j=0;j<14;j++)flower(-45-i*19+j%2*9,-34+j*28,4.2,gold,red,5);
   path('M-189 263Q-140 334 -58 322M-189 275Q-140 348 -58 336',null,gold,3);
   path('M20 -51Q-60 -36 -46 53Q-27 172 -71 344',null,gold,4);
  });
 }
 function palm(man){
   path('M-7 -9Q8 -13 18 -9L34 -10Q43 -6 33 -4L38 -4Q45 0 37 2L36 2Q40 6 31 7Q28 11 16 11L-6 10Z',light,lineColor,1.1);
   path('M7 -6Q16 -18 26 -18Q30 -14 19 -8M20 -3L35 -4M20 2L36 2M19 6L31 7',light,lineColor,1.1);
   if(!man)dot(33,-7,3,red,null,0,1.4);
 }
 function arm(man,name,x,y,angle,bend=1,far=false){
   const sx=far?32:-21,sy=81;
   const d=hypot(x-sx,y-sy)||1;
   // Soften the elbow as the arm approaches full extension.
   const reach=78*78-d*d*.25;
   const flex=sqrt((hypot(reach,290)+reach)*.5);
   const h=Math.min(flex,d*.57)*bend;
   const ex=(x+sx)/2-(y-sy)*h/d,ey=(y+sy)/2+(x-sx)*h/d;
   const w=man?18:15;
   function segment(X,Y,A,B,r,R,f){
    at(X,Y,atan2(B-Y,A-X),1,()=>{
     let l=hypot(A-X,B-Y);
     line([0,-r,l,-R,l,R,0,r],f,1,f);
     dot(0,0,r,f);dot(l,0,R,f);
    });
   }
   segment(sx,sy,ex,ey,w+4,w-2,man?cloth[name][1]:skin);
   segment(ex,ey,x,y,w-2,10,man?cloth[name][2]:light);
   at(sx,sy,atan2(ey-sy,ex-sx),1,()=>{
    const len=hypot(ey-sy,ex-sx)*(man?.94:.65);
    const f= silk(0,-22,0,22,...cloth[name],cloth[name][1]);
    dot(0,0,w+5,f);line([0,-w-5,len,-w,len,w,0,w+5],f,1,f);
    for(let i=0;i<3;i++)line([len-i*4,-w,len-i*4,w],i===1?cloth[name][0]:gold,3.4);
    flower(5,0,10,gold,cloth[name][1]);
   });
   at(x,y,angle,1,()=>palm(man));
   at(x,y,atan2(y-ey,x-ex),1,()=>{
    for(let i=0;i<(man?3:8);i++)line([-4*i,-13-i*.25,-4*i,13+i*.25],i%2?(man?cloth[name][0]:red):gold,4);
    bead(-3,0,4,'#007467');
   });
 }
 // Match prop and face coordinates even while leaning or breathing.
 function pose(t,x,y,size,dir,{tilt=0,nod=0}){
  const breath=1.6*sin(2*t+dir);
  const c=cos(tilt),s=sin(tilt);
  function point(u,v){
   v+=breath-175;
   return [x+size*dir*(c*u-s*v),y+size*(175+s*u+c*v)];
  }
  function face(u,v){
   return point(cos(nod)*u-sin(nod)*(v-39),
                sin(nod)*u+cos(nod)*(v-39)+39);
  }
  // Grip objects across the fingers, touch faces at the fingertip.
  function reach(X,Y,angle,contact=29){
   const u=dir*(X-x)/size,v=(Y-y)/size-175;
   const a=angle-tilt;
   return [c*u+s*v-contact*cos(a),
           c*v-s*u+175-breath-contact*sin(a),a];
  }
  return {breath,point,face,reach};
 }
 // Profile in local coordinates. Origin at the cheek, waist at 175, feet at 425.
 function actor(t,x,y,size,dir,name,opts={}){
  const {man=false,nod=0,tilt=0,hand=[58,148,-.2],far,paint=0,spin=0,step=0,half=false,tilak=0,wreath=false}=opts;
  const body=pose(t,x,y,size,dir,opts);
  at(x,y,0,size*dir,()=>{
   if(!half){
    if(man){
     for(let s of [-1,1])at(s*28,262,step*s*.26,1,()=>{
      path('M-23 0L-14 154L18 154L21 0',silk(-22,0,20,0,'#ae6642',cream,'#ce8648'));
      path('M-16 146L16 146Q35 160 53 151Q52 167 -18 161Z',ink,gold,2);
     });
    }else at(0,172,spin*.067,1+Math.abs(spin)*.31,()=>{
      p.c.translate(0,-172);layer('skirt'+name,-177,155,359,294,()=>skirt(name));
    },1);
   }
   at(0,175,tilt,1,()=>{
    p.c.translate(0,-175+body.breath);
    const back=opts.farTouch ? body.reach(...opts.farTouch) : far;
    if(back)arm(man,name,...back,1,true);
    if(man)at(-25,-23,.1*sin(t*1.9),1,()=>path('M0 0Q-62 105 -70 262L-35 270L14 0Z',clothFill(name==='groom'?'bride':name),gold,2));
    const shirt=()=>layer('shirt'+name+man,-87,0,180,345,
      ()=>bodice(name,man),1.25);
    if(half)clip('M-90 0H95V180Q0 201 -90 180Z',shirt);
    else shirt();
    at(0,39,nod,1,()=>{
     p.c.translate(0,-39);
     layer('face'+name+man,-90,-120,160,187,()=>face(man,name),1.75);
     let blink=Math.pow(Math.max(0,cos(1.66*t+dir*1.7)),120);
     const closed=Math.max(blink,opts.closed||0);
     if(closed<.99)at(21,1,0,1,()=>{
      path('M-10 -2Q-2 -4 9 0Q3 6 -10 -2','#fff6da');
      dot(4,0,3.1,'#271421');dot(5,-1,.8,'white');
     },1-closed);
     const lid=new Path2D();
     lid.moveTo(8,-3+closed);
     lid.quadraticCurveTo(22,-6+13*closed,30,1);
     lid.quadraticCurveTo(20,1+4*closed,8,-3+closed);
     path(lid,ink,ink,1.3);
     fade(paint,()=>path('M2 9Q14 4 25 10L20 12L27 15L8 16L11 14L0 13Z','#ffd010'));
     fade(tilak,()=>path('M30 -17L33 -16L32 -6L29 -9Z','#d72124'));
     if(!man)earring(t);
    });
    if(!man)at(0,-33,nod*.29+.029*sin(1.68*t+dir)+spin*.18,1,()=>{
     p.c.translate(0,33);layer('veil'+name,-189,-91,226,447,()=>veil(name),1.25);
    });
    if(opts.beforeArm)opts.beforeArm();
    if(wreath)garland(-13,60,57,66,121);
    const near=opts.touch ? body.reach(...opts.touch) : hand;
    arm(man,name,...near);
   });
  },size);
  return body;
 }
 function garland(x,y,X,Y,depth){
   for(let i=0;i<=38;i++){
    let k=i/38,xx=mix(x,X,k)+17*sin(k*PI),yy=mix(y,Y,k)+depth*sin(k*PI);
    const col=(i+2)%8<4?'#c01837':cream;
    dot(xx,yy,10.3,col,'#a24e2733');flower(xx,yy,8.7,col,col===cream?'#fabe65':'#f65050',7);
   }
 }
 // A centred view bridges the two profiles at each bend of the walk.
 function turning(man,back){
  const name=man?'groom':'bride';
  layer('turn'+name+back,-180,-120,360,560,()=>{
   if(man)for(const d of [-1,1]){
    box(29*d-15,280,30,138,cream);
    dot(29*d,417,20,ink,gold,2,7);
   }
   else skirt(name);
   if(!man){
    path('M-54 -23Q0 -127 54 -23L109 285Q0 365 -109 285Z',
         clothFill(name,120),gold,3);
   }
   bodice(name,man);
   for(const d of [-1,1])at(0,0,0,d,()=>{
    arm(man,name,21,140,-.9,1,false);
   },1);
   if(back){
    const train=man?
     'M-48 -20L46 -20L55 220Q0 257 -60 225Z':
     'M-55 -22Q0 -120 55 -22L114 291Q0 366 -114 291Z';
    path(train,clothFill('bride',109),gold,3);
    for(let i=-1;i<=1;i++)for(let j=0;j<7;j++){
     thread(i*28,14+31*j,8,red);
    }
    if(!man)return;
   }else{
    garland(-43,60,37,60,111);
   }
   dot(0,-8,44,ink,null,0,52);
   if(!back){
    dot(0,1,35,silk(-37,0,37,0,skin,light,skin),
        lineColor,1,42);
    for(const d of [-1,1])at(0,0,0,d,()=>{
     path('M6 -7Q15 -15 26 -6M7 1Q15 7 24 1',null,ink,2.4);
     path('M0 -46Q1 -24 39 -12L36 -39Z',ink);
     bead(36,13,5,cream);
    },1);
    if(man){
     path('M-35 3Q0 57 35 3Q29 51 0 46Q-30 47 -35 3',ink);
     path('M-23 20Q0 9 23 20Q0 17 -23 20',ink,ink,2);
    }
    path('M-9 22Q0 26 9 22',null,red,2);
    dot(0,-12,2.5,red);
   }
   if(man){
    dot(0,-42,54,clothFill('bride'),gold,2,29);
    for(let i=0;i<5;i++)at(0,-20-i*8,0,1,()=>{
     path('M-45 0Q0 -13 45 0',null,gold,1.6);
    });
    path('M0 -43Q-28 -73 8 -108Q27 -66 0 -43',cream,gold,2);
    bead(0,-39,10,'#05755e');
   }else{
    path('M-43 25Q-64 -71 0 -54Q64 -71 43 25',
         null,gold,5);
    thread(0,-32,10,red);
   }
  });
 }
 return {actor,pose,turning,arm,garland,palm,thread,cloth,clothFill};
}
