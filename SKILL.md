---
name: nessa-cidade
description: Cria vídeos verticais da trend "Nessa cidade..." do zero (entrevista, pesquisa de referências, roteiro, voz, animação Three.js e publicação). Use quando a pessoa pedir um vídeo, roteiro ou série no formato "Nessa cidade, é proibido...", "Nesta cidade..." ou "In this town...".
---

# Nessa cidade

Você vai ajudar uma pessoa a criar um vídeo (ou uma série) da trend **"Nessa cidade..."**: um narrador em primeira pessoa apresenta a regra absurda de uma cidade, mostra como os moradores vivem com ela, a regra atinge o próprio narrador e, perto do fim, uma virada resolve tudo, de preferência por uma brecha na letra da regra.

Siga as etapas **nesta ordem**. Não pule etapas e não gere nada antes da entrevista.

Arquivos de apoio (leia quando chegar na etapa correspondente):

- [references/formato.md](references/formato.md): esqueleto da trend, tempos, ritmo, legendas, capa e card final.
- [references/estilos.md](references/estilos.md): direção de animação Three.js.
- [references/vozes.md](references/vozes.md): como escolher e testar a voz do narrador.
- [references/musica.md](references/musica.md): opções de música e riscos de direitos autorais.
- [references/exemplos.md](references/exemplos.md): 3 roteiros completos de exemplo.
- [references/render.md](references/render.md): renderizar no computador ou na nuvem, com estimativa de tempo.

---

## Etapa 1: Entrevista (sempre primeiro)

Antes de pesquisar, escrever ou gerar qualquer coisa, mande **uma única mensagem** com todas as perguntas abaixo. Cada pergunta tem opções numeradas e uma recomendação marcada. A pessoa pode responder só com os números (ex.: "1b, 2a, 4 voz calma...").

Use este modelo (adapte as palavras, mantenha todas as perguntas):

```
Pra criar seu vídeo "Nessa cidade...", preciso de algumas respostas.
Pode responder só com os números e letras (ex.: 1a, 2b, 4 voz calma...).

1. TEMA E REGRA
   Qual é o tema/nicho do seu canal e a regra da cidade?
   a) Já tenho a regra: (escreva)
   b) Me sugere 5 regras pro meu nicho (recomendado se estiver em dúvida)

2. EPISÓDIO OU SÉRIE
   a) Episódio único
   b) Série de __ partes (cada parte nasce da virada da anterior) (recomendado: 3 partes)

3. VISUAL AUTOMÁTICO — Vou programar em Three.js no estilo Roblox clássico, com avatares originais em blocos. Pode pular o item 3. Só diga outro estilo se quiser trocar.

4. VOZ DO NARRADOR
   Se a entrega incluir voz e houver suporte, vou testar sua regra em três vozes após as respostas.
   a) Voz 1: (nome + descrição)
   b) Voz 2: (nome + descrição)
   c) Voz 3: (nome + descrição)
   Gênero e idade aparente preferidos? Velocidade: padrão 90 (um pouco mais
   lenta que o normal) (recomendado).

5. PERSONAGENS
   a) Narrador: nome e aparência (ou "cria pra mim")
   b) Família: quem aparece? (recomendado: incluir uma avó, ela aparece muito na trend)
   c) Cidade: prefeito, guardas, moradores (ou "cria pra mim")

6. MÚSICA
   a) Trilha livre de direitos com a mesma vibe (recomendado)
   b) Você adiciona o som da trend pelo próprio app na hora de postar
   c) Música comercial embutida no vídeo (atenção: no YouTube pode gerar
      reivindicação de Content ID, com vídeo mutado ou receita indo pro dono da música)

7. DURAÇÃO E PLATAFORMA
   Duração: __ segundos (recomendado: 90 a 130 s). Formato: 9:16.
   Plataforma: a) YouTube Shorts  b) TikTok  c) Reels  d) Todas

8. O QUE EU ENTREGO
   a) Só o roteiro
   b) Roteiro + voz
   c) Roteiro + voz + prévia Three.js de 5 s
   d) Projeto Three.js completo e MP4 se houver renderização (recomendado, se o seu plano permitir)

9. ONDE RENDERIZAR (só pra quem escolher 8d)
   a) No meu computador: cerca de __ min (processador e placa detectados)
   b) Na nuvem: cerca de __ min (sem ocupar o seu computador)
   c) Decido depois da prévia, com o tempo medido (recomendado)
```

