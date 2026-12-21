// Keep the fractional deadline separate from the painting's playhead.
function weddingClock(saveData=false){
 let last=null,credit=0,pending=0,period=0,cost=0,slow=saveData;
 return {
  // Include late callbacks, since a browser can defer the raster work.
  get overBudget(){return slow||period>35},
  reset(){
   last=null;credit=0;pending=0;period=0;
  },
  painted(ms){
   cost+=.15*(ms-cost);
   if(cost>11)slow=true;
   else if(cost<7&&!saveData)slow=false;
  },
  step(now){
   const delta=last===null?0:now-last;
   last=now;
   if(delta<=0||delta>500){
    credit=0;pending=0;return 0;
   }
   period=period ? .9*period+.1*delta : delta;
   // Prefer even refresh multiples on 90 and 144 Hz screens.
   let fps=slow?30:60;
   if(!slow&&period>10&&period<12.5)fps=45;
   if(!slow&&period>6.4&&period<7.5)fps=48;
   const interval=1000/fps;
   credit+=delta;pending+=delta;
   if(credit<interval-1)return 0;
   credit=(credit+1)%interval-1;
   const elapsed=Math.min(100,pending);
   pending=0;
   return elapsed;
  }
 };
}

// Reduce only the live Sangeet surface, once per run. At 684px it
// still covers the widest CSS painting (52% of 1330px less 12px).
// Pause and chapter changes restore the original 6:5 surface. The
// opening and cached layers stay at their full detail throughout.
function frameWidth(canvas,liveId,clock){
 if(!liveId)return 960;
 return liveId==='sangeet'&&clock.overBudget?684:canvas.width;
}
function fitFilm(canvas,liveId,clock){
 const width=frameWidth(canvas,liveId,clock);
 if(canvas.width===width)return false;
 canvas.width=width;
 canvas.height=width*5/6;
 return true;
}

// One clock for all the performers, light, scenery and stage transitions.
function projectWedding(canvas) {
 const drawLocal=filmFrames((width,height)=>{
   const buffer=document.createElement('canvas');
   buffer.width=width;buffer.height=height;return buffer;
 });
 const still={haldi:2.1,mehendi:9.6,bhaat:3,sagai:9.8,godh:5.7,sangeet:1.9,
   ghudchadhi:2.1,aarta:3.2,jaimala:11.5,phere:6.85,lanterns:1.5};
 let id='',elapsed=0,request=0,stopped=true,scrolling=false;
 const clock=weddingClock(navigator.connection?.saveData);
 const poses=new WeakMap();
 let worker,busy=false,opening=false,revision=0;
 function visible(){
   return id&&!scrolling&&!document.hidden&&!document.querySelector('dialog[open]');
 }
 function paint(seconds){
   const start=performance.now();
   const first=opening;
   const live=first?null:id;
   const width=frameWidth(canvas,live,clock);
   function commit(image){
     fitFilm(canvas,live,clock);
     if(image)canvas.getContext('2d').drawImage(image,0,0);
     else drawLocal(canvas,id,seconds);
     elapsed=seconds;
     poses.set(canvas,seconds);
     if(!first){
       clock.painted(performance.now()-start);
       return;
     }
     opening=false;
     canvas.dataset.film=id;
     resume();
   }
   if(worker===undefined)worker=filmWorker();
   if(!worker)return commit();

   // Never queue a second frame. A swipe or pause can invalidate this one
   // while the worker is preparing scenery. Only resume the current view.
   const ticket=revision;
   busy=true;
   function done(image){
     busy=false;
     try{
       if(ticket===revision)commit(image);
       else resume();
     }finally{
       image?.close();
     }
   }
   worker.onmessage=event=>done(event.data);
   worker.onmessageerror=worker.onerror=event=>{
     event.preventDefault();
     worker.terminate();
     worker=null;
     done();
   };
   worker.postMessage({id,seconds,width});
 }
 function tick(now){
   if(!busy){
     const delta=clock.step(now);
     if(delta)paint(elapsed+delta/1000);
   }
   request=requestAnimationFrame(tick);
 }
 function resume(){
   cancelAnimationFrame(request);
   clock.reset();
   revision++;
   if(!visible()||busy)return;
   if(opening)paint(elapsed);
   else if(!stopped)request=requestAnimationFrame(tick);
 }
 document.addEventListener('visibilitychange',resume);
 const dialogs=new MutationObserver(resume);
 for(const dialog of document.querySelectorAll('dialog')){
   dialogs.observe(dialog,{attributes:true,attributeFilter:['open']});
 }
 return {
   get isScrolling(){return scrolling},
   scrolling(value){
    if(scrolling===value)return;
    scrolling=value;
    resume();
   },
   pause(value){
    stopped=value;
    if(stopped&&id&&canvas.width!==960)opening=true;
    resume();
   },
   show(name,target=canvas){
    if(id===name&&canvas===target)return;
    if(name)canvas=target;
    id=name;
    if(id){
      elapsed=poses.get(canvas)??(stopped?still[id]:0);
      opening=true;
    }
    resume();
   }
 };
}
