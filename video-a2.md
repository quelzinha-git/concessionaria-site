# Vídeo A2 — Rota Motores

## Situação atual — 1 de dezembro de 2026

**Vídeo fornecido pelo usuário e integrado por uma sequência de quadros extraídos do MP4, controlada pela rolagem.** O projeto continua apenas local; não houve publicação.

O usuário gerou o vídeo após receber o prompt preparado para o Google Flow e colocou o resultado em `assets/video.mp4`, na raiz do projeto. O arquivo foi preservado nesse local e copiado sem alteração para `site/assets/hero-video.mp4`. Os hashes SHA-256 dos dois arquivos coincidem. A primeira integração utilizou uma cópia MP4 derivada (`site/assets/hero-video-scroll.mp4`). Após o usuário informar que a imagem permanecia estática em seu navegador, a exibição foi substituída por quadros reais extraídos do vídeo, em `site/assets/hero-frames/`. O MP4 original continua preservado.

## Arquivos e características verificadas

| Item | Arquivo | Características |
| --- | --- | --- |
| Arquivo recebido | `assets/video.mp4` | 6.938.811 bytes; MP4 com vídeo H.264 e trilha AAC. |
| Original preservado no site | `site/assets/hero-video.mp4` | Cópia idêntica ao recebido; aproximadamente 7,93 segundos de contêiner. |
| MP4 derivado da primeira integração, não usado pela exibição atual | `site/assets/hero-video-scroll.mp4` | 12.321.683 bytes; 1920 × 1080; 24 fps; 190 quadros; cerca de 7,92 segundos; sem trilha de áudio. |
| Frame inicial de referência | `site/assets/frame-inicial.jpg` | Composição inicial do sedã prata no sertão ao amanhecer. |
| Frame final de referência | `site/assets/frame-final.jpg` | Aproximação do mesmo protagonista e cenário. |

A cópia MP4 preparada na primeira integração mantém resolução e taxa de quadros, usa H.264/yuv420p, 32 quadros-chave (um a cada seis quadros) e metadados no início do arquivo (`faststart`). Ela ocupa mais espaço que o original por priorizar acesso rápido a instantes intermediários em vez de compressão máxima. Não houve alteração criativa da cena nem mudança de duração relevante.

## Narrativa e continuidade

Sedã prata estacionado junto a uma estrada sinuosa no sertão ao amanhecer. A câmera se aproxima suavemente e muda discretamente de posição, preservando o carro e a atmosfera. Foram extraídos e inspecionados quadros do início, meio e fim, em `evidencias/a2/video-inicio.jpg`, `video-meio.jpg` e `video-fim.jpg`. Também foi feita decodificação completa dos 190 quadros da cópia de uso sem erros reportados.

## Prompt de referência fornecido para o Google Flow

O texto abaixo foi preparado e enviado ao usuário antes de ele informar que gerou o vídeo. O projeto não recebeu um histórico da ferramenta para confirmar se houve ajustes no prompt ou nas configurações; por isso este registro identifica a versão fornecida, sem atribuir ao usuário alterações não informadas.

```text
Crie um vídeo cinematográfico fotorrealista de 8 segundos, em formato horizontal 16:9, usando a primeira imagem como frame inicial e a segunda como frame final.

Em uma única tomada contínua, mostre o mesmo sedã prata estacionado no mirante pavimentado ao lado de uma estrada sinuosa no sertão brasileiro ao amanhecer. O carro permanece completamente parado, com as rodas imóveis. A câmera realiza uma aproximação lenta, suave e perceptível, com um deslocamento lateral muito discreto para a direita, conectando naturalmente a composição inicial ao enquadramento final. Use velocidade constante, movimento estabilizado e perspectiva natural.

Preserve a identidade do veículo durante toda a tomada: mesma carroceria, cor prata, rodas de cinco raios, faróis, grade, vidros, retrovisores e proporções. Mantenha a estrada, as montanhas, a vegetação da caatinga e o horizonte na mesma posição espacial. Preserve a luz dourada do amanhecer vindo da direita, com reflexos realistas e sombras coerentes. O automóvel deve permanecer totalmente visível, concentrado na metade direita, mantendo a área esquerda mais escura e livre para o texto que será aplicado no site.

Atmosfera serena, elegante e acolhedora, transmitindo liberdade e expectativa por uma nova jornada. Acabamento de fotografia publicitária automotiva, com textura natural e boa definição.

Sem cortes, saltos de câmera, tremores, acelerações bruscas, deformações, mudanças no modelo do carro ou rodas girando. Não adicionar pessoas, outros veículos, placas com texto, logotipos, legendas, títulos ou marcas-d’água. Sem música, narração ou efeitos sonoros.
```

