export type State='idle'|'welcome'|'thinking'|'reading'|'teaching'|'listening'|'working'|'idea'|'success'|'confused'|'sad'|'sleeping'
export const states:State[]
export function mount(canvas:HTMLCanvasElement,url:string):{set:(state:State)=>void,destroy:()=>void}
