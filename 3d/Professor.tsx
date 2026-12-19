import {useEffect,useRef} from 'react'
import {professor} from './professor.js'
type Action='idle'|'welcome'|'thinking'|'reading'|'teaching'|'success'|'sleeping'
export default function Professor({state='welcome',size=240}:{state?:Action,size?:number}){
 const ref=useRef<HTMLCanvasElement>(null)
 const actor=useRef<ReturnType<typeof professor>|null>(null)
 useEffect(()=>{const a=professor(ref.current!);actor.current=a;return ()=>a.destroy()},[])
 useEffect(()=>actor.current?.set(state),[state])
 return <canvas ref={ref} style={{width:size,maxWidth:'100%',touchAction:'none'}} onClick={()=>actor.current?.set('success')} aria-label="Professor 3D"/>
}
