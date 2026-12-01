# Vídeo A2 — Rota Motores

## Situação atual — 1 de dezembro de 2026

**Gerei o vídeo e o integrei por uma sequência de quadros extraídos do MP4, controlada pela rolagem.** Mantive o projeto apenas local, sem publicação.

Preparei um prompt para o Google Flow, gerei o vídeo e salvei o resultado em `assets/video.mp4`, na raiz do projeto. Preservei esse arquivo e fiz uma cópia sem alteração para `site/assets/hero-video.mp4`; conferi que os hashes SHA-256 coincidem. Na primeira integração, usei uma cópia MP4 derivada (`site/assets/hero-video-scroll.mp4`). Ao perceber que a imagem permanecia estática no meu navegador, substituí a exibição por quadros reais extraídos do vídeo, em `site/assets/hero-frames/`. Mantive o MP4 original preservado.

## Arquivos e características verificadas

| Item | Arquivo | Características |
| --- | --- | --- |
| Arquivo que gerei | `assets/video.mp4` | 6.938.811 bytes; MP4 com vídeo H.264 e trilha AAC. |
| Original preservado no site | `site/assets/hero-video.mp4` | Cópia idêntica ao arquivo que gerei; aproximadamente 7,93 segundos de contêiner. |
| MP4 derivado da primeira integração, não usado pela exibição atual | `site/assets/hero-video-scroll.mp4` | 12.321.683 bytes; 1920 × 1080; 24 fps; 190 quadros; cerca de 7,92 segundos; sem trilha de áudio. |
| Frame inicial de referência | `site/assets/frame-inicial.jpg` | Composição inicial do sedã prata no sertão ao amanhecer. |
| Frame final de referência | `site/assets/frame-final.jpg` | Aproximação do mesmo protagonista e cenário. |

Na cópia MP4 da primeira integração, mantive a resolução e a taxa de quadros. O arquivo usa H.264/yuv420p, 32 quadros-chave (um a cada seis quadros) e metadados no início do arquivo (`faststart`). Essa cópia ocupa mais espaço que o original por priorizar acesso rápido a instantes intermediários em vez de compressão máxima. Não alterei criativamente a cena nem fiz mudança relevante na duração.

## Narrativa e continuidade

Sedã prata estacionado junto a uma estrada sinuosa no sertão ao amanhecer. A câmera se aproxima suavemente e muda discretamente de posição, preservando o carro e a atmosfera. Extraí e inspecionei quadros do início, meio e fim, em `evidencias/a2/video-inicio.jpg`, `video-meio.jpg` e `video-fim.jpg`. Também conferi a decodificação completa dos 190 quadros da cópia de uso, sem erros reportados.

## Prompt de referência que preparei para o Google Flow

Registrei abaixo o prompt de referência que preparei para o Google Flow. Não anexei ao projeto um histórico completo da ferramenta com eventuais ajustes de prompt ou de configuração; por isso, mantenho este texto identificado como a versão de referência.

```text
Crie um vídeo cinematográfico fotorrealista de 8 segundos, em formato horizontal 16:9, usando a primeira imagem como frame inicial e a segunda como frame final.

Em uma única tomada contínua, mostre o mesmo sedã prata estacionado no mirante pavimentado ao lado de uma estrada sinuosa no sertão brasileiro ao amanhecer. O carro permanece completamente parado, com as rodas imóveis. A câmera realiza uma aproximação lenta, suave e perceptível, com um deslocamento lateral muito discreto para a direita, conectando naturalmente a composição inicial ao enquadramento final. Use velocidade constante, movimento estabilizado e perspectiva natural.

Preserve a identidade do veículo durante toda a tomada: mesma carroceria, cor prata, rodas de cinco raios, faróis, grade, vidros, retrovisores e proporções. Mantenha a estrada, as montanhas, a vegetação da caatinga e o horizonte na mesma posição espacial. Preserve a luz dourada do amanhecer vindo da direita, com reflexos realistas e sombras coerentes. O automóvel deve permanecer totalmente visível, concentrado na metade direita, mantendo a área esquerda mais escura e livre para o texto que será aplicado no site.

Atmosfera serena, elegante e acolhedora, transmitindo liberdade e expectativa por uma nova jornada. Acabamento de fotografia publicitária automotiva, com textura natural e boa definição.

Sem cortes, saltos de câmera, tremores, acelerações bruscas, deformações, mudanças no modelo do carro ou rodas girando. Não adicionar pessoas, outros veículos, placas com texto, logotipos, legendas, títulos ou marcas-d’água. Sem música, narração ou efeitos sonoros.
```

