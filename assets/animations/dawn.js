// A river at first light. Keep a fixed height in the painting so the animals
// retain their proportions as the valley opens up on a wide screen.
function paintDawn(make,aspect){
 const p=createStudio(make);
 const {at,dot,line,path,box,silk,halo,fade,glow,layer,random,star,tau,arc}=p;
 const {sin,cos,min,abs}=Math;
 const w=400*aspect, narrow=w<960, sun=w*(narrow ? .59 : .54), water=221;
 const ivory='#fff5cf', jade='#123f3b', tea='#733626';
 const light=x=>abs(x-sun)/w;
 const bend=k=>sun+sin(k*5.2)*min(93,w*.096)*k;

 function forest(rand,j){
   const palette=[
    ['#b2ae88','#d8bc8a','#f7d8a1'],['#749582','#94a984','#eed19c'],
    ['#336760','#708c63','#9ea77c'],[jade,'#46694c','#668160']
   ][j];
   const start=[0,0,.22,.34][j];
   const base=water-18+8*j;
   for(let x=-15;x<w+16;x+=3+j*2+rand()*5){
     const d=light(x);
     if(d<start)continue;
     const h=(1+rand()*.32)*(25+9*cos(x/39+j)+6*sin(x/15)+
       (d-start)*(138+j*28))*(j>1?min(1,(d-start)*12):1);
     const y=base+sin(x/48)*3;
     const color=palette[rand()>.72?1:0];
     line([x,y,x-1,y-h*.78],color,1+h*.025);
     for(let i=0;i<8;i++){
       const a=i*2.4,r=h*(.07+rand()*.11),X=x+cos(a)*r,Y=y-h*.76+sin(a)*r;
       if(j>1)line([x,y-h*.38,X,Y],color,1+h*.012);
       dot(X,Y,r*.82,color);
       if(j>0&&i%2)dot(X,Y-r*.55,r*.57,palette[1]+'85',null,0,r*.31);
     }
     if(j!==3)dot(x,y,13,palette[0],null,0,h*.54);
     if(j>1)for(let k=0;k<8;k++){
       const l=rand()*h;
       dot(x+cos(k)*h*.18,y-l*.32,1+l*.08,k%3?color:palette[1],null,0,l*.065);
     }
   }
   box(0,base-64,w,70,silk(0,base-64,0,base+6,'#ffe5b000',palette[2]+(j<2?'cc':'38')));
 }
 function valley(){
   const rand=random(132);
   box(0,0,w,water+2,silk(0,0,0,water,'#ffe6b200','#ffd3a880','#f6ac75','#fff3b7'));
   glow(sun,157,150,'#ffec92');
   for(let i=0;i<48;i++){
     const a=i*tau/48;
     line([sun+45*cos(a),157+45*sin(a),sun+116*cos(a),157+116*sin(a)],'#fffdd745',.9);
   }
   dot(sun,157,40,silk(0,117,0,197,'#ffffe9','#ffefa1'));
   for(const r of [45,48,70])dot(sun,157,r,null,'#fffadaaa',1);
   for(let i=0;i<2;i++){
     const ridge=[-2,water];
     for(let x=-2;x<w+7;x+=4){
       ridge.push(x,166+19*i-light(x)*120+11*sin(x/65+i)+6*sin(x/21)+rand()*3);
     }
     line([...ridge,w,water],'#fff4be91',1,silk(0,117,0,214,i?'#969e87':'#cc9c81','#ffdaa5'));
   }
   for(let i=0;i<4;i++)forest(rand,i);
   for(let x=0;x<w;x+=5){
     const d=light(x);
     if(d>.16)dot(x,220,12,'#376354',null,0,(d-.16)*(16+rand()*27));
   }
   glow(sun,202,112,'#ffe69a',.84);
   box(0,water,w+5,185,silk(0,water,0,400,'#ffe1a3','#96b39a','#497d76','#19535a','#0d4047'));
   // Dry brush reflections of the wooded banks, receding towards the bend.
   for(let i=0;i<w*1.35;i++){
     const x=rand()*w,d=light(x);
     const y=water+rand()*d*d*570;
     dot(x,y,rand()*25+1,d>.28?'#174b444d':'#fff6b965',null,0,rand()*2);
   }
   for(let i=0;i<145;i++){
     const k=rand(),x=bend(k)+(rand()-.5)*(45+k*120);
     dot(x,water+k*180,rand()*39+7,'#ffbe5548',null,0,1+rand()*3);
   }
   for(let i=0;i<w*.63;i++){
     const x=rand()*w,y=water+rand()*180;
     dot(x,y,rand()*45,'#ffedb453',null,0,.25+rand()*.7);
   }
   for(let i=0;i<w*4;i++)dot(rand()*w,100+rand()*300,rand()*1.1,'#ffedbe39');
 }

 function chital(stag,t){
   // Feet at the origin. Far legs and ears sit in the shadow of the body.
   const coat=silk(-8,-100,9,-45,'#f3ac52','#c56729','#873826','#f6c982');
   path('M-29 -69Q-28 -50 -35 -33L-23 -4L-18 0H-27L-42 -32L-39 -74M17 -73L20 -32L12 -4L18 0H8L14 -32L9 -61','#672d23');
   path('M-44 -89Q-54 -92 -59 -70Q-47 -74 -44 -84',ivory,tea,1.7);
   path('M-48 -90C-34 -107 1 -89 21 -96Q32 -102 39 -126L54 -120C45 -102 47 -78 32 -65L30 -34L34 -5L40 0H29L24 -31L22 -60C8 -54 -14 -67 -22 -64L-37 -36L-45 -4L-40 0H-51L-44 -36L-41 -52Q-60 -78 -48 -90Z',coat,tea,2);
   path('M-47 -89Q-56 -69 -42 -60L-39 -77ZM-24 -70Q-2 -59 21 -68L23 -60Q6 -54 -24 -65ZM33 -68Q38 -87 49 -114L53 -118Q47 -82 33 -68',ivory);
   path('M-47 -91C-30 -104 4 -90 23 -96Q34 -106 40 -124',null,'#ffd989',2);
   path('M-41 -53Q-24 -64 -29 -80M24 -58Q18 -76 24 -85',null,'#7033239c',2);
   for(let i=0;i<29;i++){
     const x=-42+i%10*7.7+(i>9?2:0);
     dot(x,-90+7*Math.floor(i/10)+sin(i*2)*2,1.6+i%3*.38,ivory,null,0,1.7);
   }
   at(45,-120,.035*sin(t*1.4),1,()=>{
     if(stag){
       const rack='M-5 0C-8 -21 -33 -28 -30 -56M-20 -21Q-27 -36 -11 -53M-11 -10Q-9 -24 -2 -29M4 -7Q19 -28 6 -51M12 -26Q23 -32 23 -48M9 -14L23 -24';
       path(rack,null,'#542c22',3.8);
       path(rack,null,'#ffce78',1.25);
     }
     path('M-5 -3Q-24 -4 -24 -20Q-11 -22 -3 -12M5 -6Q16 -26 26 -18Q24 -7 5 -4',coat,tea,1.8);
     path('M-6 -6L-21 -17Q-16 -7 -6 -6M12 -10L23 -17Q18 -9 12 -10',ivory);
     path('M-10 -4Q-4 -21 12 -13L28 1Q29 11 22 12L4 10Q-8 9 -10 -4',coat,tea,1.7);
     path('M2 5Q17 8 25 3L24 11L7 10Z',ivory);
     dot(26,3,4,'#291c1c',null,0,3);
     dot(8,-5,4.4,ivory,null,0,3);
     dot(9,-5,2.9,'#261617');dot(10,-6,1,'white');
   });
 }

 function frond(){
   path('M0 0Q-6 -65 33 -115',null,'#daa657',1.8);
   for(let i=0;i<9;i++){
     const x=30*(i/9)**2;
     at(x,-15-i*11,(i%2?.98:-.65)+i*.03,1-i*.035,()=>{
       path('M0 0Q-18 -26 0 -49Q21 -20 0 0',i%3?'#326652':'#81934f','#d5aa57',1);
       path('M0 0V-45M0 -12L-7 -26M0 -19L7 -32M0 -22L-6 -33',null,'#ebc96f',.75);
     });
   }
 }
 function bank(end){
   const rnd=random(17);
   dot(end*.25,397,end*.84,'#123b37',null,0,45);
   dot(end*.35,365,end*.65,silk(0,320,0,395,'#e2af55','#8d813c','#234e3c'),null,0,37);
   for(let i=0;i<30;i++){
     const x=end*(.4+rnd()*.69),y=383+(x/end)**4*10+rnd()*17;
     dot(x,y,7+rnd()*17,'#193d37','#a39a5a',.9,rnd()*9+2);
   }
   for(let i=0;i<270;i++){
     const x=rnd()*end,y=330+(x/end)**4*34+rnd()*37;
     if(x>end*.9&&rnd()>.5)continue;
     line([x,y,x+rnd()*11-5,y-rnd()*18],i%3?'#c79347':'#ece58a',1.3);
   }
 }
 function sal(){
   const rand=random(18);
   path('M7 242C-27 188 -7 148 -40 115L-99 86L-36 107Q-56 87 -52 47Q-43 105 -9 114L-22 60L-4 108L4 71','#254a3f','#845f32',2);
   path('M2 223Q-17 127 -32 124L-46 114Q-14 120 -9 139M-14 118L-33 104',null,'#daa65d',1.8);
   for(let i=0;i<8;i++){
     const x=-i*15,y=49+6*i+15*cos(i);
     line([-14,121,x,y],'#504621',2.2);
     for(let j=0;j<20;j++){
       const a=j*2.39,r=rand()*29;
       dot(x+r*cos(a),y+r*.6*sin(a),7+rand()*12,j%4?jade:'#285749',null,0,rand()*8+3,a);
     }
     for(let j=0;j<17;j++){
       const a=j*2.39;
       dot(x+33*cos(a),y+17*sin(a),4+rand()*5,j%3?'#54753d':'#95a64c',null,0,2.4,a+.48);
     }
   }
 }
 function diya(t){
   for(let i=0;i<10;i++){
     const k=(i+t*3)%10;
     dot(4*sin(i*8+t),5+k*3,14-k,'#ffb84996',null,0,1.3);
     dot(2*sin(i+t),4+k*3,6-k*.5,ivory,null,0,.7);
   }
   dot(0,2,36,null,'#ffdb93aa',1,5);
   path('M-21 -6Q0 20 21 -6Z','#932b23','#f9b743',1.6);
   for(let i=-3;i<=3;i++){
     at(i*4,-1,i*.4,1,()=>path('M0 0Q-10 -4 0 -16Q10 -4 0 0',i%2?'#e2453d':'#ffa529','#fff0a3'));
   }
   glow(0,-18,41+4*sin(5*t),'#ffbd25');
   at(0,-10,.13*sin(t*5),1,()=>{
     path('M0 0Q-12 -6 2 -24Q10 -3 0 0','#fffde2','#ffb229',2);
   },1+.15*cos(t*6));
 }
 function flock(t){
   // Keep the flock in open sky between the lovebirds and the peacock.
   for(let i=0;i<(narrow?6:10);i++){
     const k=(t/(narrow?12:19)+.31+i*(narrow?.061:.022))%1;
     const x=w*(narrow?.315+k*.265:.18+k*.61);
     const y=145-90*k+21*sin(i*2)+7*cos(t+i);
     const wing=sin(5*t+i*3);
     fade(arc(k,0,.16,.8,1),()=>{
       at(x,y,-.13,(.45+.53*k)*(i%3 ? .84 : 1.26),()=>{
         dot(0,0,6,'#37362e',null,0,1.8);
         line([2,0,11,-1],tea,1);
         for(const s of [-1,1])at(0,0,s*.14,s,()=>{
           path('M0 1Q4 -8 16 -11Q9 -11 2 2Z','#38372e');
         },wing);
       });
     });
   }
 }
 return (canvas,t)=>{
   p.begin(canvas);
   const detail=960/w;
   p.c.scale(detail,detail);
   p.c.clearRect(0,0,w,400);
   layer('valley',0,0,w+5,405,valley,detail);
   at(w,0,.012*sin(t),narrow ? .71 : 1.24,()=>{
     layer('tree',-175,0,188,245,sal,detail*1.35);
   });
   for(let i=0;i<4;i++){
     at(w*(.18+i*.22)+21*sin(t*.4+i),189+10*cos(i),0,1,()=>{
       glow(0,0,137,'#fff6d5',.34);
     },.093);
   }
   flock(t);
   for(let i=0;i<58;i++){
     const k=i/58,x=bend(k)+sin(3*i+t)*23;
     fade(.55+.4*sin(i+t*2),()=>dot(x,water+k*180,6+19*cos(t+i)**2,ivory,null,0,1+k));
     if(i%8===1)star(x,water+k*180,4+4*cos(i+t*2));
   }
   const lamps=narrow?[[.48,305,.69],[.73,346,1.16],[.79,267,.5]] :
     [[.37,313,.84],[.46,264,.54],[.6,344,1.25],[.72,283,.65],[.82,328,.95]];
   lamps.forEach(([x,y,s],i)=>{
     const phase=t*.42+i*2;
     at(x*w+sin(phase)*17,y+4*cos(phase)+sin(t*2+i),.04*cos(t*2+i),s,()=>diya(t+i));
   });
   const stag=w*(narrow ? .276 : .218),scale=min(1.17,w/670);
   // The ellipse reaches 109% of the grass line, plus the outer stones.
   const end=stag+scale*93;
   layer('bank',0,290,Math.ceil(end*1.09+26),110,()=>bank(end),detail);
   at(stag-116*scale,339,0,scale*.72,()=>chital(false,t+1));
   at(stag,350,0,scale,()=>chital(true,t));
   for(const side of [-1,1]){
     for(let i=0;i<7;i++){
       const s=(side===1 ? min(.86,w/1420) : narrow ? .74 : 1.02)*(1+i%3*.22);
       at(side===1?3:w-10,414,-.55+i*.25+.052*sin(t*1.4+i+side),s*side,()=>{
         layer('sal',-46,-149,126,150,frond,detail*1.35);
       },s);
     }
   }
 };
}
