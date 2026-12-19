import {professor} from './professor.js'
const canvas=document.querySelector('canvas')
const actor=professor(canvas)
document.querySelector('p').textContent='Arraste para guiar o olhar ou toque nele para brincar.'
const actions={idle:'Observar',welcome:'Acenar',thinking:'Pensar',reading:'Ler',teaching:'Ensinar',success:'Celebrar',sleeping:'Dormir'}
function show(key){actor.set(key);document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.value===key))}
for(const [key,name] of Object.entries(actions)){
 const b=document.createElement('button');b.value=key;b.textContent=name;b.onclick=()=>show(key);document.querySelector('nav').append(b)
}
let point,seq=0
canvas.onpointerdown=e=>point=[e.clientX,e.clientY]
canvas.onpointerup=e=>{if(point&&Math.hypot(e.clientX-point[0],e.clientY-point[1])<9)show(['success','thinking','welcome','reading'][seq++%4])}
show('welcome')
