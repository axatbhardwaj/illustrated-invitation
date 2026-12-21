// The same paint routines run on an HTML canvas or the offline frame renderer.
function makeTheatre(make) {
 const pen=createStudio(make);
 const scenery=paintLandscape(pen);
 const people=paintPeople(pen);
 const rituals=paintRituals(pen,people,scenery);
 const procession=paintProcession(pen,people,scenery);
 const scores={...rituals,...procession,...paintLanterns(pen,people,scenery)};
 let scene,opening;
 return {scores,
  load(id){pen.reset();scene=scores[id];opening=null},
  draw(canvas,seconds){
   const {duration,frame,loop=false}=scene;
   const t=seconds%duration;
   pen.begin(canvas);
   const drift=1-Math.cos(2*Math.PI*t/duration);
   pen.at(480,380,0,1+.025*drift,()=>{
    pen.c.translate(-480,-380);
    scenery.landscape(scene,t);
    frame(t);
    scenery.boughs(scene,t);
   });
   scenery.finish(scene,t);
   // Moving cycles only need to blend the last few frames of
   // incidental detail. Held poses get a longer dissolve.
   // A continuous walk needs less than one frame to join the two ends.
   // A longer dissolve would show a second set of moving legs.
   const blend=scene.blend ?? (loop ? .12 : .72);
   if(t===0&&!opening){
    opening=make(canvas.width,canvas.height);
    opening.getContext('2d').drawImage(canvas,0,0);
   }else if(opening&&t>duration-blend){
    pen.fade(pen.ease(t,duration-blend,duration-.002),()=>{
     pen.c.drawImage(opening,0,0,960,800);
    });
   }
  }
 };
}
function createStudio(make) {
 const {cos,sin,PI}=Math, tau=2*PI;
 const layers=new Map(), shapes=new Map();
 let c, density;
 const gold='#ffd477',cream='#fff1bc',red='#cb2341',ink='#301626';
 function setup(ctx){c=ctx;c.lineJoin=c.lineCap='round'}
 function begin(canvas){
   setup(canvas.getContext('2d'));
   density=canvas.width/960;
   c.setTransform(density,0,0,density,0,0);
   c.clearRect(0,0,960,800);
 }
 function at(x,y,r,s,fn,sy=s){
   c.save(); c.translate(x,y); if(r)c.rotate(r); c.scale(s,sy);fn();c.restore();
 }
 function fade(a,fn){if(a<=0)return;c.save();c.globalAlpha*=Math.min(1,a);fn();c.restore()}
 function layer(key,x,y,w,h,fn,detail=1){
   if(!layers.has(key)){
    const prior=c, scale=density*detail;
    const sprite=make(Math.ceil(w*scale),Math.ceil(h*scale));
    setup(sprite.getContext('2d'));c.scale(scale,scale);c.translate(-x,-y);
    fn();c=prior;layers.set(key,sprite);
   }
   c.drawImage(layers.get(key),x,y,w,h);
 }
 function stops(g,a){a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
 function silk(x,y,X,Y,...a){return stops(c.createLinearGradient(x,y,X,Y),a)}
 function halo(x,y,r,...a){return stops(c.createRadialGradient(x,y,0,x,y,r),a)}
 function glow(x,y,r,col,a=1){
  fade(a,()=>dot(x,y,r,halo(x,y,r,col,col+'55',col+'00')));
 }
 function fill(f,l,w,p){
   if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
   if(l){c.lineWidth=w;c.strokeStyle=l;p?c.stroke(p):c.stroke()}
 }
 function dot(x,y,r,f,l,w=1,ry=r,angle=0){
  c.beginPath();c.ellipse(x,y,Math.abs(r),Math.abs(ry),angle,0,tau);fill(f,l,w);
 }
 function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function shape(d){
  if(typeof d!=='string')return d;
  if(!shapes.has(d))shapes.set(d,new Path2D(d));
  return shapes.get(d);
 }
 function path(d,f,l,w=1){fill(f,l,w,shape(d))}
 function clip(d,fn){c.save();c.clip(shape(d));fn();c.restore()}
 function line(points,col,w=1,f){
   c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);fill(f,col,w);
 }
 function bead(x,y,r,color=red){
   dot(x,y,r,cream,'#975222',.75);dot(x,y,r*.76,color);dot(x-r*.23,y-r*.27,r*.21,'#fff6cc');
 }
 function flower(x,y,r,col=red,light=gold,n=8){
   for(let i=0;i<n;i++){
    let a=tau*i/n;dot(x+r*.59*cos(a),y+r*.59*sin(a),r*.48,col,null,0,r*.26,a);
   }
   dot(x,y,r*.45,light);dot(x,y,r*.22,col);
 }
 function star(x,y,r,angle=0,col=cream){
   if(r<.1)return;
   at(x,y,angle,r,()=>path('M0 -1Q.06 -.05 .76 0Q.06 .05 0 1Q-.06 .05 -.76 0Q-.06 -.05 0 -1',col));
 }
 function random(seed){
   return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 }
 const mix=(a,b,k)=>a+(b-a)*k;
 const ease=(t,a,b)=>{let k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)};
 const arc=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
 return {get c(){return c},begin,reset(){layers.clear();shapes.clear()},gold,red,cream,ink,tau,at,fade,layer,silk,halo,glow,dot,box,path,clip,line,bead,flower,star,random,mix,ease,arc};
}
