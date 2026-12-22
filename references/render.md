# Onde renderizar: no computador ou na nuvem

O render abre a cena num navegador escondido, tira uma foto de cada quadro e junta tudo com o FFmpeg. Um vídeo de 110 s a 30 fps tem 3.300 quadros. O tempo depende da cena, da placa de vídeo e do processador.

## O que muda entre os dois

| | No computador da pessoa | Na nuvem |
|---|---|---|
| Velocidade | Boa com placa dedicada, desde que o navegador use a placa | Em geral sem placa: tudo no processador |
| Computador durante o render | Fica mais lento | Livre |
| Custo | Só energia | Pode gastar limite ou créditos do plano |
| Risco | Desligar ou suspender interrompe | A sessão pode expirar; salve por partes |
| Precisa de | Node.js, Chromium do Playwright, FFmpeg | Um agente com ambiente que execute código |

Recomende o computador quando houver placa dedicada e a pessoa não for usar a máquina. Recomende a nuvem quando o computador for fraco ou estiver ocupado. Se só um dos dois existir, diga isso e não ofereça o outro.

## 1. Estimativa inicial (na entrevista)

```bash
node scripts/estimar-render.mjs --segundos 110
```

Rodado no computador da pessoa, o script lê o processador, a memória e a placa de vídeo e mostra as duas opções. Rodado na nuvem, ele só enxerga a máquina da nuvem: nesse caso, pergunte a placa e o processador e use a tabela.

| Máquina | Segundos por quadro, em 1 janela |
|---|---|
| Placa dedicada (GeForce, Radeon RX, Arc, Apple M) | 0,08 a 0,3 |
| Vídeo integrado (Intel UHD/Iris, Radeon Vega) | 0,15 a 0,6 |
| Só processador, inclusive a nuvem comum | 0,3 a 1,2 |

**Tempo = quadros × segundos por quadro ÷ janelas em paralelo.** Use 1 janela para cada 2 threads do processador, até 4, com 2 GB de memória livre para cada uma.

São faixas largas de propósito: sombra, luz e quantidade de objetos pesam mais que a máquina. Apresente como estimativa inicial, nunca como promessa.

Medidas reais de episódios "Nessa cidade" em 1080×1920, com sombras, só dos quadros:

| Máquina | Episódio | Janelas | Segundos por quadro | Tempo |
|---|---|---|---|---|
| Core i5-9400F + GeForce RTX 3060 | 3.535 quadros | 1 | 0,09 | 5,5 min |
| Core i5-9400F + GeForce RTX 3060 | 3.667 quadros | 1 | 0,11 | 6,6 min |
| Servidor na nuvem, 4 threads, sem placa | 3.842 quadros | 1 | 0,34 | 22 min (calculado por amostra) |
| Servidor na nuvem, 4 threads, sem placa | 3.842 quadros | 4 | 0,43 em cada | 7 min (calculado por amostra) |

A montagem do MP4 vem depois e leva de 1 a 2 min.

## 2. Estimativa medida (depois da prévia aprovada)

1. Escolha 60 quadros espalhados pelo episódio, incluindo os mais cheios.
2. Renderize os 60 em cada lugar disponível, com o mesmo código do render final (render, foto e gravação do quadro). Descarte o primeiro, que é mais lento.
3. Divida o tempo pelos quadros e passe para o script:

```bash
node scripts/estimar-render.mjs --segundos 110 --amostra-pc 0.12 --amostra-nuvem 0.34
```

4. Mostre assim e espere a escolha:

```
Prévia aprovada. Onde eu renderizo o episódio (3.300 quadros)?
a) No seu computador (sua placa, seu processador): cerca de __ min
b) Na nuvem: cerca de __ min, sem ocupar o seu computador
Recomendo a __, porque __.
```

Some de 1 a 2 min para a montagem do áudio e do MP4.

## Confira se o navegador usa a placa

Um navegador escondido pode ignorar a placa e desenhar tudo no processador. Antes de medir, leia o nome do renderizador:

```js
const gl = renderer.getContext();
const info = gl.getExtension('WEBGL_debug_renderer_info');
console.log(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
```

Se aparecer `SwiftShader` ou `Basic Render`, a placa não está sendo usada. No Windows, abra o Chromium com `--use-angle=d3d11 --ignore-gpu-blocklist` e confira de novo. Se continuar igual, estime como "só processador".

## Durante o render

- Divida em blocos de uns 300 quadros e pule os que já existem. Se cair, continua de onde parou.
- Informe o progresso e o tempo restante a cada bloco.
- No computador, use prioridade baixa e avise para não deixar a máquina suspender.
