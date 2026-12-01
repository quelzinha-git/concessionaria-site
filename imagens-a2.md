# Imagens A2 — Rota Motores

## Produção e critérios

Imagens produzidas com a ferramenta integrada ImageGen. Foram geradas oito imagens novas e distintas para as oito páginas e dois frames adicionais para a futura geração do vídeo. Os frames não substituem as imagens das páginas. Os originais PNG foram preservados no local de geração; os arquivos usados pelo site estão neste projeto.

Os prompts abaixo são os prompts efetivamente utilizados. Consideram sujeito, ação, estilo, cenário, cores e iluminação, enquadramento e atmosfera. As saídas foram revisadas visualmente quanto à composição, coerência e legibilidade de uso; imagens editoriais não representam uma loja real ou equipamentos de um veículo cadastrado.

## Mapa de aplicação

| Página | Arquivo novo | Aplicação |
| --- | --- | --- |
| Home — index.html | `site/assets/a2/imagem-home.webp` | Convite final da Home; imagem independente dos frames da Hero. |
| Estoque — estoque.html | `site/assets/a2/imagem-estoque.webp` | Imagem editorial ao lado da apresentação. |
| Detalhes — veiculo.html | `site/assets/a2/imagem-veiculo.webp` | Bloco editorial complementar abaixo da imagem do registro; não substitui a foto do veículo. |
| Financiamento — financiamento.html | `site/assets/a2/imagem-financiamento.webp` | Imagem ao lado da apresentação; utilizada adicionalmente na Home. |
| Sobre — sobre.html | `site/assets/a2/imagem-sobre.webp` | Imagem ao lado da apresentação institucional. |
| Contato — contato.html | `site/assets/a2/imagem-contato.webp` | Imagem ao lado da apresentação do formulário. |
| Login — login.html | `site/assets/a2/imagem-login.webp` | Painel visual ao lado do formulário e faixa superior no celular. |
| Gestão — admin.html | `site/assets/a2/imagem-admin.webp` | Imagem na apresentação do painel, separada dos controles. |

Oito arquivos WebP, todos com 1672 × 941 pixels. A imagem própria da Home também permanece efetivamente visível no convite final, mesmo que os frames sejam futuramente substituídos pelo vídeo.

## Frames adicionais

- `site/assets/frame-inicial.jpg`: composição inicial do sedã prata no sertão ao amanhecer.
- `site/assets/frame-final.jpg`: aproximação do mesmo protagonista e cenário, gerada usando o frame inicial como referência.
- Ambos com 1672 × 941 pixels. A conversão de PNG para JPEG não alterou a composição.
- Atualmente usados como prévia visual controlada pela rolagem. O vídeo ainda não foi gerado: consultar `video-a2.md`.

## Prompts efetivamente usados

### 1. imagem-home

- **Arquivo no projeto:** `site/assets/a2/imagem-home.webp`
- **Finalidade:** Imagem própria da Home, aplicada no convite final, independente dos frames da Hero.
- **Ferramenta:** ImageGen integrado.

```text
Use case: ads-marketing. Asset: wide cinematic website photograph, landscape 16:9. Scene: quiet paved road through the Brazilian semiarid countryside at dawn, low caatinga vegetation, distant rounded hills, warm ivory sunrise and cool charcoal shadows. Subject: a tasteful silver midsize sedan parked at a scenic turnout, rear three-quarter view on right half, no readable brand, vehicle proportionally realistic. Action: a moment of anticipation before a journey. Style: premium editorial automotive photography, realistic materials and reflections. Composition: wide horizontal, car and winding road right of center, generous dark negative space on left for HTML copy. Atmosphere: calm, freedom, possibilities, refined but accessible. No text, no watermark, no people, no collage.
```

### 2. imagem-estoque

