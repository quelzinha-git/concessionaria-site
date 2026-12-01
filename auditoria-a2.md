# Auditoria A2 — Rota Motores

## Escopo e situação

Versão local preparada em 30 de novembro de 2026, a partir de `concessionaria-site`, conforme confirmação do usuário. As oito páginas foram preservadas. Não houve publicação, criação de repositório remoto ou envio ao Classroom. A pasta `Projeto_A2` será organizada pelo usuário para o envio.

**Resultado atual (1 de dezembro de 2026):** interface e fluxos locais verificados; vídeo fornecido pelo usuário integrado e testado com avanço e retorno pela rolagem no computador e em simulação de celular. Os ciclos abaixo preservam o histórico das etapas anteriores. A integração do MP4 e suas evidências estão no ciclo adicional ao final.

## Ambientes e evidências

- A1: capturas do endereço indicado pelo usuário, `http://127.0.0.1:8000/`, antes das alterações.
- A2: servidor HTTP local apontando para `concessionaria-site/site`, usando `127.0.0.1:8001` durante os testes.
- Navegador de verificação: navegador integrado, em computador e simulação responsiva.
- Computador: viewport de 1280 × 720, área de conteúdo com 1265px quando há barra de rolagem.
- Celular: viewport de 390 × 844, área de conteúdo com 375px quando há barra de rolagem.
- Evidências: `evidencias/a1/` e `evidencias/a2/`. O login também foi capturado nos dois tamanhos. A1 tem capturas de sete páginas públicas/login e Home móvel; a gestão da A1 não foi capturada.
- Registros complementares: `evidencias/a2/responsividade.json` e `evidencias/a2/verificacao-estatica.json`.

Capturas de página inteira podem não representar todos os instantes de uma seção sticky. A Hero foi conferida também em captura de viewport e em rolagem real.

## Ciclo 1 — comunicação e aplicação visual

| Observação | Correção | Nova verificação |
| --- | --- | --- |
| A apresentação herdada repetia uma imagem de showroom ao fundo e apresentava promessas de laudo, garantia e procedência sem comprovação no projeto. | Hero própria, comunicação orientada a comparação e planejamento, remoção das promessas gerais e revisão dos quatro textos de exemplo. | Home e ficha revisadas no navegador. Descrição antiga exata foi substituída pela nova ao ler um registro existente. |
| O inventário documental da A1 listava sete páginas, mas havia também `login.html`. | Briefing da A2 registra oito páginas e preserva todas. | Oito arquivos HTML presentes na verificação estática. |
| As páginas precisavam de imagens distintas. | Oito imagens geradas com IA, aplicadas uma por página; dois frames produzidos separadamente. | Oito WebP e dois JPEG presentes; referências por página conferidas. |
| A identidade precisava de maior unidade. | Aplicação de DS6 para composição editorial e DS4 para componentes; Hero escura, páginas claras, Inter, azul da A1 e raios consistentes. | Navegação e capturas nas oito páginas em computador e celular. |
| O nome da marca no rodapé escuro herdava a cor escura do CSS base. | Regra específica para a marca no rodapé. | Cor computada `rgb(244,245,238)` sobre fundo `rgb(23,33,31)`, com leitura visual conferida. |
| O navegador manteve recursos da etapa anterior em cache. | Identificação de versão nos links do CSS A2 e imports locais de módulos. | Recarregamento confirmou a cor corrigida do rodapé e a nova descrição do veículo. |

Os textos de exemplo já armazenados são adaptados apenas quando coincidem exatamente com os textos originais da A1. A leitura não regrava o banco e não substitui descrições personalizadas.

## Ciclo 2 — navegação, catálogo, ficha e simulação

