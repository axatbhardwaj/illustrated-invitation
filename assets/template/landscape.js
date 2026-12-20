function paintLandscape(p){
 const {sin,cos,PI}=Math;
 const {tau,at,fade,layer,silk,halo,glow,dot,box,path,line,bead,flower,star,random,mix,gold,cream}=p;
 const palettes={
  saffron:['#dc6c24','#ffd268','#fff4ba','#c77036','#b65630','#7b3829','#592425','#ffac19','#c63410'],
  grove:['#053a46','#0d8273','#ffe8a5','#317f72','#135e5b','#15484a','#08303a','#ff9e1d','#b72d35'],
  rani:['#9e2b51','#fb8976','#ffe8a7','#bc5963','#a94752','#83293d','#621f37','#ff9e37','#fb4862'],
  peacock:['#101735','#314884','#ee839a','#554679','#332961','#251b45','#170f31','#f67091','#a32162'],
  dawn:['#429baa','#ffdc99','#fff2c2','#97ab80','#407878','#235251','#163d41','#ffb03d','#c6233c']
 };
 function sky(scene,pal){
  const rnd=random(888),[top,mid,base,far,near,deep,shade]=pal;
  const [sx,sy]=scene.sun||[480,283];
  box(-80,-40,1120,900,silk(0,0,0,455,top,mid,base));
  glow(sx,sy,331,base,.86);
  for(let i=0;i<96;i++){
   let a=tau*i/96;
   at(sx,sy,a,1,()=>path('M0 0L-13 -540L12 -540Z',silk(0,0,0,-550,'#fffce62e','#fff2ab00')));
  }
  for(const r of [109,117,166,171,234])dot(sx,sy,r,null,'#fff0ac88',1.25);
  for(let i=0;i<90;i++)dot(sx+140*cos(i*tau/90),sy+140*sin(i*tau/90),i%3?1.7:3,'#fff4c9ac');
  dot(sx,sy,97,silk(0,sy-97,0,sy+97,'#fffde3','#ffe9ac'));
  for(let j=0;j<3;j++){
   let points=[-90,649];
   for(let x=-90;x<=1050;x+=3){
    let h=345+j*63+36*sin(.009*x+j*1.6)+17*sin(x/43+j*7)+4*sin(x/9)+rnd()*5;
    points.push(x,h);
   }
   line([...points,1050,650],null,0,silk(0,315+j*62,0,485+j*61,[far,near,deep][j],base));
  }
  box(-80,499,1120,325,silk(0,499,0,734,base,near,deep,shade));
  for(let i=0;i<600;i++){
   let x=rnd()*1100-70,y=500+rnd()*280;
   dot(x,y,2+rnd()*46,Math.abs(sx-x)<75+rnd()*49?'#fffac392':'#ffefcc45',null,0,rnd()*1.7);
  }
  // Sal forest on the far bank, built from branching crowns.
  for(let i=0;i<75;i++){
   const x=rnd()*1070-55, y=509+8*sin(x/88),h=(.14+rnd()*.23)*Math.abs(x-480)+23;
   let color=rnd()>.5?near:deep;
   line([x,y,x+2,y-h*.85],color,h*.045);
   for(let n=0;n<12;n++) {
    let a=rnd()*tau,r=rnd()*.22*h;
    dot(x+cos(a)*r,y-h*.7+sin(a)*r,h*(.04+rnd()*.12),color);
   }
  }
  dot(480,528,580,deep,null,0,26);
  for(let i=0;i<2200;i++)dot(rnd()*1050,325+rnd()*436,rnd()*1.7,'#fff5b426');
  box(-100,662,1160,165,silk(0,659,0,820,shade,deep,shade));
  for(let i=0;i<8;i++)box(0,670+i*i*2.7,960,i%3?1:3,'#ffb96764');
  for(let x=0;x<960;x+=58)flower(x,752,21,'#ffd17855',shade);
 }
 function landscape(scene,t){
  const a=palettes[scene.color];
  layer('sky',-60,-20,1080,860,()=>sky(scene,a));
  const rnd=random(56),phase=t*tau/scene.duration;
  const wind=phase*Math.round(scene.duration/tau);
  for(let j=0;j<34;j++){
   let x=rnd()*965,y=538+rnd()*119;
   const width=8+rnd()*25;
   fade(.5+.45*cos(wind*2+j),()=>{
    dot(x+sin(wind+j)*8,y,width,cream,null,0,1.3);
   });
  }
  if(scene.color!=='peacock'){
   for(let i=0;i<7;i++){
    const x=(t/scene.duration*1280+i*29+664)%1280-145;
    const y=214+28*sin(i*3)+8*cos(wind+i);
    const f=sin(wind*5+i)*8;
    at(x,y,-.09,.75+i*.045,()=>{
     p.c.beginPath();p.c.moveTo(-14,f);p.c.quadraticCurveTo(-3,-6,0,2);p.c.quadraticCurveTo(8,-6,14,f);
     p.c.strokeStyle=a[6];p.c.lineWidth=2;p.c.stroke();
    });
   }
  }
  for(let i=0;i<58;i++){
   let x=rnd()*960,y=rnd()*570;
   const k=Math.pow(.5+.5*cos(wind*2+i*5),4);
   const radius=2+rnd()*3;
   fade(k,()=>{dot(x,y,radius,cream);if(i%4===0)star(x,y,10,phase)});
  }
 }
 function leaf(x,y,angle,length,color,highlight){
   at(x,y,angle,length/100,()=>{
     path('M0 0Q-43 -38 0 -100Q35 -45 0 0',color);
     path('M0 0Q-8 -48 0 -100Q30 -50 0 0',highlight);
     path('M0 0Q-7 -54 0 -94M-2 -18l-12 -20M-2 -29l14 -17M-3 -45l-10 -15M-3 -55l13 -13',null,'#ffe89a66',1.45);
   });
 }
 function spray(a,seed){
  const rnd=random(seed);
  for(let i=0;i<80;i++){
   let x=rnd()*344-37,y=695+x*.49+rnd()*59;
   leaf(x,y,rnd()*2.9-1.6,49+rnd()*133,a[6],i%3?a[5]:'#456843');
  }
  for(let i=0;i<54;i++){
   let x=rnd()*266,y=702+x*.30+rnd()*73;
   if(i%3===0)leaf(x,y,rnd()*1.4,87,'#364c35','#718346');
   const r=rnd()*28+9;
   flower(x,y,r,i%2?a[8]:a[7],gold,14);
   flower(x,y,.76*r,i%2?'#f8705a':'#ffe37d',a[8],10);
   flower(x,y,.41*r,i%2?a[8]:a[7],cream);
  }
 }
 function fringe(a){
  const rnd=random(369);
  for(let x=-28;x<997;x+=7){
   const y=8+50*Math.abs(sin(x*PI/480));
   leaf(x,y+15,rnd()*2.3+2,37+rnd()*31,a[6],'#48673e');
   flower(x,y,21,x%3?a[7]:cream,a[8]);
   flower(x,y-20,28,x%2?a[8]:a[7],a[7],12);
   dot(x,y+26,3,cream);
  }
  for(let i=0;i<220;i++){
   const x=rnd()*960;
   flower(x,12+rnd()*25,9+rnd()*19,i%2?a[8]:a[7],cream,11);
  }
 }
 function chain(n,a,h){
  line([0,0,0,226*h],gold,1.5);
  for(let i=0;i<32*h;i++){
   const y=i*7;
   if((i+n)%8<3)flower(0,y,8.5,i%2?a[7]:cream,a[8]);
   else dot(0,y,2.4,gold);
  }
  at(0,226*h,0,.94,()=>{
   path('M-16 0Q-11 -7 -10 -17Q0 -36 10 -17Q11 -7 16 0Z',silk(-16,0,16,0,'#984520',gold,cream,'#d78626','#642221'),gold);
   dot(0,0,17,'#963e17',gold,2,4);bead(0,4,4,gold);
  });
 }
 function lights(t,pal,long){
  for(let n=0;n<3;n++){
   const sag=long?70+67*n:30+n*22;
   for(let j=0;j<=32;j++){
    const u=j/32,y=4+sag*sin(u*PI),x=u*960;
    line([x,y,x+30,4+sag*sin((u+1/32)*PI)],'#f5cd7aab',1.5);
    dot(x,y,3.8,cream);
    glow(x,y,18,'#ffb73a',.48+.38*cos(t*3+n+j*.9));
   }
  }
 }
 function boughs(scene,seconds){
  const t=seconds*tau*Math.round(scene.duration/tau)/scene.duration;
  const a=palettes[scene.color], style=scene.frame.name;
  const stage=style==='sangeet'||style==='sagai',open=style==='ghudchadhi';
  if(stage)lights(t,a,style==='sangeet');
  if(style==='mehendi'||style==='godh')lights(t,a,false);
  for(let s of [1,-1]){
   at(s===1?0:960,0,0,s,()=>{
    if(!stage&&!open)for(let i=0;i<6;i++){
      const x=18+42*i;
      at(x,3+51*sin(x*PI/480),sin(t+i+s)*.045,1,()=>{
       const h=[1.93,1.38,.83,.57,.44,.28][i];
       layer('bell'+i,-21,-18,42,500,()=>chain(i%2,a,h));
       glow(0,225*h,30,'#ffb94b',.42+.28*sin(3*t+i));
      });
    }
    if(open||stage){
     at(0,0,.026*sin(t+s),1,()=>layer('tree'+s,-50,-65,490,456,()=>{
      const rnd=random(s*73);
      path('M-25 371Q24 187 306 -11L190 -35L-25 111Z',a[6]);
      for(let j=0;j<152;j++){
       const x=rnd()*408;
       const y=248*(1-x/335)**2-52+rnd()*72;
       leaf(x,y,1+rnd()*3.5,46+rnd()*62,a[6],j%4?a[5]:'#4d6948');
       if(j%4===0)flower(x,y+21,10,a[7],cream);
      }
     }));
    }
    const offset=stage||open?85:0;
    at(-4,800+offset,.017*sin(t+s),1,()=>{p.c.translate(0,-800);layer('spray'+s,-50,442,575,421,()=>spray(a,416+s))});
    for(let i=0;i<4;i++){
     leaf(55+i*62,830+offset,.57*sin(t+i)+.42,
          144-i*15,a[6],'#677136');
    }
   },1);
  }
  if(!stage&&!open)layer('fringe',-55,-12,1070,220,()=>fringe(a));
 }
 function shower(t,amount=48,age=6,color='#fe4760',burst=false){
  const rnd=random(31);
  for(let i=0;i<amount;i++){
   const shift=rnd(),x=rnd()*1080-70,s=rnd()*.87+.3;
   const f=burst?(t-shift*1.25)/age:((t/age+shift)%1);
   if(f<0||f>1)continue;
   const y=burst?875*f*f-45:880*f-35;
   const w=sin(i+f*8),X=x+42*w;
   // Thin the shower across the faces, then open out by the floor.
   const middle=p.arc(X,178,327,635,782)*p.arc(y,198,283,379,507);
   const alpha=(1-.63*middle)*p.arc(f,0,.05,.92,1);
   fade(alpha,()=>at(X,y,f*8+i,s,()=>{
    dot(0,0,12,i%3?color:cream,null,0,2+6*w*w);
    dot(3,2,6,'#ffedab7a',null,0,2);
   }));
  }
 }
 function finish(scene,t){
  const a=palettes[scene.color],rnd=random(70);
  for(let i=0;i<19;i++){
   const phase=t*tau/scene.duration+i;
   const x=rnd()*960,y=rnd()*860-20+(16+i)*cos(phase);
   const radius=rnd()*26+6;
   fade(.24+.19*sin(i+2*phase),()=>glow(x,y,radius,'#ffcc6c'));
  }
  layer('paper',0,0,960,800,()=>{
   box(0,0,960,800,halo(480,373,633,'#ffffff00','#ffedb000',a[6]+'8e'));
   for(let i=0;i<8400;i++){
    box(rnd()*960,rnd()*800,1.4,1.4,i%2?'#fff5b426':'#39162619');
   }
  });
 }
 return {landscape,boughs,finish,leaf,shower};
}