- **Arquivo no projeto:** `site/assets/a2/imagem-estoque.webp`
- **Finalidade:** Imagem editorial da página de estoque, separada das fotos dos registros.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset: wide website photograph landscape 16:9. Subject: a small curated row of four everyday preowned vehicles: silver sedan, white compact SUV, graphite hatchback and white pickup, parked with orderly spacing. Scene: contemporary modest Brazilian car showroom with concrete floor, open glass facade and warm semiarid daylight. Action: vehicles ready to be explored. Style: editorial automotive photography, natural details. Colors: ivory, silver, charcoal, subtle blue reflections. Framing: architectural wide angle at eye level, cars clearly separated, realistic wheels. Atmosphere: choice, clarity, welcoming. No logos, text, legible license plates, watermark or collage.
```

### 3. frame-inicial

- **Arquivo no projeto:** `site/assets/frame-inicial.jpg`
- **Finalidade:** Referência inicial da futura geração do vídeo; prévia visual da Hero.
- **Ferramenta:** ImageGen integrado.

```text
Use case: ads-marketing. Asset: FIRST REFERENCE FRAME for an 8-second cinematic website hero video, landscape 16:9. Subject: a realistic silver unbranded midsize sedan with simple five-spoke wheels, tinted windows, consistent modern headlights. Scene: paved scenic turnout beside a winding asphalt road in Brazilian semiarid caatinga, distant low rounded mountains, sunrise from right. Action: car completely stationary, beginning of a gentle camera dolly-in. Style: high-end natural automotive commercial photograph. Composition: front-left three-quarter view, car entirely visible in lower right half at medium distance, wide road and dark open negative space to left for website title. Colors: charcoal shadows, warm champagne light, silver metal. Atmosphere: serene, anticipation of the road. No people, text, logos, watermark, distorted wheels or license plate lettering.
```

### 4. frame-final

- **Arquivo no projeto:** `site/assets/frame-final.jpg`
- **Finalidade:** Referência final da futura geração do vídeo, derivada do frame inicial com aproximação suave.
- **Ferramenta:** ImageGen integrado.
- **Referência de entrada:** imagem gerada para `frame-inicial.jpg`.

```text
Use case: precise-object-edit. This is the FINAL REFERENCE FRAME of the same 8-second website Hero shot. Edit the reference photograph to move the camera gently closer and a little to the right, a subtle 10 percent dolly-in ending with a slightly larger front-left three-quarter view of the SAME stationary silver sedan. Preserve exactly the sedan design, silver color, five-spoke wheels, headlights, window shape, proportions, landscape, road, sunrise, horizon and photographic style. Keep the complete car visible in right half and dark open space left for website copy. Continuous single-shot camera movement only, same time of day. Warm natural light, cinematic 16:9 landscape. No people, text, added logos or watermark.
```

### 5. veiculo

- **Arquivo no projeto:** `site/assets/a2/imagem-veiculo.webp`
- **Finalidade:** Imagem editorial complementar da ficha do veículo, sem substituir a fotografia do registro.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset type: editorial website image for a fictional Brazilian preowned vehicle dealership detail page, landscape 16:9. Primary request: a close-up of the steering wheel, tactile stitched upholstery and tasteful brushed silver interior trim of a generic modern everyday sedan, no visible brand. Subject and action: stationary interior inviting the viewer to examine materials and comfort. Scene: parked car with soft Brazilian semiarid morning light through side glass. Style: natural premium automotive editorial photography with realistic texture, no exaggerated luxury. Composition: horizontal close-up, steering wheel offset to left, detail depth on right, no dashboard lettering readable. Colors and illumination: ivory highlights, charcoal upholstery, silver trim, warm soft light. Atmosphere: calm, considered choice, comfort. No people, text, logos, watermark, collage, readable numbers, deformed steering wheel.
```

### 6. financiamento

- **Arquivo no projeto:** `site/assets/a2/imagem-financiamento.webp`
- **Finalidade:** Contextualizar planejamento da compra e simulação de parcelas.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset type: wide editorial website photograph, landscape 16:9, for the financing simulator of a fictional Brazilian car dealership. Subject: simple unbranded car keys on a warm ivory desk beside an open blank notebook, a pen and a closed neutral calculator with no readable display. Action: quiet moment of planning a vehicle purchase. Scene: contemporary modest office with a softly blurred silver car outside a glass wall. Style: realistic editorial still life, tangible paper and metal textures. Composition: wide horizontal, key and notebook arranged naturally in lower middle, restrained detail. Colors and illumination: warm ivory, silver and charcoal, soft natural morning light, no harsh glare. Atmosphere: thoughtful, clear, calm. No people, logos, text, writing, financial promises, readable numbers, watermark or collage.
```

### 7. sobre

- **Arquivo no projeto:** `site/assets/a2/imagem-sobre.webp`
- **Finalidade:** Construir identidade visual da concessionária fictícia sem alegar fotografia de estabelecimento real.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset type: landscape 16:9 editorial website photograph for the About page of a fictional car dealership in Sousa, Paraiba, Brazil. Subject: a modest contemporary single-story automotive showroom with a glass facade, light concrete, slender charcoal metal roof and two everyday silver and white vehicles parked at the entrance. Action: a welcoming quiet opening scene. Scene: Brazilian semiarid town setting, a few caatinga trees, low warm hills in the distance, clean ordinary pavement. Style: realistic architectural editorial photograph, accessible and refined, not a huge luxury complex. Composition: wide eye-level view with building and entry fully visible. Colors and illumination: ivory concrete, charcoal metal, silver cars, warm natural early morning light. Atmosphere: local, welcoming, uncomplicated. Fictional location. No people, signs, words, logos, readable license plates, watermark or collage.
```

