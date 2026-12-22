# nessa-cidade

O visual padrão é inspirado no Roblox clássico. O agente programa a animação em Three.js e entrega uma prévia de 5 segundos antes do episódio completo. A exportação depende do ambiente. Se necessário, rode o projeto localmente com Node.js, Chromium via Playwright e FFmpeg.

Uma skill que ensina um agente de IA a criar vídeos da trend **"Nessa cidade..."** do zero: entrevista, pesquisa de referências, roteiro, voz, animação Three.js e texto de publicação.

Feita principalmente para o **Muse (Meta AI)**, mas funciona com qualquer agente que gere texto (e, se tiver, voz e execução de código): Claude, ChatGPT, Gemini e outros.

> **Nessa cidade, é proibido mentir.**
> Quando alguém mente, o sino da praça toca. E a cidade inteira fica sabendo...

## O que a skill faz

O agente segue 5 etapas, nesta ordem:

1. **Entrevista.** Antes de qualquer coisa, faz todas as perguntas numa mensagem só, com opções numeradas e uma recomendação em cada: tema e regra, episódio ou série, visual Roblox clássico automático (opcional trocar), voz (com teste em 3 vozes), personagens, música, duração e plataforma, o que entregar e onde renderizar (no seu computador ou na nuvem, com estimativa de tempo pela sua placa de vídeo e processador).
2. **Pesquisa de referências.** Busca 5 vídeos famosos da trend (com link, números e regra de cada) e mostra o padrão que se repete. Nunca copia roteiro.
3. **Roteiro.** No esqueleto da trend: regra no segundo 0, dia a dia cômico, incidente, pistas, virada pela brecha da regra e fecho. Em blocos com tempo, NARRAÇÃO e TELA.
4. **Geração.** Voz, cenas com o mesmo personagem em todas, cortes a cada ~2,5 s, legendas no padrão da trend, capa e card final. Só o que você pediu.
5. **Publicação.** Título, legenda com pergunta e hashtags por plataforma.

Regras fixas: nunca clona voz de pessoa real, nunca usa personagem ou marca de outra pessoa, avisa antes de gastar algo pago e avisa sobre direitos autorais da música.

## Arquivos

```
skill-nessa-cidade/
├── SKILL.md              # a skill (formato Agent Skills)
├── PROMPT_MUSE.md        # versão "cole no chat" para Muse e outros agentes
├── references/
│   ├── formato.md        # esqueleto, tempos, ritmo, legendas
│   ├── estilos.md        # direção de animação Three.js
│   ├── vozes.md          # como escolher e testar a voz
│   ├── musica.md         # opções de música e riscos de direitos autorais
│   ├── render.md         # render no computador ou na nuvem, com estimativa
│   └── exemplos.md       # 3 roteiros completos de exemplo
├── scripts/
│   └── estimar-render.mjs # detecta placa e processador e estima o tempo
├── README.md
└── LICENSE
```

## Como usar

### No Muse (Meta AI) ou em qualquer chat

O Muse e a maioria dos chats não instalam skills. Use a versão "cole no chat":

1. Abra o [PROMPT_MUSE.md](PROMPT_MUSE.md).
2. Copie todo o texto do bloco.
3. Cole no chat e mande.
4. O agente responde com as perguntas da entrevista. Responda e siga a conversa.

### No Claude Code

Instale como skill pessoal (vale para todos os seus projetos). A pasta precisa se chamar `nessa-cidade`.

macOS / Linux:

```bash
git clone https://github.com/vitormenoli/skill-nessa-cidade.git ~/.claude/skills/nessa-cidade
```

Windows (PowerShell):

```powershell
git clone https://github.com/vitormenoli/skill-nessa-cidade.git "$HOME\.claude\skills\nessa-cidade"
```

Ou instale só em um projeto, dentro da pasta do projeto:

```bash
git clone https://github.com/vitormenoli/skill-nessa-cidade.git .claude/skills/nessa-cidade
```

Depois, abra o Claude Code e peça um vídeo "Nessa cidade...". A skill é ativada sozinha. Para atualizar: `git pull` dentro da pasta da skill.

### No Claude (app e site)

Baixe o repositório como ZIP (botão **Code > Download ZIP**), confira que o `SKILL.md` está na raiz da pasta `nessa-cidade` e envie o ZIP na área de Skills das configurações do Claude.

### Em outros agentes

- **Agentes compatíveis com o padrão Agent Skills** (que leem um `SKILL.md` com frontmatter): copie a pasta para o diretório de skills do agente, com o nome `nessa-cidade`. Veja a documentação do seu agente para saber qual é o diretório.
- **Agentes com "instruções personalizadas" ou "projetos"**: cole o conteúdo do [PROMPT_MUSE.md](PROMPT_MUSE.md) nas instruções.
- **Qualquer outro chat**: use o [PROMPT_MUSE.md](PROMPT_MUSE.md) como no Muse.

## Quanto tempo leva o render?

A skill pergunta se você quer renderizar no seu computador ou na nuvem e estima os dois. Para ver a estimativa sozinho, com o Node 18 ou mais novo:

```bash
node scripts/estimar-render.mjs --segundos 110
```

O script só lê o nome da placa, do processador e a memória. Ele não instala nada e não envia dados. Detalhes em [references/render.md](references/render.md).

## Exemplo de uso

**Você:**

> Quero fazer um vídeo daquela trend "Nessa cidade" pro meu canal de culinária.

**Agente:**

> Pra criar seu vídeo "Nessa cidade...", preciso de algumas respostas. Pode responder só com os números e letras (ex.: 1a, 2b, 4 voz calma...).
>
> 1. TEMA E REGRA
>    a) Já tenho a regra: (escreva)
>    b) Me sugere 5 regras pro meu nicho (recomendado se estiver em dúvida)
>
> 2. EPISÓDIO OU SÉRIE
>    a) Episódio único
>    b) Série de __ partes (recomendado: 3 partes)
>
> 3. VISUAL AUTOMÁTICO — Vou programar em Three.js no estilo Roblox clássico, com avatares originais em blocos. Pode pular o item 3. Só diga outro estilo se quiser trocar.
>
> 4. VOZ DO NARRADOR: Qual gênero e idade aparente você prefere?

**Você:**

> 1b, 2b, 4 voz calma, 5 cria pra mim com uma avó, 6a, 7 100 s TikTok, 8d

**Agente:**

> Aqui vão 5 regras pro seu canal de culinária:
> 1. Nessa cidade, é proibido usar sal.
> 2. Nessa cidade, toda comida queimada vira ouro.
> 3. ...

E segue: pesquisa, roteiro em blocos, geração e texto de publicação.

Quer ver um roteiro pronto? Veja os 3 exemplos completos em [references/exemplos.md](references/exemplos.md).

## Avisos

- **Música:** música comercial embutida no vídeo pode levar reivindicação de Content ID no YouTube (vídeo mutado ou receita indo para o dono da música). Veja [references/musica.md](references/musica.md).
- **Vozes:** a skill nunca clona nem imita a voz de pessoas reais.
- **Custos:** gerar voz e execução de código pode ser pago ou gastar limites do seu plano. O agente deve avisar antes.
- **Originalidade:** use outros vídeos da trend só como referência de formato. Crie suas regras, histórias e personagens.

## Créditos

Criado por **Vitor Menoli**: [vitormenoli.com](https://vitormenoli.com/)

## Licença

[MIT](LICENSE). Use, modifique e compartilhe à vontade, mantendo o aviso de licença.