## Implementação atual — sequência de quadros

- Implementei a Hero com `site/js/hero-sequence.js`, um script clássico sem dependência de imports ES Modules.
- Configurei o script para desenhar em `#hero-sequence` um dos **95 quadros WebP reais extraídos do MP4**, com 1280 × 720 pixels e amostragem de 12 quadros por segundo. Arquivos e metadados em `site/assets/hero-frames/manifest.json`.
- O progresso da rolagem escolhe o índice de 0 a 94. Descer aumenta o índice; subir diminui. Não há reprodução automática nem transição entre apenas duas fotografias.
- Priorizei o carregamento do quadro necessário e dos vizinhos e limitei o cache do controlador a 24 imagens. A exibição não depende de o navegador buscar e decodificar instantes intermediários do MP4.
- Mantive o MP4 original em `site/assets/hero-video.mp4`, conforme o guia. Preservei a cópia derivada anterior apenas como registro da primeira implementação; a Hero não a requisita.
- Defini a configuração ativa nos atributos `data-frame-count` e `data-frame-base` da seção da Hero em `site/index.html`.
- Substituí os antigos controladores `hero-a2.mjs` e `hero-config.mjs` pelo novo script.
- Adicionei o controle “Pausar animação” / “Ativar animação” para permitir uma escolha explícita. Quando o navegador indica movimento reduzido, a animação começa pausada e pode ser ativada pelo visitante.
- Mantive o quadro inicial como alternativa visual e informei os estados de carregamento e erro. A sequência não possui áudio.
- Atualizei a identificação de versão do CSS e do script para evitar cache da implementação anterior.

## Testes anteriores usando o MP4 diretamente

Testei no computador, com viewport 1280 × 720: o instante passou de aproximadamente 2,424s para 4,847s na descida, retornou para 2,727s na subida e alcançou 7,877s no limite final. Esse pequeno recuo em relação à duração evita buscar um instante além do último quadro disponível.

Testei na simulação de celular, com viewport 390 × 844: partiu de 0s, avançou para 2,418s e 4,837s e retornou para 2,418s ao subir. O arquivo carregou em 1920 × 1080, permaneceu pausado e mudo, e não houve rolagem horizontal indevida. Não foram retornados erros ou avisos no console consultado.

Evidências: `evidencias/a2/hero-video-testes.json`, `hero-video-integracao.json`, `hero-video-desktop.jpg`, `hero-video-desktop-rolagem.jpg` e `hero-video-mobile.jpg`.

Realizei esses testes no navegador integrado e na simulação indicada. Ainda vou conferir o desempenho no aparelho físico e na hospedagem final quando decidir publicar. Vou manter o MP4 original no projeto mesmo que eu refine a implementação de exibição.

## Correção após identificar a imagem estática — 1 de dezembro de 2026

Ao acessar `http://127.0.0.1:8001/`, percebi que a cena da estrada permanecia estática. Conferi que o servidor entregava o HTML e as mídias corretos. Os testes de busca do MP4 no navegador integrado retornavam mudanças no tempo, mas não garantiam o comportamento que eu observava no meu navegador. Por isso, troquei a implementação por quadros efetivamente desenhados, alternativa prevista pelo guia.

No teste da sequência, conferi os quadros **0 → 29 → 58 → 29** ao descer e subir, tanto em computador quanto em simulação de celular. O limite final exibiu o quadro 94. O botão alternou entre os estados ativo e pausado. No celular, largura do conteúdo e de rolagem foram ambas de 375px. Não houve erro ou aviso no console consultado.

Evidências atuais: `evidencias/a2/hero-sequencia-testes.json`, `hero-sequencia-inicio.jpg`, `hero-sequencia-descida-1.jpg`, `hero-sequencia-descida-2.jpg`, `hero-sequencia-retorno.jpg` e `hero-sequencia-mobile.jpg`. Mantive as evidências anteriores do MP4 direto como histórico. Contemplei a preferência por movimento reduzido no código e testei o botão de ativação, sem modificar as configurações do sistema.
