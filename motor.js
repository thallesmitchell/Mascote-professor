export const states='idle welcome thinking reading teaching listening working idea success confused sad sleeping'.split(' ')
export function mount(canvas,url){
 const ctx=canvas.getContext('2d'), img=new Image(), reduced=matchMedia('(prefers-reduced-motion: reduce)')
 canvas.width=400;canvas.height=340
 let i=0,frame,started=performance.now(),dx=0,dy=0,x=0,y=0,ready=false
 const eyes=[[198,116,274,116],[544,116,617,106],[922,106,992,89],[1282,139,1353,138],[200,447,274,448],[541,449,616,429],[921,453,993,453],[1289,451,1366,425],null,[550,770,620,747]]
 function look(e){
  const r=canvas.getBoundingClientRect()
  dx=4*Math.tanh((e.clientX-r.left-r.width/2)/150)
  dy=3*Math.tanh((e.clientY-r.top-r.height/2)/150)
 }
 window.addEventListener('pointermove',look)
 const sheet=document.createElement('canvas')
 sheet.width=1536;sheet.height=1024
 const s=sheet.getContext('2d')
 img.onload=()=>{
  s.drawImage(img,0,0)
  const pixels=s.getImageData(0,0,1536,1024), d=pixels.data
  // Remove the warm studio backdrop from the outside in.
  const q=[0], seen=new Uint8Array(d.length/4)
  while(q.length){
   const p=q.pop()
   if(p<0||p>=seen.length||seen[p])continue
   seen[p]=1
   const k=p*4
   if(d[k]<174||d[k+1]<155||d[k+2]<140||d[k]-d[k+2]>52)continue
   d[k+3]=0;q.push(p+1,p-1,p+1536,p-1536)
  }
  s.putImageData(pixels,0,0);ready=true;draw(performance.now());canvas.closest?.('main[data-demo]')?.classList.add('ready')
 }
 img.src=url
 function draw(t){
  if(!ready)return
  cancelAnimationFrame(frame)
  const motion=!reduced.matches,a=motion?(t-started)/1000:0
  const row=Math.floor(i/4),left=[40,396,760,1128][i%4],top=[0,330,662][row]
  const center=[230,581,954,1314,226,580,961,1329,226,582,956,1312][i]
  const height=[303,298,301][row],width=[356,364,368,400][i%4]
  const jump=i===8?Math.max(0,Math.sin(a*6))*23:0
  ctx.clearRect(0,0,400,340);ctx.save()
  ctx.translate(200,319-jump-8*Math.sin(Math.min(a*7,Math.PI)))
  ctx.rotate(Math.sin(a*(i===1?6:2))*[.012,.055,.028,.012,.024,.035,.01,.03,.045,.05,.012,.008][i])
  ctx.scale(1,1+Math.sin(a*(i===6?9:i===11?1.6:3))*.014)
  ctx.translate(-center,-top-height)
  ctx.drawImage(sheet,left,top,width,height,left,top,width,height)
  x+=(dx-x)*.13;y+=(dy-y)*.13
  const pair=eyes[i]
  if(pair&&motion){
   for(let j=0;j<4;j+=2){
    const u=pair[j],v=pair[j+1]
    ctx.beginPath();ctx.arc(u,v,14,0,7);ctx.fillStyle='#dcdcc1';ctx.fill()
    if(a%3.85>3.69){
     ctx.beginPath();ctx.moveTo(u-9,v);ctx.quadraticCurveTo(u,v+8,u+9,v);ctx.strokeStyle='#30271d';ctx.lineWidth=3;ctx.stroke()
    }else{
     ctx.save();ctx.beginPath();ctx.arc(u+x,v+y,11,0,7);ctx.clip()
     ctx.drawImage(sheet,u-12,v-12,24,24,u+x-12,v+y-12,24,24);ctx.restore()
    }
   }
  }
  ctx.restore()
  if(motion)frame=requestAnimationFrame(draw)
 }
 const refresh=()=>draw(performance.now())
 reduced.addEventListener('change',refresh)
 return {set(state){i=Math.max(0,states.indexOf(state));started=performance.now();refresh()},
 destroy(){img.onload=null;cancelAnimationFrame(frame);window.removeEventListener('pointermove',look);reduced.removeEventListener('change',refresh)}}
}