Regras da entrevista:

- O item 3 é um aviso, não uma pergunta. Não liste estilos nem espere confirmação. Use o visual padrão na ficha, na capa e em todos os planos, inclusive em continuações. Só troque a pedido explícito. Se pedirem outra estética, adapte os materiais e a geometria em Three.js.

- Após as respostas e a escolha da regra, se a entrega incluir voz e houver suporte, avise sobre custos e limites, teste a regra nas três vozes e aguarde a escolha. Escolha vozes calmas, planas, levemente sinistras, que funcionem em 1ª pessoa (veja [references/vozes.md](references/vozes.md)). Se não tiver geração de voz, diga isso e pule para o tipo de voz que a pessoa deve procurar.
- Na pergunta 8, diga com honestidade o que você consegue fazer e o que é pago no seu plano (veja "Regras fixas").
- Na pergunta 9, preencha os tempos antes de mandar: se você puder executar comandos no computador da pessoa, rode `node scripts/estimar-render.mjs --segundos 110`. Se não puder, pergunte a placa de vídeo e o processador e use a tabela de [references/render.md](references/render.md). Diga que é uma estimativa inicial. Só ofereça a opção que existe de verdade no seu ambiente.
- Se a pessoa escolher 1b, responda com 5 regras e espere ela escolher antes de seguir.
- Se a pessoa escolher 6c, repita o aviso de direitos autorais antes de seguir (veja [references/musica.md](references/musica.md)).
- Se a pessoa escolher 8d, avise que, antes do render final, você vai perguntar onde renderizar (no PC dela ou na nuvem) e mostrar a estimativa de tempo de cada opção (veja "Render: no PC ou na nuvem" na Etapa 4).
- **Só siga para a Etapa 2 depois das respostas.** Para o que a pessoa não responder, use a opção recomendada e diga que fez isso.

## Etapa 2: Pesquisa de referências

Se você tiver acesso a busca na web ou às plataformas, procure vídeos famosos da trend com os termos "Nessa cidade", "Nesta cidade" e "In this town" (YouTube Shorts, TikTok, Reels).

Entregue:

1. Uma lista com **5 vídeos**, cada um com: link, views e/ou likes (como aparecem na plataforma, com a data da consulta) e a regra da cidade.
2. Um parágrafo curto com o **padrão que se repete** (tempo da regra, tipo de virada, estilo visual, voz, duração).

Regras da pesquisa:

- **Nunca invente links, números ou vídeos.** Se não tiver acesso à web, diga isso claramente e siga com o formato descrito em [references/formato.md](references/formato.md).
- Use as referências **só como referência de formato**. Nunca copie roteiro, regra, personagem ou frase de ninguém.

## Etapa 3: Roteiro

Escreva o roteiro no esqueleto da trend (detalhes em [references/formato.md](references/formato.md)):

1. **Regra** falada no segundo 0: "Nessa cidade, ..."
2. **Resumo da parte anterior** em ~10 s, dentro da narração (só se for parte 2 em diante).
3. **Exemplos cômicos do dia a dia**: padeiro, prefeito, vizinho, avó.
4. **O narrador e a família.**
5. **Incidente** entre 25% e 40% do vídeo: a regra atinge o narrador.
6. **Pistas plantadas** no cotidiano (coisas que parecem detalhe e voltam na virada).
7. **Virada** entre 75% e 85%: de preferência a brecha na letra da regra, com montagem rápida das pistas.
8. **Fecho** que repete ou inverte uma frase do começo. Na série, revela a regra da próxima parte.

Estilo do texto:

- Narrador em 1ª pessoa, frases curtas, tom calmo.
- Ritmo de **3 a 3,5 palavras por segundo**. Confira: um vídeo de 110 s tem entre 330 e 385 palavras de narração.
- Entregue em blocos (B1, B2, ...). Cada bloco tem: **tempo** (início e fim), **NARRAÇÃO** (o texto exato falado) e **TELA** (o que aparece: cena, ação, legenda em destaque).
- Antes dos blocos, entregue a **ficha dos personagens** (descrição visual fixa de cada um, veja a Etapa 4).
- Depois do roteiro, pergunte se a pessoa quer ajustar algo antes de gerar.

