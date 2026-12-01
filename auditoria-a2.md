# Auditoria A2 — Rota Motores

## Escopo e situação

Preparei a versão local a partir de 30 de novembro de 2026, usando `concessionaria-site` como base. Preservei as oito páginas e decidi não publicar, criar repositório remoto ou enviar ao Classroom nesta etapa. Vou organizar `Projeto_A2` para o envio.

**Resultado atual (1 de dezembro de 2026):** conferi a interface e os fluxos locais e integrei o vídeo que gerei, testando avanço e retorno pela rolagem no computador e em simulação de celular. Organizei os ciclos abaixo para preservar o histórico das etapas anteriores e registrei a integração do MP4 e as evidências nos ciclos adicionais.

## Ambientes e evidências

- A1: fiz capturas do endereço `http://127.0.0.1:8000/`, antes das alterações.
- A2: servidor HTTP local apontando para `concessionaria-site/site`, usando `127.0.0.1:8001` durante os testes.
- Navegador de verificação: navegador integrado, em computador e simulação responsiva.
- Computador: viewport de 1280 × 720, área de conteúdo com 1265px quando há barra de rolagem.
- Celular: viewport de 390 × 844, área de conteúdo com 375px quando há barra de rolagem.
- Evidências: `evidencias/a1/` e `evidencias/a2/`. O login também foi capturado nos dois tamanhos. A1 tem capturas de sete páginas públicas/login e Home móvel; a gestão da A1 não foi capturada.
- Registros complementares: `evidencias/a2/responsividade.json` e `evidencias/a2/verificacao-estatica.json`.

Capturas de página inteira podem não representar todos os instantes de uma seção sticky. Também conferi a Hero em captura de viewport e em rolagem real.

## Ciclo 1 — comunicação e aplicação visual

| O que observei | O que ajustei | Como conferi novamente |
| --- | --- | --- |
| A apresentação herdada repetia uma imagem de showroom ao fundo e apresentava promessas de laudo, garantia e procedência sem comprovação no projeto. | Criei uma Hero própria, orientei a comunicação para comparação e planejamento, removi as promessas gerais e revisei os quatro textos de exemplo. | Revisei a Home e a ficha no navegador e conferi a substituição da descrição antiga exata ao ler um registro existente. |
| O inventário documental da A1 listava sete páginas, mas havia também `login.html`. | Registrei as oito páginas no briefing da A2 e preservei todas. | Conferi os oito arquivos HTML na verificação estática. |
| As páginas precisavam de imagens distintas. | Gerei oito imagens com IA, apliquei uma por página e produzi os dois frames separadamente. | Conferi os oito WebP, os dois JPEG e as referências por página. |
| A identidade precisava de maior unidade. | Apliquei DS6 à composição editorial e DS4 aos componentes, com Hero escura, páginas claras, Inter, azul da A1 e raios consistentes. | Naveguei e fiz capturas das oito páginas em computador e celular. |
| O nome da marca no rodapé escuro herdava a cor escura do CSS base. | Defini uma regra específica para a marca no rodapé. | Conferi visualmente a cor `rgb(244,245,238)` sobre o fundo `rgb(23,33,31)`. |
| O navegador manteve recursos da etapa anterior em cache. | Identifiquei as versões nos links do CSS A2 e nos imports locais de módulos. | Recarreguei e confirmei a cor corrigida do rodapé e a nova descrição do veículo. |

Os textos de exemplo já armazenados são adaptados apenas quando coincidem exatamente com os textos originais da A1. A leitura não regrava o banco e não substitui descrições personalizadas.

## Ciclo 2 — navegação, catálogo, ficha e simulação