| Teste executado | Resultado observado |
| --- | --- |
| Abrir as páginas e verificar os links locais/âncoras. | Nenhum caminho local ou âncora ausente no verificador estático. |
| Buscar `zz-a2-sem-resultados` no estoque. | Zero resultados, estado vazio e ação para limpar os filtros. |
| Limpar busca e selecionar categoria SUV. | Um resultado: Jeep Renegade Sport. |
| Abrir a ficha pelo resultado. | Nome, preço e dados correspondentes ao veículo selecionado. |
| Abrir `veiculo.html?id=999999`. | Estado de veículo não encontrado com retorno ao estoque. |
| Usar “Simular este veículo” a partir do Jeep. | Seleção do ID 2 e preço de R$ 98.500,00 transferidos ao simulador. |
| Calcular com entrada de R$ 100,00 e prazo de 48 meses. | Parcela exibida de R$ 2.884,33 e detalhamento da estimativa, com aviso acadêmico. |
| Informar entrada igual ao preço do veículo. | Mensagem orientando que a entrada não pode ser igual ou superior ao preço. |
| Verificar erros e avisos do console no percurso final. | Nenhum erro ou aviso retornado no histórico consultado do navegador. |

O motor e a taxa fictícia de 1,49% ao mês foram preservados. O teste é de funcionamento da simulação acadêmica, não de condições comerciais reais.

## Ciclo 3 — contato e gestão

| Teste executado | Resultado observado |
| --- | --- |
| Preencher contato com nome, e-mail e mensagem fictícios. | Prévia na própria página, mantendo aviso de que a mensagem não foi enviada. |
| Tentar abrir gestão sem sessão. | Redirecionamento para o login demonstrativo. |
| Informar senha incorreta. | Erro exibido e possibilidade de tentar novamente. |
| Entrar com os dados demonstrativos. | Painel de gestão acessível. |
| Cadastrar um registro temporário sem foto. | Registro aparece na listagem. |
| Recarregar e editar o nome. | Cadastro persiste e alteração aparece na listagem. |
| Excluir pelo diálogo de confirmação. | Registro temporário removido, preservando os quatro registros originais. |
| Selecionar `imagem-estoque.webp` como foto de outro registro temporário. | Prévia com imagem WebP carregada. |
| Salvar cadastro com foto e recarregar. | Foto mantida no registro, com origem `data:image/webp;base64`. |
| Editar nome mantendo a foto. | Alteração salva e imagem preservada. |
| Remover a foto e salvar. | Registro volta à imagem padrão da categoria. |
| Excluir o registro temporário com foto. | Registro removido; dados de teste limpos. |
| Sair da gestão. | Retorno ao login; nova navegação pública sem sessão. |

A primeira tentativa automatizada de seleção de arquivo foi interrompida antes da confirmação do resultado. A etapa foi retomada separadamente; não se presumiu um cadastro concluído. O controle de seleção foi ajustado para ficar acessível por teclado e o input foi separado do elemento que dispara seu clique. A seleção, prévia, persistência, edição e remoção foram então confirmadas.

Os rótulos de salvar agora distinguem cadastro de edição. A autenticação continua demonstrativa no navegador. Nenhum cadastro com dados pessoais reais foi usado.

## Ciclo 4 — responsividade e acabamento

- Oito páginas percorridas em computador e na simulação de celular, incluindo login e gestão.
- Nos registros finais das páginas públicas e da gestão em 390 × 844, a largura de rolagem coincidiu com a largura disponível de 375px; não houve rolagem horizontal indevida. O login também foi conferido, com larguras iguais.
- O menu móvel abriu e fechou, apresentando os acessos às páginas.
- Na gestão, a tabela se reorganiza em registros verticais; o cabeçalho de tabela preservado para acessibilidade fica visualmente oculto, não representando um vazamento de conteúdo.
- Textos, botões e campos permaneceram disponíveis nos tamanhos conferidos.
- Imagens da introdução carregaram nas páginas internas; imagens inferiores da Home usam carregamento sob demanda.
- Link para pular ao conteúdo e foco visível foram incluídos. Avisos de formulário usam regiões de status/alerta.
- A preferência por movimento reduzido é contemplada no CSS e controlador, mas não foi executado um teste de configuração de sistema nessa preferência.

Esta verificação cobre o navegador e os tamanhos registrados. Não equivale a auditoria completa de acessibilidade, teste em todos os navegadores ou uso em aparelho físico.

## Hero e parallax — registro anterior à chegada do MP4

Foi testado o controle da prévia por rolagem: o progresso passou de `0.000` para aproximadamente `0.769` na descida e retornou para aproximadamente `0.385` na subida. A opacidade do frame final acompanhou esses valores. O texto e as ações permaneceram legíveis no computador e no celular.

