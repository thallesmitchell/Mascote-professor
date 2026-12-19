const fs=require('fs'),vm=require('vm'),assert=require('assert')
let buttons=[],frames=[],loop
const ctx=new Proxy({getImageData:()=>({data:new Uint8Array(4)}),drawImage(...a){if(a.length===9&&a[3]>300)frames.push(a[1]+','+a[2])}},{get:(o,k)=>o[k]||(()=>{})})
const el=()=>({getContext:()=>ctx,append:b=>buttons.push(b),setAttribute(k,v){this[k]=v}})
const env={document:{createElement:el,getElementById:id=>env[id],querySelector:()=>({...el(),src:"data:image/webp"})},window:{addEventListener(){}},pet:{},play:{},performance,matchMedia:()=>({addEventListener(){}}),Image:class{set src(v){assert(v.startsWith('data:image/webp'));this.onload()}},requestAnimationFrame(){},cancelAnimationFrame(){},clearInterval(){},setInterval(f){loop=f}}
vm.runInNewContext(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0],env)
buttons.forEach(b=>b.onclick());assert.equal(new Set(frames).size,12);env.pet.onclick();assert.equal(buttons[0]['aria-pressed'],'true');env.play.onclick();loop();assert.equal(buttons[2]['aria-pressed'],'true')
console.log('12 poses, touch, autoplay OK')
