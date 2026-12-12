# Estilos visuais

Cada estilo tem um **prompt-base**. Para montar o prompt de uma cena, junte:

```
[prompt-base do estilo] + [ficha fixa do personagem] + [cena do bloco] + [enquadramento] + vertical 9:16
```

Os prompts-base estão em inglês porque a maioria dos geradores de imagem e vídeo responde melhor assim. A narração e as legendas continuam em português.

## Regras para todos os estilos

- **Ficha fixa do personagem.** Escreva uma vez e cole igual em todo prompt. Exemplo:
  `Theo, a 12-year-old boy, messy brown hair, big round eyes, yellow hoodie, blue jeans, red sneakers`
- **Imagem de referência.** Se o agente aceitar, use a primeira imagem aprovada de cada personagem como referência nas cenas seguintes.
- **Paleta fixa da cidade.** Defina 3 ou 4 cores (ex.: telhados vermelhos, céu laranja, ruas de pedra cinza) e repita em todo prompt.
- **Sem marcas.** Não use nomes de jogos, filmes, estúdios ou personagens conhecidos nos prompts. Descreva a estética em palavras.
- **Sem texto gerado pela IA na imagem**, exceto a placa da capa. Legendas entram na edição.
- **Enquadramentos úteis:** plano aberto da cidade (abre o vídeo), plano médio do narrador (fala), close na reação (piadas), plano detalhe (pistas).

---

## 1. Blocos (estética de jogo de blocos)

Personagens e cenários feitos de blocos e peças simples, como num jogo infantil de construção. Funciona bem para humor e público jovem.

```
Blocky 3D game aesthetic, characters with cube-shaped heads and simple cylindrical limbs, smooth plastic materials, bright saturated colors, simple flat textures, small town made of modular blocks, soft daylight, playful toy-like look, no logos, no brand names, vertical 9:16
```

Dica: peça "simple painted face" para os personagens manterem a mesma cara.

## 2. Low-poly 3D cartoon (Three.js / Blender)

Modelos 3D com poucos polígonos, cores chapadas, iluminação suave. Fácil de manter o personagem igual. Também dá para fazer de verdade com Three.js ou Blender (veja abaixo).

```
Low-poly 3D cartoon style, faceted geometric shapes, flat shading, pastel and warm colors, small cozy town with tiny houses and round trees, soft ambient light with gentle shadows, chunky cute proportions, clean minimal scene, vertical 9:16
```

**Fazendo com código (Three.js / Blender):** se o agente escreve e roda código, ele pode montar a cidade com formas simples (caixas, cones, cilindros), um personagem fixo e câmeras para cada plano, e renderizar os quadros em 1080×1920. Vantagem: o personagem é sempre o mesmo modelo. Use materiais com `flatShading` e no máximo 6 cores.

## 3. 2D flat

Ilustração vetorial chapada, sem textura, contornos simples. Leve e rápido de gerar.

```
Flat 2D vector illustration, bold simple shapes, no gradients, thick clean outlines, limited color palette of 5 colors, minimalist small town background, expressive simple characters, editorial cartoon style, vertical 9:16
```

## 4. Anime

Traço de animação japonesa, olhos grandes, céus dramáticos. Funciona muito bem para roteiros emocionantes.

```
Anime style illustration, cel shading, clean line art, expressive large eyes, soft pastel sky with dramatic clouds, detailed small town street, warm golden hour lighting, cinematic composition, original character design, vertical 9:16
```

## 5. Realista

Fotografia ou cena cinematográfica. Mais difícil manter o mesmo personagem; use sempre imagem de referência.

```
Cinematic photorealistic scene, 35mm film look, natural soft lighting, shallow depth of field, small quiet town with old houses, slightly desaturated warm tones, subtle eerie atmosphere, realistic people of fictional appearance, vertical 9:16
```

Atenção: não gere pessoas reais nem rostos parecidos com pessoas conhecidas.

## 6. Massinha / claymation

Bonecos de massinha, marcas de dedo na textura, cenários de maquete. Charmoso e muito bom para humor com avó.

```
Claymation stop-motion style, handmade plasticine characters with visible fingerprints texture, miniature diorama town, soft studio lighting, warm cozy colors, slightly imperfect handcrafted look, shallow depth of field like a miniature set, vertical 9:16
```

## 7. Pixel art

Visual de videogame antigo. Bom para regras com cara de "jogo".

```
Pixel art, 16-bit retro game style, limited color palette, crisp pixels, no anti-aliasing, small town with tiled houses and trees, side view or top-down view, charming simple character sprites, vertical 9:16
```

## 8. Outro estilo

Se a pessoa pedir outro estilo, monte o prompt-base com estas 6 partes:

1. Técnica (ex.: aquarela, papel recortado, giz de cera).
2. Forma dos personagens (proporções, olhos, contorno).
3. Paleta (3 a 5 cores).
4. Cenário da cidade.
5. Luz e clima (dia, entardecer, levemente sinistro).
6. `vertical 9:16`.

---

## Capa (1º frame)

A capa mostra a regra escrita numa placa. Prompt-base (troque o texto e o estilo):

```
[prompt-base do estilo], a wooden sign at the entrance of a small town that reads "É PROIBIDO MENTIR" in big bold letters, centered composition, town in the background, clear readable text, vertical 9:16
```

Se o gerador errar as letras, gere a placa em branco e escreva o texto na edição.

## Cena de exemplo montada

```
Low-poly 3D cartoon style, faceted geometric shapes, flat shading, pastel and warm colors, small cozy town with tiny houses and round trees, soft ambient light with gentle shadows, chunky cute proportions, clean minimal scene. Theo, a 12-year-old boy, messy brown hair, big round eyes, yellow hoodie, blue jeans, red sneakers. Theo stands in the town square looking worried at a big bronze bell, the town guard watches him from behind. Medium shot. Vertical 9:16.
```