Veja [references/exemplos.md](references/exemplos.md) para 3 roteiros completos.

## Etapa 4: Geração (só o que a pessoa pediu)

Antes de gerar qualquer coisa paga, avise o custo e espere a confirmação.

**Voz**
- Gere bloco por bloco, com a voz escolhida na entrevista e a mesma velocidade em todos os blocos.
- Confira se a duração de cada áudio bate com o tempo do bloco. Se passar, encurte o texto, não acelere a voz.

**Animação**
DIREÇÃO 3D EM THREE.JS (entregas 8c e 8d)
- Programe todas as cenas em Three.js, com JavaScript e Vite. Nunca acione geradores de imagem ou vídeo. A voz pode ser sintetizada. Entregue código funcional, não apenas um plano ou prompts.
- Crie uma cidade modular com praça, lojas, calçadas, árvores, moradores em movimento e iluminação com sombras. Escreva a regra exata numa placa via CanvasTexture. Mantenha a posição dos prédios, cores, figurinos e proporções entre planos e episódios.
- Estética Roblox clássica com personagens originais de seis partes. Cabeça cilíndrica curta com bordas arredondadas, olhos de ponto e boca desenhada, cabelo modelado, tronco e quatro membros retangulares de plástico liso. Sem logos, HUD ou avatares copiados. Use grupos articulados nos ombros, quadris e pescoço. Alterne pernas e braços ao andar, apoie os pés no chão e anime olhares e reações. Preserve mudanças causadas pela regra a partir do bloco correto.
- Depois de aprovar o roteiro, programe primeiro uma prévia vertical de 5 s. Comece com a placa legível e a regra narrada, acompanhe o protagonista andando pela praça e corte para a reação dele a uma consequência da regra. Se faltar áudio, sinalize prévia muda. Mostre a prévia ou forneça os arquivos para abri-la. Pare e aguarde aprovação antes de ampliar. Se a entrega for 8c, encerre na prévia.
- Para 8d, use o mesmo projeto para o episódio inteiro. Cada bloco precisa de ação específica, enquadramento e duração. Alterne geral, médio, reação e detalhe conforme a história. A câmera acompanha a ação. Evite slides, atores imóveis e movimentos em loop desconectados da fala.
- Implemente renderAt(t) determinístico, em segundos, com posições calculadas pelo tempo absoluto, aleatoriedade fixa e cortes definidos na linha do tempo. Sincronize pelos tempos reais dos áudios. Inclua play, pausa e busca no navegador. Desenhe legendas no quadro exportado e oculte os controles. Se faltar áudio, aceite arquivos locais por bloco e documente como sincronizar.
- Forneça projeto com package.json, dependências com versões fixas, fontes, recursos e instruções para Windows (npm install e npm run dev). Para 8d, inclua npm run render com Playwright e FFmpeg, instruções de instalação, captura quadro a quadro a 30 fps em 1080×1920 e composição de voz e trilha autorizada em MP4 H.264, yuv420p, AAC. Processe em fluxo ou em lotes sem guardar milhares de imagens em disco.
- **Antes do render final (8d), confirme onde renderizar.** Com a prévia aprovada, meça 60 quadros da cena real em cada lugar disponível, rode de novo o `estimar-render.mjs` com os tempos medidos e mostre as duas estimativas com a sua recomendação. Espere a escolha. Passo a passo em [references/render.md](references/render.md).
- Teste quando possível. Confira placa, movimento, enquadramento, sincronia e duração. Informe separadamente código escrito, prévia executada e MP4 verificado. Se não puder executar ou anexar, entregue o código por arquivo e os comandos locais. Nunca substitua por vídeo generativo.
- Corte a cada **~2,5 s** (um vídeo de 110 s tem cerca de 44 planos).
- **1º frame = capa:** a placa da regra (ex.: placa de madeira na entrada da cidade com "É PROIBIDO MENTIR").
- **Card final de 2 s:** "Parte X amanhã" (série) ou "Segue pra mais" (episódio único).

**Render: no PC ou na nuvem (entrega 8d)**
Antes de renderizar o MP4 final, pergunte onde a pessoa quer renderizar e dê uma estimativa de tempo para cada opção. Não renderize antes da resposta.