**Não aprovado como requisito final do guia:** não há MP4 gerado. O código que associa rolagem ao instante do vídeo existe, mas ainda não foi testado com o arquivo real. O `videoUrl` permanece `null`, evitando solicitar um arquivo inexistente. A geração depende de ferramenta/conta com vídeo habilitado; a conta do Runway consultada não oferecia essa capacidade no plano conectado.

Consultar `video-a2.md` para os dois frames, o prompt preparado e a ativação do vídeo. Após gerar o MP4, executar e registrar novo ciclo com descida, subida, inversão no meio do percurso, continuidade visual, carregamento e desempenho.

## Verificação estática final

Resultado do verificador registrado em JSON:

- 8 páginas HTML.
- 8 imagens novas de páginas.
- 2 frames adicionais.
- 16 arquivos/trechos de JavaScript verificados quanto à sintaxe.
- Nenhum ID duplicado, referência local/âncora ausente ou página sem a imagem nova correspondente.
- MP4 ausente, conforme pendência registrada.

## Prompts de correção relevantes

As orientações abaixo descrevem os pedidos de ajuste usados durante a implementação; não são resultados de teste por si só:

1. “Aplicar composição editorial do DS6 e componentes do DS4, mantendo Inter e azul da A1, com Hero cinematográfica escura.”
2. “Revisar textos de todas as páginas para benefícios reais do fluxo; retirar promessas de garantia, laudo e procedência sem comprovação.”
3. “Conferir contraste do nome da marca no rodapé escuro e definir uma cor clara específica.”
4. “Separar o input de arquivo do elemento que dispara seu clique e disponibilizar seleção por teclado; repetir a verificação de foto sem presumir o resultado da tentativa interrompida.”
5. “Distinguir o texto do botão e a mensagem de sucesso entre cadastro e edição.”
6. “Manter o estado do vídeo como pendente; preparar o controle por rolagem sem apresentar uma transição de imagens como vídeo gerado.”

## Conclusão da primeira versão, antes da chegada do MP4

O site local está pronto para o refinamento do usuário, com os fluxos testados acima e documentação das mídias. A avaliação completa ainda depende de:

- Gerar o MP4 com os dois frames e validar a sequência controlada pela rolagem nos dois sentidos.
- Revisar a versão final após os refinamentos do usuário.
- Preparar a pasta `Projeto_A2` para o envio.
- Criar GitHub público novo e deploy novo no Render quando o usuário decidir publicar; testar a versão publicada, inclusive em janela anônima.
- Preencher integrantes e links em `entrega-a2.md` e anexá-lo ao Classroom.

Publicação e envio não foram executados por instrução expressa do usuário, não por falha do site local.

## Atualização de 1 de dezembro de 2026 — imagens do catálogo

A pedido do usuário, foram geradas quatro novas imagens com ImageGen integrado para Toyota Corolla GLi prata, Jeep Renegade Sport grafite, Fiat Argo Drive branco e Fiat Strada Endurance vermelha. Os originais da A1 foram utilizados como referências visuais. As saídas foram revisadas e salvas em `site/assets/images/{corolla,renegade,argo,strada}-a2.webp`, com 1586 × 992 pixels.

As referências padrão foram substituídas nos dados iniciais e nas alternativas da Home e do estoque. Ficha e gestão utilizam a mesma origem de dados. A leitura de registros antigos reconhece os oito caminhos anteriores em JPG/SVG e apresenta os novos WebP sem restaurar o catálogo ou regravar registros. Fotos enviadas pelo usuário e caminhos próprios permanecem intactos. Os recursos locais receberam nova identificação de versão para evitar uso dos módulos anteriores em cache.

Verificações executadas nesta atualização:

- Inspeção visual das quatro imagens geradas, incluindo cores, composição e enquadramento.
- Teste de leitura da camada de dados com IndexedDB simulado: oito caminhos antigos convertidos tanto na listagem quanto na consulta individual; duas fotos próprias preservadas; registros persistidos sem alteração.
- Conferência dos quatro arquivos novos e da associação distinta dos quatro veículos iniciais.
- Verificação estática das oito páginas e sintaxe de 16 arquivos/trechos JavaScript, sem problemas.
- `git diff --check` sem erros.