| Teste que executei | Resultado que observei |
| --- | --- |
| Abri as páginas e verifiquei os links locais/âncoras. | Nenhum caminho local ou âncora ausente no verificador estático. |
| Busquei `zz-a2-sem-resultados` no estoque. | Zero resultados, estado vazio e ação para limpar os filtros. |
| Limpei a busca e selecionei a categoria SUV. | Um resultado: Jeep Renegade Sport. |
| Abri a ficha pelo resultado. | Nome, preço e dados correspondentes ao veículo selecionado. |
| Abri `veiculo.html?id=999999`. | Estado de veículo não encontrado com retorno ao estoque. |
| Usei “Simular este veículo” a partir do Jeep. | Seleção do ID 2 e preço de R$ 98.500,00 transferidos ao simulador. |
| Calculei com entrada de R$ 100,00 e prazo de 48 meses. | Parcela exibida de R$ 2.884,33 e detalhamento da estimativa, com aviso acadêmico. |
| Informei uma entrada igual ao preço do veículo. | Mensagem orientando que a entrada não pode ser igual ou superior ao preço. |
| Verifiquei erros e avisos do console no percurso final. | Nenhum erro ou aviso retornado no histórico consultado do navegador. |

Preservei o motor e a taxa fictícia de 1,49% ao mês. O teste é de funcionamento da simulação acadêmica, não de condições comerciais reais.

## Ciclo 3 — contato e gestão

| Teste que executei | Resultado que observei |
| --- | --- |
| Preenchi o contato com nome, e-mail e mensagem fictícios. | Prévia na própria página, mantendo aviso de que a mensagem não foi enviada. |
| Tentei abrir a gestão sem sessão. | Redirecionamento para o login demonstrativo. |
| Informei uma senha incorreta. | Erro exibido e possibilidade de tentar novamente. |
| Entrei com os dados demonstrativos. | Painel de gestão acessível. |
| Cadastrei um registro temporário sem foto. | Registro aparece na listagem. |
| Recarreguei e editei o nome. | Cadastro persiste e alteração aparece na listagem. |
| Excluí pelo diálogo de confirmação. | Registro temporário removido, preservando os quatro registros originais. |
| Selecionei `imagem-estoque.webp` como foto de outro registro temporário. | Prévia com imagem WebP carregada. |
| Salvei o cadastro com foto e recarreguei. | Foto mantida no registro, com origem `data:image/webp;base64`. |
| Editei o nome mantendo a foto. | Alteração salva e imagem preservada. |
| Removi a foto e salvei. | Registro volta à imagem padrão da categoria. |
| Excluí o registro temporário com foto. | Registro removido; dados de teste limpos. |
| Saí da gestão. | Retorno ao login; nova navegação pública sem sessão. |

Minha primeira tentativa automatizada de selecionar o arquivo foi interrompida antes de eu confirmar o resultado. Retomei essa etapa separadamente, sem presumir que o cadastro havia sido concluído. Ajustei o controle de seleção para permitir acesso pelo teclado e separei o input do elemento que dispara seu clique. Depois, confirmei seleção, prévia, persistência, edição e remoção.

Ajustei os rótulos de salvar para distinguir cadastro de edição. Mantive a autenticação demonstrativa no navegador e não usei dados pessoais reais nos cadastros.

## Ciclo 4 — responsividade e acabamento

- Percorri as oito páginas em computador e na simulação de celular, incluindo login e gestão.
- Nos testes finais das páginas públicas e da gestão em 390 × 844, conferi que a largura de rolagem coincidiu com a largura disponível de 375px; não houve rolagem horizontal indevida. Também conferi o login, com larguras iguais.
- Abri e fechei o menu móvel e conferi os acessos às páginas.
- Na gestão, a tabela se reorganiza em registros verticais; o cabeçalho de tabela preservado para acessibilidade fica visualmente oculto, não representando um vazamento de conteúdo.
- Conferi que textos, botões e campos permaneceram disponíveis nos tamanhos testados.
- Imagens da introdução carregaram nas páginas internas; imagens inferiores da Home usam carregamento sob demanda.
- Incluí o link para pular ao conteúdo e o foco visível. Avisos de formulário usam regiões de status/alerta.
- Contemplei a preferência por movimento reduzido no CSS e no controlador, mas não alterei a configuração do sistema para testar essa preferência.

Minha verificação cobre o navegador e os tamanhos registrados. Não equivale a auditoria completa de acessibilidade, teste em todos os navegadores ou uso em aparelho físico.

## Hero e parallax — registro anterior à chegada do MP4

Testei o controle da prévia por rolagem: o progresso passou de `0.000` para aproximadamente `0.769` na descida e retornou para aproximadamente `0.385` na subida. A opacidade do frame final acompanhou esses valores. O texto e as ações permaneceram legíveis no computador e no celular.