### 8. contato

- **Arquivo no projeto:** `site/assets/a2/imagem-contato.webp`
- **Finalidade:** Apoiar a página de contato com uma cena acolhedora de atendimento.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset type: landscape 16:9 editorial website image for a fictional Brazilian automotive dealership contact page. Subject: a welcoming consultation area with one small light wood desk and two empty visitor chairs facing an empty advisor chair, a simple plant and a window with a softly blurred parked silver car outside. Action: space ready for a conversation, no people. Scene: modest contemporary showroom in a warm Brazilian semiarid setting. Style: natural interior editorial photography with realistic materials and restrained styling. Composition: horizontal at seated eye level, generous breathing room around desk. Colors and illumination: warm ivory walls, charcoal chair fabric, silver reflections, soft morning daylight with gentle shadows. Atmosphere: approachable, calm, attentive. No text, logos, screens with content, readable signage, watermarks or collage.
```

### 9. login

- **Arquivo no projeto:** `site/assets/a2/imagem-login.webp`
- **Finalidade:** Imagem discreta para contextualizar a área de acesso à gestão.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset type: landscape 16:9 editorial automotive photograph used as a quiet visual on a dealership management login page. Subject: abstract close detail of a generic silver vehicle front grille and curved bodywork, subtle metallic reflections, no badge or identifiable brand. Action: static reflection study. Scene: calm contemporary showroom with ivory walls reflected in the surface. Style: premium realistic close-up product photography, natural metal texture. Composition: horizontal macro-like detail with a repeating grille rhythm and gently curved silver edge, generous quiet areas, uncluttered. Colors and illumination: charcoal grille, silver bodywork, warm ivory reflections, broad soft natural light. Atmosphere: orderly, focused, discreet. No people, words, numbers, logos, watermark, collage or distorted repeated elements.
```

### 10. admin

- **Arquivo no projeto:** `site/assets/a2/imagem-admin.webp`
- **Finalidade:** Contextualizar o painel de gestão e a organização do estoque.
- **Ferramenta:** ImageGen integrado.

```text
Use case: photorealistic-natural. Asset type: landscape 16:9 editorial website photograph for a fictional Brazilian dealership inventory management panel. Subject: a small orderly car lot containing six everyday preowned cars of different categories, neutral silver, white and graphite, parked in two neat rows with a clear central lane. Action: inventory organized and ready for management. Scene: modest contemporary showroom yard in the Brazilian semiarid region, clean concrete pavement, a low light building, a few drought-tolerant trees. Style: realistic operational architectural photograph, refined but accessible. Composition: elevated oblique viewpoint from one floor above, wide horizontal, vehicles separate with realistic proportions and wheels. Colors and illumination: ivory, charcoal and silver, warm soft morning light. Atmosphere: clear, practical, organized. No people, readable license plates, words, logos, watermark or collage.
```

## Imagens herdadas da A1

As quatro fotografias dos veículos do catálogo foram preservadas. Elas não são contabilizadas como as novas imagens obrigatórias da A2. Os créditos e as licenças dessas fotografias permanecem em `site/sobre.html#creditos-fotos`. Fotos cadastradas pela gestão pertencem aos registros locais.

## Conferência

- [x] Oito imagens novas e distintas geradas com IA.
- [x] Uma imagem nova aplicada a cada uma das oito páginas.
- [x] Dois frames produzidos e documentados separadamente.
- [x] Arquivos finais presentes no projeto, sem dependência do diretório externo de geração.
- [x] Cenas editoriais identificadas como ilustrativas.
- [ ] Vídeo gerado a partir dos dois frames e validado na Hero.
