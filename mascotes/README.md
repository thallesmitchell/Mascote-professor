# Professor · Sala de Evolução

Use apenas os PNGs estáticos desta pasta na Sala de Evolução. As demos da raiz e de 3d são protótipos antigos. Cada arquivo tem fundo transparente e mede 512 × 512 px.

## Instruções para o Lovable e outros agentes

Leia [manifest.json](manifest.json). Use o campo id como chave e url para baixar o PNG. Copie poses/ para public/mascotes/ no projeto durante a implementação. Mantenha os nomes e use /mascotes/{id}.png no app. Para baixar o conjunto automaticamente, rode na raiz do app com Node 18 ou superior:

```js
// Salve como importar-professor.mjs e rode node importar-professor.mjs
import {mkdir,writeFile} from 'node:fs/promises'
const res = await fetch('https://raw.githubusercontent.com/thallesmitchell/Mascote-professor/main/mascotes/manifest.json')
if (!res.ok) throw Error('Manifesto indisponível')
const {items} = await res.json()
await mkdir('public/mascotes',{recursive:true})
for (const {id,url} of items) {
  if (!/^[a-z]+$/.test(id)) throw Error('Chave inválida')
  const response = await fetch(url)
  if (!response.ok) throw Error(id)
  const png = Buffer.from(await response.arrayBuffer())
  if (png.toString('hex',0,8)!=='89504e470d0a1a0a') throw Error(id)
  await writeFile('public/mascotes/'+id+'.png',png)
}
```

## Posições dos protótipos

* Início usa welcome à direita da saudação. Adicionar perfil usa reading abaixo do progresso real.
* Estudo do vídeo usa idea junto de “O que modelar”. Perguntar à sala abre com question acima das sugestões. Na conversa, use idle como avatar.
* Nas versões claras, Minhas fichas e Nova ficha usam reading, e Trilhas usa welcome. Nas telas escuras sem mascote mantenha o espaço livre.
* Os outros usos da tabela são sugestões para estados específicos. Mostre uma versão por contexto. Preserve miniaturas, fotos de criadores e espaço para o conteúdo.

## Exibição

Use 40–56 px para avatar, 64–96 px em cards e 120–168 px em destaques. Use object-fit: contain e preserve o quadrado, sem recortar acessórios. Se a chave faltar use idle. Se o arquivo falhar esconda a imagem e preserve a mensagem em texto. Em elementos decorativos use alt vazio. O texto do app deve comunicar o estado sozinho.

```tsx
<img src="/mascotes/reading.png" width={128} height={128} alt="" style={{objectFit:'contain'}} />
```

## Catálogo

| Prévia | Arquivo | Quando usar |
|---|---|---|
<img width="88" alt="Aguardando" src="poses/idle.png"> | [idle.png](poses/idle.png) | Avatar neutro e conversa sem ação pendente
<img width="88" alt="Boas-vindas" src="poses/welcome.png"> | [welcome.png](poses/welcome.png) | Início, ao lado da saudação e de Perguntar à sala
<img width="88" alt="Pensando" src="poses/thinking.png"> | [thinking.png](poses/thinking.png) | Pergunta enviada, enquanto prepara a resposta
<img width="88" alt="Estudando" src="poses/reading.png"> | [reading.png](poses/reading.png) | Adicionar perfil durante a análise, cabeçalho de Minhas fichas e apoio em Nova ficha
<img width="88" alt="Ensinando" src="poses/teaching.png"> | [teaching.png](poses/teaching.png) | Resposta explicativa do Professor sobre um princípio
<img width="88" alt="Ouvindo" src="poses/listening.png"> | [listening.png](poses/listening.png) | Campo de pergunta ativo, antes do envio
<img width="88" alt="Trabalhando" src="poses/working.png"> | [working.png](poses/working.png) | Processamento de vídeos ou geração do dossiê em segundo plano
<img width="88" alt="Descoberta" src="poses/idea.png"> | [idea.png](poses/idea.png) | Estudo do vídeo, chamada O que modelar
<img width="88" alt="Comemorando" src="poses/success.png"> | [success.png](poses/success.png) | Confirmação breve depois de marcar como aplicada
<img width="88" alt="Em dúvida" src="poses/confused.png"> | [confused.png](poses/confused.png) | Perfil ambíguo ou pergunta que requer mais contexto
<img width="88" alt="Falha" src="poses/sad.png"> | [sad.png](poses/sad.png) | Erro real de importação, junto à ação Tentar novamente
<img width="88" alt="Em pausa" src="poses/sleeping.png"> | [sleeping.png](poses/sleeping.png) | Sessão pausada intencionalmente
<img width="88" alt="Pesquisa" src="poses/search.png"> | [search.png](poses/search.png) | Busca no acervo sem resultado, junto aos filtros
<img width="88" alt="Comparação" src="poses/compare.png"> | [compare.png](poses/compare.png) | Comparar perfis, seleção de dois criadores
<img width="88" alt="Anotação" src="poses/writing.png"> | [writing.png](poses/writing.png) | Alternativa para edição de notas ou preenchimento de uma ficha
<img width="88" alt="Aplicada" src="poses/applied.png"> | [applied.png](poses/applied.png) | Resumo de fichas aplicadas após confirmação
<img width="88" alt="Trilha" src="poses/trail.png"> | [trail.png](poses/trail.png) | Criação de uma trilha ou orientação do próximo passo
<img width="88" alt="Perguntar à sala" src="poses/question.png"> | [question.png](poses/question.png) | Estado inicial do chat, acima das sugestões de perguntas
<img width="88" alt="Vídeo" src="poses/video.png"> | [video.png](poses/video.png) | Continuar estudando quando não houver miniatura disponível
<img width="88" alt="Acervo vazio" src="poses/empty.png"> | [empty.png](poses/empty.png) | Primeiro acesso sem perfis, junto a Adicionar perfil
<img width="88" alt="Conversa" src="poses/chat.png"> | [chat.png](poses/chat.png) | Convite para perguntar sobre a aula ou ver comentários
<img width="88" alt="Dossiê" src="poses/dossier.png"> | [dossier.png](poses/dossier.png) | Apresentação do dossiê de um perfil já analisado
<img width="88" alt="Ficha salva" src="poses/saved.png"> | [saved.png](poses/saved.png) | Confirmação de salvamento, antes da aplicação prática
<img width="88" alt="Conquista" src="poses/milestone.png"> | [milestone.png](poses/milestone.png) | Conclusão de uma trilha inteira
