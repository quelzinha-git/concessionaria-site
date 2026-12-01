# Imagens A2 — Rota Motores

## Produção e critérios

Imagens produzidas com a ferramenta integrada ImageGen. Foram geradas oito imagens novas e distintas para as oito páginas, quatro imagens dos veículos padrão e dois frames adicionais de referência para o vídeo. Os frames não substituem as imagens das páginas. Os originais PNG foram preservados no local de geração; os arquivos usados pelo site estão neste projeto.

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
- Referências fornecidas para a geração do vídeo; também permanecem como alternativa visual. O MP4 do usuário foi integrado em 1 de dezembro de 2026: consultar `video-a2.md`.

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

As quatro fotografias herdadas foram substituídas no catálogo por novas imagens geradas com IA em 1 de dezembro de 2026. Os arquivos originais permanecem como referências visuais, com créditos e licenças em `site/sobre.html#creditos-fotos`. Fotos enviadas pelo usuário na gestão são preservadas. As quatro imagens de veículos são adicionais às oito imagens obrigatórias das páginas e aos dois frames.

## Conferência

- [x] Oito imagens novas e distintas geradas com IA.
- [x] Uma imagem nova aplicada a cada uma das oito páginas.
- [x] Dois frames produzidos e documentados separadamente.
- [x] Arquivos finais presentes no projeto, sem dependência do diretório externo de geração.
- [x] Cenas editoriais identificadas como ilustrativas.
- [x] Vídeo fornecido pelo usuário após os frames e o prompt; integrado e validado com rolagem nos dois sentidos. Detalhes de origem e confirmação em `video-a2.md`.

## Imagens dos veículos padrão — atualização de 1 de dezembro de 2026

As quatro imagens foram produzidas com ImageGen integrado usando as fotografias herdadas como referência de aparência do veículo. Possuem 1586 × 992 pixels, foram convertidas para WebP e revisadas visualmente. Enquadramento, cenário e luz foram uniformizados. São ilustrações do catálogo acadêmico.

### Toyota Corolla GLi

- **Arquivo:** `site/assets/images/corolla-a2.webp`
- **Referência visual:** `site/assets/images/corolla.jpg` (créditos em Sobre).
- **Finalidade:** substituir a imagem padrão nos cards da Home, estoque, ficha e gestão; também ser a alternativa da categoria correspondente.
- **Ferramenta:** ImageGen integrado, com referência fotográfica.

```text
Use case: product-mockup. Asset type: standalone automotive catalog photograph for the Rota Motores academic website. Input image is a vehicle appearance reference only, not the background or composition to preserve. Create a NEW photorealistic professional catalog shot. Scene: a clean contemporary covered showroom pavilion, warm ivory plaster wall, charcoal structural accents, pale concrete floor, a narrow opening with softly blurred Brazilian semiarid vegetation. No other vehicles. Subject completely stationary. Style: refined natural editorial automotive photography, believable everyday preowned car, realistic wheels, body panels, reflections and glass. Lighting: broad soft morning daylight from the left, gentle grounded shadows, warm neutral palette. Framing: landscape 16:10, front-left three-quarter view at headlight height with a 50mm-equivalent lens, full car entirely visible with generous breathing space on every side, centered horizontally, car occupies about 70 percent of image width. No people, showroom branding, pricing, headlines, watermarks or collage. License plate plain neutral without letters or numbers. Do not turn the image into a poster or a website mockup. Vehicle: a silver metallic Toyota Corolla GLi sedan, model year 2023, consistent with the supplied Corolla reference's recognizable proportions, narrow swept headlights and large lower grille. Preserve its everyday sedan identity and silver paint; avoid sport trim, oversized wheels or aftermarket modifications.
```

### Jeep Renegade Sport

- **Arquivo:** `site/assets/images/renegade-a2.webp`
- **Referência visual:** `site/assets/images/renegade.jpg` (créditos em Sobre).
- **Finalidade:** substituir a imagem padrão nos cards da Home, estoque, ficha e gestão; também ser a alternativa da categoria correspondente.
- **Ferramenta:** ImageGen integrado, com referência fotográfica.