**Naquela etapa, ainda não aprovei o requisito final do guia:** eu não havia gerado o MP4 nem testado o controlador com o arquivo real. Mantive `videoUrl` como `null` para não requisitar um arquivo inexistente. A conta do Runway que consultei não permitia gerar vídeo no plano conectado.

Registrei os dois frames e o prompt preparado em `video-a2.md`. Planejei um novo ciclo após gerar o MP4, incluindo descida, subida, inversão no meio do percurso, continuidade visual, carregamento e desempenho.

## Verificação estática final

Registrei em JSON o resultado do verificador dessa etapa:

- 8 páginas HTML.
- 8 imagens novas de páginas.
- 2 frames adicionais.
- 16 arquivos/trechos de JavaScript verificados quanto à sintaxe.
- Nenhum ID duplicado, referência local/âncora ausente ou página sem a imagem nova correspondente.
- MP4 ausente, conforme pendência registrada.

## Prompts de correção relevantes

Registrei abaixo os prompts de correção que usei durante a implementação. Eles documentam meu processo e não representam, por si só, resultados de teste:

1. “Aplicar composição editorial do DS6 e componentes do DS4, mantendo Inter e azul da A1, com Hero cinematográfica escura.”
2. “Revisar textos de todas as páginas para benefícios reais do fluxo; retirar promessas de garantia, laudo e procedência sem comprovação.”
3. “Conferir contraste do nome da marca no rodapé escuro e definir uma cor clara específica.”
4. “Separar o input de arquivo do elemento que dispara seu clique e disponibilizar seleção por teclado; repetir a verificação de foto sem presumir o resultado da tentativa interrompida.”
5. “Distinguir o texto do botão e a mensagem de sucesso entre cadastro e edição.”
6. “Manter o estado do vídeo como pendente; preparar o controle por rolagem sem apresentar uma transição de imagens como vídeo gerado.”

## Conclusão da primeira versão, antes da chegada do MP4

Na primeira versão, deixei o site local preparado para meus refinamentos, com os fluxos testados acima e as mídias documentadas. Naquele momento, eu ainda precisava:

- Gerar o MP4 com os dois frames e validar a sequência controlada pela rolagem nos dois sentidos.
- Revisar a versão final após meus refinamentos.
- Preparar a pasta `Projeto_A2` para o envio.
- Criar GitHub público novo e deploy novo no Render quando eu decidir publicar; testar a versão publicada, inclusive em janela anônima.
- Preencher integrantes e links em `entrega-a2.md` e anexá-lo ao Classroom.

Decidi deixar a publicação e o envio para uma etapa posterior aos refinamentos locais.

## Atualização de 1 de dezembro de 2026 — imagens do catálogo

Gerei quatro novas imagens com ImageGen integrado para Toyota Corolla GLi prata, Jeep Renegade Sport grafite, Fiat Argo Drive branco e Fiat Strada Endurance vermelha. Usei os originais da A1 como referências visuais, revisei as saídas e as salvei em `site/assets/images/{corolla,renegade,argo,strada}-a2.webp`, com 1586 × 992 pixels.

Substituí as referências padrão nos dados iniciais e nas alternativas da Home e do estoque. Ficha e gestão utilizam a mesma origem de dados. A leitura de registros antigos reconhece os oito caminhos anteriores em JPG/SVG e apresenta os novos WebP sem restaurar o catálogo ou regravar registros. Preservei as fotos próprias e os caminhos personalizados e atualizei a identificação de versão dos recursos locais para evitar módulos antigos em cache.

Nesta atualização, realizei as seguintes verificações:

- Inspeção visual das quatro imagens geradas, incluindo cores, composição e enquadramento.
- Teste de leitura da camada de dados com IndexedDB simulado: oito caminhos antigos convertidos tanto na listagem quanto na consulta individual; duas fotos próprias preservadas; registros persistidos sem alteração.
- Conferência dos quatro arquivos novos e da associação distinta dos quatro veículos iniciais.
- Verificação estática das oito páginas e sintaxe de 16 arquivos/trechos JavaScript, sem problemas.
- `git diff --check` sem erros.