Os testes de navegador registrados nos ciclos anteriores pertencem à versão anterior das imagens. Nesta atualização foram repetidas a inspeção dos assets e as verificações estática e de compatibilidade de dados. Os prompts efetivamente enviados e os créditos das referências estão atualizados em `imagens-a2.md` e na página Sobre.

## Ciclo adicional de 1 de dezembro de 2026 — vídeo real na Hero

**Resultado: integração concluída e rolagem do vídeo confirmada nos dois sentidos.** Este ciclo substitui a pendência de geração/integração do MP4 descrita no histórico anterior.

1. Arquivo recebido em `assets/video.mp4`, com vídeo H.264 de 1920 × 1080, 24 fps e aproximadamente oito segundos. A cópia `site/assets/hero-video.mp4` tem o mesmo SHA-256 do recebido.
2. Criada `site/assets/hero-video-scroll.mp4`, mantendo resolução e quadros, sem áudio, com quadros-chave a cada seis quadros e metadados no início. O original tem um quadro-chave; a versão usada tem 32. O tamanho maior da cópia prioriza busca temporal suave nos dois sentidos.
3. Inspeção de quadros extraídos do início, meio e fim; decodificação completa da cópia sem erros reportados.
4. Configuração ativada e carregamento conferido por HTTP local. No navegador: duração de 7,916667s, 1920 × 1080, pronto para exibição, pausado e mudo.
5. Desktop, 1280 × 720: rolagem avançou de 2,424s para 4,847s e retornou para 2,727s. O limite final permaneceu em 7,877s. A rolagem controla o instante exibido; não há autoplay substituindo o efeito.
6. Celular simulado, 390 × 844: início em 0s; avanço para 2,418s e 4,837s; retorno para 2,418s. Largura de conteúdo e rolagem ambas de 375px, sem transbordamento horizontal.
7. Textos e CTAs legíveis nas capturas, com o vídeo carregado. Não foram retornados erros ou avisos no console consultado.

Evidências: `evidencias/a2/hero-video-testes.json`, `hero-video-integracao.json`, `hero-video-desktop.jpg`, `hero-video-desktop-rolagem.jpg`, `hero-video-mobile.jpg`, e quadros `video-inicio.jpg`, `video-meio.jpg`, `video-fim.jpg`. A documentação de origem, arquivos e prompt de referência está em `video-a2.md`.

Permanecem para a finalização pelo usuário: refinamentos desejados, conferência em aparelho físico e na hospedagem final, preparação de `Projeto_A2`, novo GitHub/Render e envio ao Classroom. Nenhuma publicação foi realizada nesta integração.

## Correção da Hero após relato de imagem estática

O usuário confirmou que usava a porta 8001 e via a cena da estrada sem movimento. A implementação anterior controlava `currentTime` do MP4 e apresentou resultados no navegador integrado, mas o usuário não observou a animação no seu navegador. Não foi atribuído o relato à pasta errada ou a uma configuração de sistema sem comprovação.

A correção utiliza **95 quadros WebP de 1280 × 720 extraídos do MP4 original**, conforme a alternativa permitida no guia. A rolagem determina o quadro desenhado em canvas pelo script clássico `hero-sequence.js`. O original permanece em `site/assets/hero-video.mp4`. Foram substituídos o controle de busca temporal do vídeo e a alternativa de dissolução entre dois frames; CSS e JavaScript usam novos identificadores de versão.

O botão “Ativar animação” / “Pausar animação” torna explícito o estado. A preferência de movimento reduzido começa com a animação pausada e permite ativação voluntária. Carregamento e falha de mídia deixam de ser silenciosos.

Verificações da correção:

- Desktop e celular simulado: quadros desenhados **0 → 29 → 58 → 29** na descida e no retorno.
- Limite final: quadro 94 carregado e desenhado.
- Botão: estado ativo → pausado → ativo confirmado.
- Celular: largura disponível e de rolagem de 375px, sem transbordamento.
- Noventa e cinco WebP verificados; sintaxe do novo script e verificação estática sem problemas.
- Nenhum erro ou aviso retornado no console consultado.

Evidências atuais em `hero-sequencia-testes.json` e nas capturas `hero-sequencia-*.jpg`, dentro de `evidencias/a2/`. As evidências do controle direto do MP4 são históricas. A revisão continua local e nenhuma configuração do sistema do usuário foi alterada.
