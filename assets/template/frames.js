// One painter per invitation. Keep the scene cache and the loop's original
// opening frame in the same execution context as the drawing routines.
function filmFrames(make){
 const stage=makeTheatre(make);
 let scene;
 return (canvas,id,seconds)=>{
   if(scene!==id){
     stage.load(id);
     stage.draw(canvas,0);
     scene=id;
     if(!seconds)return;
   }
   stage.draw(canvas,seconds);
 };
}

function renderFrames(){
 const make=(w,h)=>new OffscreenCanvas(w,h);
 const draw=filmFrames(make);
 let surface;
 self.onmessage=({data:{id,seconds,width}})=>{
   if(surface?.width!==width)surface=make(width,width*5/6);
   draw(surface,id,seconds);
   const frame=surface.transferToImageBitmap();
   self.postMessage(frame,[frame]);
 };
}

// Bundle the same local drawing functions for both the site and offline HTML.
// If this viewer disallows workers, the player retains its local canvas.
function filmWorker(){
 if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined')return null;
 const source=[makeTheatre,createStudio,paintLandscape,paintPeople,paintRituals,
   paintProcession,paintLanterns,filmFrames,renderFrames].join('\n')+'\nrenderFrames();';
 let url;
 try{
   url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
   return new Worker(url);
 }catch{
   return null;
 }finally{
   if(url)URL.revokeObjectURL(url);
 }
}