Os testes de navegador registrados nos ciclos anteriores pertencem à versão anterior das imagens. Nesta atualização, repeti a inspeção dos assets e as verificações estática e de compatibilidade de dados. Os prompts efetivamente enviados e os créditos das referências estão atualizados em `imagens-a2.md` e na página Sobre.

## Ciclo adicional de 1 de dezembro de 2026 — vídeo real na Hero

**Resultado: integração concluída e rolagem do vídeo confirmada nos dois sentidos.** Este ciclo substitui a pendência de geração/integração do MP4 descrita no histórico anterior.

1. Salvei o vídeo que gerei em `assets/video.mp4`, com vídeo H.264 de 1920 × 1080, 24 fps e aproximadamente oito segundos. A cópia `site/assets/hero-video.mp4` tem o mesmo SHA-256 do arquivo que gerei.
2. Criei `site/assets/hero-video-scroll.mp4`, mantendo resolução e quadros, sem áudio, com quadros-chave a cada seis quadros e metadados no início. O original tem um quadro-chave; a versão usada tem 32. O tamanho maior da cópia prioriza busca temporal suave nos dois sentidos.
3. Inspecionei quadros do início, meio e fim e conferi a decodificação completa da cópia, sem erros reportados.
4. Ativei a configuração e conferi o carregamento por HTTP local. No navegador: duração de 7,916667s, 1920 × 1080, pronto para exibição, pausado e mudo.
5. Testei no desktop, em 1280 × 720: rolagem avançou de 2,424s para 4,847s e retornou para 2,727s. O limite final permaneceu em 7,877s. A rolagem controla o instante exibido; não há autoplay substituindo o efeito.
6. Testei no celular simulado, em 390 × 844: início em 0s; avanço para 2,418s e 4,837s; retorno para 2,418s. Largura de conteúdo e rolagem ambas de 375px, sem transbordamento horizontal.
7. Conferi a legibilidade dos textos e CTAs com o vídeo carregado. Não encontrei erros ou avisos no console consultado.

Evidências: `evidencias/a2/hero-video-testes.json`, `hero-video-integracao.json`, `hero-video-desktop.jpg`, `hero-video-desktop-rolagem.jpg`, `hero-video-mobile.jpg`, e quadros `video-inicio.jpg`, `video-meio.jpg`, `video-fim.jpg`. A documentação de origem, arquivos e prompt de referência está em `video-a2.md`.

Ainda vou concluir meus refinamentos, conferir o projeto em aparelho físico e na hospedagem final, preparar `Projeto_A2`, criar o novo GitHub/Render e enviar ao Classroom. Não publiquei o projeto nesta integração.

## Correção da Hero após relato de imagem estática

Ao acessar a porta 8001, percebi a cena da estrada sem movimento. A implementação anterior controlava `currentTime` do MP4 e apresentava resultados no navegador integrado, mas eu não observava a animação no meu navegador. Conferi a pasta servida e não atribuí o problema a uma configuração de sistema sem comprovação.

Corrigi a exibição usando **95 quadros WebP de 1280 × 720 extraídos do MP4 original**, conforme a alternativa permitida no guia. A rolagem determina o quadro desenhado em canvas pelo script clássico `hero-sequence.js`. O original permanece em `site/assets/hero-video.mp4`. Substituí o controle de busca temporal do vídeo e a dissolução entre dois frames e atualizei os identificadores de versão do CSS e do JavaScript.

O botão “Ativar animação” / “Pausar animação” torna explícito o estado. A preferência de movimento reduzido começa com a animação pausada e permite ativação voluntária. Carregamento e falha de mídia deixam de ser silenciosos.

Na correção, conferi:

- Desktop e celular simulado: quadros desenhados **0 → 29 → 58 → 29** na descida e no retorno.
- Limite final: quadro 94 carregado e desenhado.
- Botão: estado ativo → pausado → ativo confirmado.
- Celular: largura disponível e de rolagem de 375px, sem transbordamento.
- Noventa e cinco WebP verificados; sintaxe do novo script e verificação estática sem problemas.
- Nenhum erro ou aviso retornado no console consultado.

Evidências atuais em `hero-sequencia-testes.json` e nas capturas `hero-sequencia-*.jpg`, dentro de `evidencias/a2/`. As evidências do controle direto do MP4 são históricas. Mantive a revisão local e não alterei configurações do sistema.