```text
Use case: product-mockup. Asset type: standalone automotive catalog photograph for the Rota Motores academic website. Input image is a vehicle appearance reference only, not the background or composition to preserve. Create a NEW photorealistic professional catalog shot. Scene: a clean contemporary covered showroom pavilion, warm ivory plaster wall, charcoal structural accents, pale concrete floor, a narrow opening with softly blurred Brazilian semiarid vegetation. No other vehicles. Subject completely stationary. Style: refined natural editorial automotive photography, believable everyday preowned car, realistic wheels, body panels, reflections and glass. Lighting: broad soft morning daylight from the left, gentle grounded shadows, warm neutral palette. Framing: landscape 16:10, front-left three-quarter view at headlight height with a 50mm-equivalent lens, full car entirely visible with generous breathing space on every side, centered horizontally, car occupies about 70 percent of image width. No people, showroom branding, pricing, headlines, watermarks or collage. License plate plain neutral without letters or numbers. Do not turn the image into a poster or a website mockup. Vehicle: a dark graphite gray Jeep Renegade Sport compact SUV, 2021/2022 catalog reference. Preserve the supplied reference's recognizable upright boxy proportions, round headlights and seven-slot grille. Change the pale bluish-gray paint in the reference to the advertised dark graphite gray. Normal road tires and restrained stock wheels, no off-road accessories.
```

### Fiat Argo Drive

- **Arquivo:** `site/assets/images/argo-a2.webp`
- **Referência visual:** `site/assets/images/argo.jpg` (créditos em Sobre).
- **Finalidade:** substituir a imagem padrão nos cards da Home, estoque, ficha e gestão; também ser a alternativa da categoria correspondente.
- **Ferramenta:** ImageGen integrado, com referência fotográfica.

```text
Use case: product-mockup. Asset type: standalone automotive catalog photograph for the Rota Motores academic website. Input image is a vehicle appearance reference only, not the background or composition to preserve. Create a NEW photorealistic professional catalog shot. Scene: a clean contemporary covered showroom pavilion, warm ivory plaster wall, charcoal structural accents, pale concrete floor, a narrow opening with softly blurred Brazilian semiarid vegetation. No other vehicles. Subject completely stationary. Style: refined natural editorial automotive photography, believable everyday preowned car, realistic wheels, body panels, reflections and glass. Lighting: broad soft morning daylight from the left, gentle grounded shadows, warm neutral palette. Framing: landscape 16:10, front-left three-quarter view at headlight height with a 50mm-equivalent lens, full car entirely visible with generous breathing space on every side, centered horizontally, car occupies about 70 percent of image width. No people, showroom branding, pricing, headlines, watermarks or collage. License plate plain neutral without letters or numbers. Do not turn the image into a poster or a website mockup. Vehicle: a solid white Fiat Argo Drive five-door compact hatchback, model year 2023, matching the reference's recognizable proportions, front lights and dark grille. Preserve white paint, restrained base trim and everyday stock wheels; do not add a sport body kit, roof rack or oversized alloy wheels.
```

### Fiat Strada Endurance

- **Arquivo:** `site/assets/images/strada-a2.webp`
- **Referência visual:** `site/assets/images/strada.jpg` (créditos em Sobre).
- **Finalidade:** substituir a imagem padrão nos cards da Home, estoque, ficha e gestão; também ser a alternativa da categoria correspondente.
- **Ferramenta:** ImageGen integrado, com referência fotográfica.

```text
Use case: product-mockup. Asset type: standalone automotive catalog photograph for the Rota Motores academic website. Input image is a vehicle appearance reference only, not the background or composition to preserve. Create a NEW photorealistic professional catalog shot. Scene: a clean contemporary covered showroom pavilion, warm ivory plaster wall, charcoal structural accents, pale concrete floor, a narrow opening with softly blurred Brazilian semiarid vegetation. No other vehicles. Subject completely stationary. Style: refined natural editorial automotive photography, believable everyday preowned car, realistic wheels, body panels, reflections and glass. Lighting: broad soft morning daylight from the left, gentle grounded shadows, warm neutral palette. Framing: landscape 16:10, front-left three-quarter view at headlight height with a 50mm-equivalent lens, full car entirely visible with generous breathing space on every side, centered horizontally, car occupies about 70 percent of image width. No people, showroom branding, pricing, headlines, watermarks or collage. License plate plain neutral without letters or numbers. Do not turn the image into a poster or a website mockup. Vehicle: a vivid Montecarlo red Fiat Strada Endurance compact pickup, 2022 catalog reference. Preserve the recognizable second-generation Strada shape, red body, black protective lower trim and visible pickup cargo bed. Keep ordinary Endurance-style work-truck character and stock wheels. No cargo, signage, aftermarket lift or off-road accessories.
```

A leitura dos registros armazenados no IndexedDB reconhece os caminhos padrão antigos em JPG e SVG e passa a exibir os novos WebP. Não é necessário restaurar o estoque. Fotos próprias e demais dados não são alterados.