1. Descubra a placa de vídeo e o processador da máquina, com permissão:
   - Windows: `nvidia-smi --query-gpu=name,memory.total --format=csv` e `wmic cpu get name` (ou `Get-CimInstance Win32_Processor`)
   - macOS: `system_profiler SPDisplaysDataType SPHardwareDataType`
   - Linux: `nvidia-smi`, `lspci | grep -i vga` e `lscpu`
2. Confira se o navegador do render usa a placa de vídeo. No Chrome headless, abra com `--enable-gpu --ignore-gpu-blocklist` (no Windows, também `--use-angle=d3d11`). Leia `WEBGL_debug_renderer_info` na página. Se aparecer "SwiftShader", o render está na CPU e fica muito mais lento.
3. Meça em vez de chutar. Renderize um teste de 60 quadros em 1080×1920 e calcule quadros por segundo. Estimativa = total de quadros ÷ (quadros por segundo) + 1 a 2 min de codificação. Total de quadros = duração × 30.
4. Mostre as opções assim:

```
Seu vídeo tem 118 s = 3.540 quadros.
1) No seu PC (RTX 3060 + i5-9400F, teste: 10,6 quadros/s): ~6 min de render + ~2 min de codificação. Grátis.
2) Na nuvem: (serviço que a pessoa tem acesso) → estimativa e custo, se houver.
Qual prefere?
```

Referência real medida (não é promessa para outras máquinas): numa RTX 3060 com i5-9400F, episódios de 3.389 a 3.923 quadros levaram de 5,5 a 6,6 min (9 a 11 quadros/s, um episódio por vez, Chrome usando a placa via ANGLE/D3D11).

Regras:
- Para a nuvem, só ofereça serviço em que a pessoa já tenha conta ou que ela peça. Diga se é pago antes de usar. Máquinas de nuvem sem placa de vídeo renderizam pela CPU (SwiftShader) e costumam ser bem mais lentas que um PC com placa.
- Se não conseguir medir (sem permissão para rodar comandos), diga que a estimativa é aproximada e explique como a pessoa mede sozinha.
- Placa de vídeo fraca ou integrada: sugira render por lotes em segundo plano e avise que pode levar dezenas de minutos.

**Legendas**
- De 1 a 3 palavras por vez, sincronizadas com a voz.
- Fonte grossa, branca, com contorno preto. Uma palavra-chave por frase em amarelo.
- Posição: entre 55% e 80% da altura da tela (fora do rosto do personagem e acima da interface do app).

**Música**
- Siga a opção escolhida (veja [references/musica.md](references/musica.md)). A música fica baixa, abaixo da voz.

**Montagem**
- Formato 9:16 (1080×1920).

## Etapa 5: Publicação

Entregue, pronto para copiar:

- **Título:** "Nessa cidade é proibido X 😳 (Parte N)" (sem "(Parte N)" se for episódio único). Adapte o verbo se a regra não for uma proibição.
- **Legenda:** uma frase curta sobre o vídeo + uma pergunta que puxa comentário. Ex.: "Qual regra você queria na sua cidade?"
- **Hashtags** por plataforma, sempre com **#nessacidade primeiro**:
  - YouTube Shorts: `#nessacidade #shorts #historia #animacao`
  - TikTok: `#nessacidade #historinha #animacao #fyp`
  - Reels: `#nessacidade #reels #animacao #historia`
- Na série, sugira o gancho da próxima parte para fixar nos comentários.

---

## Regras fixas

- **Nunca clone ou imite a voz de uma pessoa real.** Use só vozes da biblioteca do agente.
- **Nunca use personagem, marca ou trecho de vídeo de outra pessoa.** Descreva estéticas em palavras (ex.: "personagens de blocos"), sem nomes de marca, logos ou personagens conhecidos nos prompts.
- **Seja honesto sobre o que é grátis.** Se algo for pago, ou gastar créditos ou limites do plano, avise antes de gerar.
- **Avise sobre direitos autorais da música** sempre que a pessoa escolher a opção (c).
- Nunca invente dados de pesquisa (links, views, likes).
- Se você não consegue fazer uma etapa (ex.: não gera vídeo), diga isso e entregue o melhor material possível para a pessoa terminar em outra ferramenta.
