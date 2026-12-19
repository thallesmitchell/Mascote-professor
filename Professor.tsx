import {useEffect,useRef} from 'react'
import {mount, type State} from './motor.js'
export default function Professor({state='idle',size=220,onClick}:{state?:State,size?:number,onClick?:()=>void}){
 const canvas=useRef<HTMLCanvasElement>(null)
 const motor=useRef<ReturnType<typeof mount>|null>(null)
 useEffect(()=>{
  const instance=mount(canvas.current!,new URL('./poses.webp',import.meta.url).href)
  motor.current=instance
  return ()=>instance.destroy()
 },[])
 useEffect(()=>motor.current?.set(state),[state])
 const art=<canvas ref={canvas} style={{width:size,maxWidth:'100%',height:'auto'}} aria-label="Professor"/>
 return onClick?<button type="button" onClick={onClick} style={{background:'none',border:0,padding:0,cursor:'pointer'}}>{art}</button>:art
}