## Implementação atual — sequência de quadros

- A Hero usa `site/js/hero-sequence.js`, um script clássico sem dependência de imports ES Modules.
- O script desenha em `#hero-sequence` um dos **95 quadros WebP reais extraídos do MP4**, com 1280 × 720 pixels e amostragem de 12 quadros por segundo. Arquivos e metadados em `site/assets/hero-frames/manifest.json`.
- O progresso da rolagem escolhe o índice de 0 a 94. Descer aumenta o índice; subir diminui. Não há reprodução automática nem transição entre apenas duas fotografias.
- São carregados primeiro o quadro necessário e os vizinhos; o cache do controlador é limitado a 24 imagens. A exibição não depende de o navegador buscar e decodificar instantes intermediários do MP4.
- O MP4 original permanece em `site/assets/hero-video.mp4`, como solicitado no guia. A cópia derivada anterior fica apenas como registro da primeira implementação e não é requisitada pela Hero.
- A configuração ativa está nos atributos `data-frame-count` e `data-frame-base` da seção da Hero em `site/index.html`.
- Os antigos controladores `hero-a2.mjs` e `hero-config.mjs` foram substituídos pelo novo script.
- O controle “Pausar animação” / “Ativar animação” permite escolha explícita. Quando o navegador indica movimento reduzido, a animação começa pausada e pode ser ativada pelo visitante.
- O quadro inicial permanece como alternativa visual; estados de carregamento e erro são informados. A sequência não possui áudio.
- CSS e script têm identificação de versão atualizada para evitar cache da implementação anterior.

## Testes anteriores usando o MP4 diretamente

No computador, viewport 1280 × 720: o instante passou de aproximadamente 2,424s para 4,847s na descida, retornou para 2,727s na subida e alcançou 7,877s no limite final. Esse pequeno recuo em relação à duração evita buscar um instante além do último quadro disponível.

Na simulação de celular, viewport 390 × 844: partiu de 0s, avançou para 2,418s e 4,837s e retornou para 2,418s ao subir. O arquivo carregou em 1920 × 1080, permaneceu pausado e mudo, e não houve rolagem horizontal indevida. Não foram retornados erros ou avisos no console consultado.

Evidências: `evidencias/a2/hero-video-testes.json`, `hero-video-integracao.json`, `hero-video-desktop.jpg`, `hero-video-desktop-rolagem.jpg` e `hero-video-mobile.jpg`.

Os testes cobrem o navegador integrado e a simulação indicada. O desempenho ainda deve ser conferido no aparelho físico e na hospedagem final, quando o usuário decidir publicar. O MP4 original continuará no projeto mesmo que a implementação de exibição seja refinada.

## Correção após relato do usuário — 1 de dezembro de 2026

O usuário confirmou acesso em `http://127.0.0.1:8001/` e relatou a cena da estrada estática. O servidor entregava HTML e mídias corretos. No navegador integrado, a busca do MP4 retornava valores de tempo alterados, mas isso não foi suficiente para garantir o comportamento relatado no navegador do usuário. A implementação foi trocada por quadros efetivamente desenhados, alternativa prevista pelo guia.

No teste da sequência, os quadros exibidos foram **0 → 29 → 58 → 29** ao descer e subir, tanto em computador quanto em simulação de celular. O limite final exibiu o quadro 94. O botão alternou entre os estados ativo e pausado. No celular, largura do conteúdo e de rolagem foram ambas de 375px. Não houve erro ou aviso no console consultado.

Evidências atuais: `evidencias/a2/hero-sequencia-testes.json`, `hero-sequencia-inicio.jpg`, `hero-sequencia-descida-1.jpg`, `hero-sequencia-descida-2.jpg`, `hero-sequencia-retorno.jpg` e `hero-sequencia-mobile.jpg`. As evidências anteriores do MP4 direto permanecem como histórico, sem substituir esta correção. A preferência por movimento reduzido foi contemplada no código; o botão de ativação foi testado, mas a configuração do sistema do usuário não foi modificada.
