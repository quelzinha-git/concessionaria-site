# Vídeo A2 — Rota Motores

## Situação real

**Pendente de geração. Não existe `site/assets/hero-video.mp4` nesta entrega local.**

Os dois frames foram gerados com IA e salvos no projeto. A conexão ao Runway foi confirmada, mas a conta conectada estava no plano gratuito, sem modelos de vídeo habilitados. Não foi iniciada uma geração, não houve compra e nenhum vídeo foi simulado como resultado de IA.

A prévia atual da Hero faz uma transição entre os dois frames conforme a rolagem. Essa prévia serve ao refinamento local e **não comprova o requisito do guia de controlar a sequência visual de um vídeo**. O controlador para o MP4 está preparado, mas sua execução com um vídeo real ainda precisa ser testada.

## Narrativa e referências prontas

- **Frame inicial:** `site/assets/frame-inicial.jpg` — sedã prata parado junto a uma estrada no sertão, ao amanhecer, em vista frontal de três quartos.
- **Frame final:** `site/assets/frame-final.jpg` — o mesmo sedã e cenário após uma aproximação suave de câmera.
- **Protagonista:** sedã prata genérico; manter carroceria, rodas, faróis, proporções e cor.
- **Continuidade:** preservar estrada, horizonte, vegetação, direção da luz e atmosfera.
- **Duração pretendida:** aproximadamente 8 segundos.
- **Formato pretendido:** MP4 horizontal, 16:9, preferencialmente 1080p, sem áudio na interface.
- **Arquivo de saída previsto:** `site/assets/hero-video.mp4`.
- **Ferramenta usada para os frames:** ImageGen integrado. Prompts efetivamente usados em `imagens-a2.md`.
- **Ferramenta do vídeo:** a definir entre uma conta habilitada no Runway ou outra ferramenta compatível com dois frames, como o exemplo do guia.

## Prompt preparado para o vídeo — ainda não executado

```text
Create one continuous cinematic 8-second automotive shot using the provided first and last frames. The same silver midsize sedan remains completely stationary at the paved scenic turnout beside the winding road in the Brazilian semiarid countryside at dawn. The camera makes a slow, smooth dolly-in with a very slight movement to the right, moving naturally from the exact opening composition toward the final reference composition. Preserve the sedan body shape, five-spoke wheels, headlight design, silver paint, glass, scale, reflections and spatial relationship to the road. Keep the landscape, horizon, caatinga vegetation and warm sunrise continuous and stable. Subtle natural changes in reflections and light only. Maintain usable darker negative space to the left for website copy. Photorealistic, refined and calm, 16:9. No cuts, abrupt acceleration, car transformation, wheel deformation, added people, text, logos or watermarks. No audio.
```

Após gerar, registrar aqui a ferramenta realmente utilizada, a data, o prompt efetivamente enviado (incluindo ajustes), a duração verificada, o arquivo selecionado e o resultado da revisão. O texto acima é uma proposta, não um registro de geração concluída.

## Integração preparada

1. Gerar o vídeo utilizando **ambos** os frames acima.
2. Revisar o MP4 inteiro: movimento perceptível e suave, identidade do protagonista, continuidade e ausência de deformações.
3. Salvar o arquivo aprovado em `site/assets/hero-video.mp4`.
4. Em `site/js/hero-config.mjs`, substituir `videoUrl: null` por `videoUrl: '../assets/hero-video.mp4'`.
5. Recarregar a Home. O controlador em `hero-a2.mjs` vincula o progresso da rolagem ao `currentTime`; o vídeo permanece pausado e sem áudio. Não usa autoplay como substituto da rolagem.
6. Testar descida, subida, inversão no meio do percurso e redimensionamento em computador e celular. Ajustar codificação ou optar por frames extraídos do MP4 se a busca temporal não for suave no dispositivo alvo.
7. Manter o MP4 original em `assets/`, mesmo que a implementação final use uma sequência extraída dele.
8. Atualizar este documento e `auditoria-a2.md` apenas com os resultados observados.

O carregamento atual não solicita um MP4 inexistente. Se o vídeo configurado falhar, os frames permanecem como alternativa visual. A preferência do sistema por movimento reduzido é respeitada.
