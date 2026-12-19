import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {MeshSurfaceSampler} from 'three/addons/math/MeshSurfaceSampler.js'
export function professor(canvas){
const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
r.setPixelRatio(Math.min(devicePixelRatio,2)); r.setSize(460,460,false)
const scene=new T.Scene(), camera=new T.PerspectiveCamera(35,1,.1,30)
camera.position.z=7.9
scene.add(new T.HemisphereLight(0xfffafa,0xc3b8a5,1.7))
for(const [x,y,z,k] of [[-3,5,4,2],[3,4,-4,3]]){
 const light=new T.DirectionalLight(0xfff4e8,k);light.position.set(x,y,z);scene.add(light)
}
function put(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
const group=(p,...xyz)=>put(p,new T.Group(),...xyz)
const teal=0x087978,ink=0x261612,gold=0xb87932,orange=0xf1681c
function mesh(p,g,c,...xyz){return put(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:c===gold?.25:.78,metalness:c===gold?.5:0})),...xyz)}
function oval(p,c,x,y,z,a,b,d){let o=mesh(p,new T.SphereGeometry(1,32,24),c,x,y,z);o.scale.set(a,b,d);return o}
function box(p,c,x,y,z,a,b,d,rad){return mesh(p,new RoundedBoxGeometry(a,b,d,8,rad),c,x,y,z)}
function fur(m,count,len){
 const sample=new MeshSurfaceSampler(m).build(),v=new T.Vector3(),n=v.clone(),points=[],colors=[]
 for(let i=0;i<count;i++){
  sample.sample(v,n)
  const col=m.material.color.clone().multiplyScalar(.6+Math.random()*.85)
  points.push(...v.toArray(),...v.addScaledVector(n,len*(.4+Math.random())).addScalar((Math.random()-.5)*len).toArray())
  colors.push(...col.toArray(),...col.multiplyScalar(1.4).toArray())
 }
 const geo=new T.BufferGeometry()
 for(const [k,a] of [['position',points],['color',colors]])geo.setAttribute(k,new T.Float32BufferAttribute(a,3))
 m.add(new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true})))
 return m
}
const root=group(scene,0,-.08),body=group(root),face=group(body,0,.37,.83)
fur(box(body,teal,0,0,0,2.54,2.82,1.74,.79),85000,.042)
box(face,0xe2ebc8,0,0,0,2.08,1.12,.78,.38)
const arms=[],eyes=[],legs=[]
for(const side of [-1,1]){
 const arm=group(body,side*1.09,-.24,.25);arms.push(arm)
 fur(oval(arm,teal,0,-.49,0,.255,.67,.31),6500,.067)
 legs.push(fur(oval(root,teal,side*.57,-1.47,.08,.41,.26,.5),4500,.065))
 const eye=group(face,side*.46,0,.405);eyes.push(eye)
 oval(eye,ink,0,0,0,.116,.135,.09)
 oval(eye,0xffffff,.035,.054,.083,.032,.032,.015)
 mesh(face,new T.TorusGeometry(.347,.019,10,64),gold,side*.46,0,.515)
 oval(face,0xf5a697,side*.714,-.174,.383,.123,.063,.014)
 const tie=fur(oval(body,orange,side*.17,-.5,.927,.18,.164,.094),3000,.06);tie.rotation.z=side*.43
}
oval(body,0xc94a0f,0,-.5,1,.092,.108,.075)
oval(face,gold,0,.01,.52,.13,.016,.018)
const smile=mesh(face,new T.TorusGeometry(.106,.017,10,36,2.34),ink,0,-.054,.402);smile.rotation.z=3.54
const pointer=group(arms[1],0,-.98,.18)
mesh(pointer,new T.CylinderGeometry(.016,.033,1.45),0x99542a,0,-.54,0)
const book=group(body,0,-.75,1.24)
for(const s of [-1,1]){
 const page=group(book);page.rotation.y=s*.4
 box(page,0x9a4927,s*.38,0,0,.78,.82,.12,.05)
 box(page,0xffe0aa,s*.38,.036,-.08,.7,.8,.09,.04)
}
const leaf=box(book,0xffedc4,0,0,0,.71,.76,.014,.006);leaf.geometry.translate(.355,0,0)
let mode='welcome',start=0,tx=0,ty=0,raf,last=0
function aim(e){const b=canvas.getBoundingClientRect();tx=T.MathUtils.clamp((e.clientX-b.left)/b.width*2-1,-1,1);ty=T.MathUtils.clamp((e.clientY-b.top)/b.height*2-1,-1,1)}
function set(s){mode=s;start=performance.now()/1000}
function render(time){
 raf=requestAnimationFrame(render);if(time-last<30)return;last=time
 const t=time/1000,u=t-start,s=Math.sin,soft=(a,b)=>a+(b-a)*.18
 const read=mode==='reading',sleep=mode==='sleeping',wave=mode==='welcome',win=mode==='success',teach=mode==='teaching',think=mode==='thinking'
 const bounce=win?Math.max(0,s(6*u))*.44:0
 root.position.y=soft(root.position.y,-.08+bounce)
 body.scale.y=1+.018*s(t*(sleep?1.6:3))
 body.rotation.y=soft(body.rotation.y,tx*.46+.05*s(t*1.5))
 body.rotation.x=soft(body.rotation.x,read?.27:sleep?.32:ty*.22)
 body.rotation.z=soft(body.rotation.z,sleep?.2:think?-.14:wave?.064*s(5*u):.025*s(t*2))
 const blink=sleep?.08:Math.max(.07,Math.min(1,Math.abs(t%3.65-1.9)*9))
 eyes.forEach((e,j)=>{e.scale.y=soft(e.scale.y,blink);e.position.x=(j?1:-1)*.46+tx*.088+(read?.05*s(5*t):0);e.position.y=read?-.1:think?.09:-ty*.075})
 smile.scale.y=soft(smile.scale.y,sleep?.12:teach?.7+.5*s(12*t):1)
 pointer.visible=teach;book.visible=read;leaf.rotation.y=-.4-2.34*((u*.55)%1)
 arms.forEach((a,j)=>{
 const sign=j?1:-1
 let z=.27+.06*s(t*2+j),x=-.12,y=0
 if(wave&&j)z=2.34+.45*s(u*8)
 if(win)z=2.35+.22*s(u*6)
 if(teach&&j)z=2.06+.25*s(t*3)
 if(read){x=-1.14;y=-sign*.39;z=-.13}
 if(think&&!j){x=-1.64;y=.8;z=.55}
 a.rotation.order='YZX';a.rotation.z=soft(a.rotation.z,sign*z);a.rotation.x=soft(a.rotation.x,x);a.rotation.y=soft(a.rotation.y,y)
 legs[j].rotation.x=sign*bounce*.6
 })
 r.render(scene,camera)
}
canvas.addEventListener('pointermove',aim);canvas.addEventListener('pointerdown',aim)
raf=requestAnimationFrame(render)
return {set,destroy(){cancelAnimationFrame(raf);canvas.removeEventListener('pointermove',aim);canvas.removeEventListener('pointerdown',aim);scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});r.dispose()}}
}
