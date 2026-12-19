# Professor
Abra index.html no navegador para testar offline. Toque no personagem para avançar ou use a sequência automática.

Para React com Vite (Lovable), copie Professor.tsx, motor.js, motor.d.ts e poses.webp juntos em src/professor. Exemplo de uso em uma página React:

```tsx
import Professor from './professor/Professor'
import {useState} from 'react'
import type {State} from './professor/motor'
export function Aula(){
 const [pose,setPose]=useState<State>('idle')
 return <Professor state={pose} size={240} onClick={()=>setPose(pose==='welcome'?'idle':'welcome')}/>
}
```

Use o estado da requisição do seu agente para atualizar a prop state. Estados na ordem da prancha: idle, welcome, thinking, reading, teaching, listening, working, idea, success, confused, sad, sleeping. O componente não envia dados nem chama IA. A demonstração inclui cópia embutida do motor e da arte. Para regenerar execute node build.cjs na raiz do pacote.

Protótipo 2D em Canvas. As poses são imagens estáticas com movimento corporal e piscadas em nove poses. A remoção de fundo é aproximada. Para pausar o movimento automático do corpo, ative a preferência de redução de movimento do sistema.
