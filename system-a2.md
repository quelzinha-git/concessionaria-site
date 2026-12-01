# Design System A2 — Rota Motores

Revisão em 30 de novembro de 2026. Documento solicitado pelo usuário, com análise das seis referências fornecidas em `DS-selecionados/`, seleção dos elementos adequados e regras para a evolução local. `design-system-a2.md` identifica este documento para manter o nome obrigatório do guia.

## 1. Direção escolhida

Uma vitrine automotiva de composição editorial: páginas claras, imagens amplas, títulos com hierarquia forte e conteúdo funcional sem excesso de decoração. A Home começa com uma Hero escura e cinematográfica, com um sedã prata em paisagem do sertão ao nascer do sol. O contraste entre a Hero e as seções claras organiza a narrativa e preserva a leitura do catálogo.

A fonte permanece Inter e o azul continua como cor de ação, preservando a continuidade da identidade anterior. A referência editorial não implica copiar uma marca de luxo nem atribuir serviços premium à concessionária fictícia.

## 2. Análise das seis referências

| Arquivo e identificação | Elementos observados | Decisão para Rota Motores |
| --- | --- | --- |
| `DS-selecionados/design_system1.html` — GenLabs — Web3 Finance Mastery Lab & Design System | Inter, contraste escuro, laranja/âmbar, raios amplos, componentes em formato de pílula e composição de console financeiro. | Referência analisada, sem adoção do tema Web3, linguagem de dashboard ou paleta laranja. A associação com finanças digitais não contribui para apresentar a concessionária. |
| `DS-selecionados/design_system2.html` — Swipeeely — Design System & Financial Infrastructure Platform | Manrope/Inter, verde esmeralda, seções curvas, cards, escalas tipográficas e estados interativos. | Referência analisada para comparação de hierarquia e agrupamento. A identidade verde fintech e os elementos de infraestrutura financeira não foram selecionados. |
| `DS-selecionados/design_system3.html` — Gemini 3 Motion & Effects — Instagram Slides Design System | Superfícies escuras, hierarquia expressiva, `animationIn`, revelação por recorte, estados de hover e exemplos de movimento. | Referência complementar para transições discretas e leitura de uma abertura escura. Não transportar slides horizontais, texto recortado, faixas em movimento infinito ou efeitos que disputem atenção com o carro. |
| `DS-selecionados/design_system4.html` — S Y S T E M // 0 2 | Inter, superfícies neutras, hierarquia, campos, botões, cards, estados semânticos e transições. | Referência funcional principal para formulários, catálogo, tabela/listagem da gestão, separação de informação e estados interativos. |
| `DS-selecionados/design_system5.html` — Gemini 3 Animation Guide — Monotone V2 Design System | Inter, paleta monocromática escura, movimento de entrada, recortes, contraste e laboratório de animações. | Referência complementar para tratamento escuro da Hero e contenção de movimento. Não adotar animação infinita, lanterna, feixes de borda ou ciclos de cards no fluxo principal. |
| `DS-selecionados/design_system6.html` — Premium Design System v4.0 — Editorial Luxury System | Branco, fundo quente `#F5F5F0`, texto `#1C1C1C`, cinza `#6B6B6B`, espaço em branco, títulos grandes, componentes e composição editorial. | Referência visual principal. Adotar organização por seções, contraste, respiro e protagonismo da fotografia. Manter Inter; a Playfair Display da referência não é adotada nesta versão. |

## 3. O que foi selecionado e como utilizar

### Composição editorial — DS6

- Títulos de destaque com poucas palavras, largura controlada e espaçamento consistente.
- Separação entre seções pela alternância de branco e fundo quente, sem depender de caixas em toda a página.
- Fotografias com enquadramento intencional, mantendo o veículo como protagonista.
- Ritmo entre imagem, texto curto e ação; as informações técnicas continuam disponíveis na ficha.

### Componentes funcionais — DS4

- Mesmas regras de botão, campo e foco em todas as páginas.
- Cards do catálogo com ordem previsível: imagem, identificação, características, preço e ação.
- Formulários com rótulos persistentes, instruções próximas do campo e mensagens de erro compreensíveis.
- Listagem da gestão que continua utilizável no celular, sem ocultar ações essenciais.
- Estados de sucesso, erro e aviso identificados também por texto, não apenas por cor.

### Movimento contido — DS3 e DS5

- Estados de hover e foco suaves.
- Movimento sem alterar a legibilidade de uma palavra ou esconder conteúdo essencial.
- Hero com mídia controlada pela rolagem; a técnica de parallax é um requisito do guia da A2, não uma funcionalidade atribuída automaticamente a esses arquivos de referência.
- Respeitar a preferência de redução de movimento e manter uma composição estática legível quando necessário.

## 4. Tokens e regras adotados para a implementação

Os nomes abaixo descrevem funções, não impõem uma renomeação dos tokens já existentes no CSS da A1. A implementação pode mapear os valores para as variáveis anteriores, preservando compatibilidade.

| Função | Valor/diretriz | Origem/adaptação |
| --- | --- | --- |
| Fundo principal | `#FFFFFF` | DS6 e DS4. |
| Fundo alternado | `#F5F5F0` | DS6. |
| Texto principal | `#1C1C1C` | DS6. |
| Texto secundário | `#626462` | Adaptação do neutro do DS6 para o fundo escolhido. |
| Bordas claras | `#DEDED7` | DS6, adaptado ao canvas quente. |
| Hero e superfícies escuras | `#18201C` na Hero e `#17211F` no rodapé | DS3/DS5, ajustados à fotografia do sertão. |
| Ação principal | `#0071E3` | Continuidade da A1. |
| Acento fotográfico | `#E0CFAB` | Tom champagne nos destaques da Hero, acompanhando a luz da imagem; sem substituir o azul das ações nas páginas claras. |
| Família tipográfica | Inter, com fallback para `system-ui, sans-serif` | Continuidade da A1 e DS4/DS6. |
| Peso do texto | 400–500 | Leitura contínua e rótulos. |
| Peso dos títulos | 600–700 | Hierarquia clara sem misturar fontes. |
| Largura do conteúdo | Centralizada e limitada | Respiro editorial; margens menores no celular. |
| Imagens | `object-fit` e posição definidos por composição | Preservar o protagonista nos recortes. |
| Bordas e raios | Cards 16px, imagens 12px e botões 7px | DS4; consistência por família. |
| Movimento de interface | Curto e discreto; sem animação contínua desnecessária | Seleção dos DS3/DS5. |

Amostras de cor não equivalem a teste de contraste. Sobre fotografias, utilizar uma sobreposição suficiente para manter a leitura e conferir diferentes instantes da mídia.

## 5. Hierarquia tipográfica

1. **Hero:** maior escala do site, quebra por palavras inteiras, largura que preserve a headline “Seu próximo capítulo começa na estrada.” A escala deve se ajustar à largura da tela.
2. **Título de página:** identificar o objetivo em uma leitura rápida e não competir com a Hero da Home.
3. **Título de seção:** organizar estoque, benefícios, simulação e informações.
4. **Título de card:** nome do veículo legível, sem truncar informações essenciais.
5. **Corpo e campos:** tamanho confortável para leitura e interação no celular.
6. **Legenda e aviso:** dimensão menor, mantendo contraste e compreensão.

Não aplicar espaçamento ou efeitos por letra que produzam variação de tamanho dentro da mesma palavra. Valores de preço e características devem ter ordem e alinhamento consistentes.

## 6. Aplicação por página

| Página | Elementos a aplicar |
| --- | --- |
| Home | Hero cinematográfica escura, headline e CTA claros; seções editoriais claras; cards de veículos e convite à simulação. |
| Estoque | Introdução curta, imagem própria, filtros agrupados e cards consistentes. |
| Detalhes | Foto e preço em destaque, ficha técnica organizada, descrição e ação de simulação sem ambiguidades. |
| Financiamento | Imagem própria; formulário legível; resultado com hierarquia entre parcela, saldo e totais; aviso acadêmico próximo. |
| Sobre | Composição editorial com imagem, proposta e contexto acadêmico; créditos de mídia acessíveis. |
| Contato | Imagem de atendimento, formulário de prévia e canais marcados como ilustrativos. |
| Login | Imagem própria com contraste controlado; formulário compacto e finalidade clara. |
| Gestão | Imagem própria sem interferir no trabalho; ações e estados previsíveis; boa leitura dos registros em telas pequenas. |

## 7. Responsividade e acessibilidade

- Colunas devem se reorganizar antes de cortar conteúdo; imagens e campos não podem impor largura maior que a tela.
- A navegação móvel deve manter acesso às páginas e indicar seu estado de abertura.
- Links e botões precisam de foco visível e rótulo compreensível.
- Textos sobre imagens devem ser conferidos no desktop e no celular.
- Cards, formulários e listas devem manter suas ações acessíveis sem depender apenas de hover.
- A experiência continua legível caso mídia ou animação não carregue.
- Descrições alternativas devem corresponder à finalidade da imagem; cenas decorativas podem ter alternativa vazia.

## 8. Estado documental e verificação

Este documento registra a análise e as decisões escolhidas para a A2. Ele não certifica que todos os elementos já foram aplicados ou que passaram por testes. A comprovação deve ser registrada na auditoria com páginas, tamanhos de tela, ações realizadas, resultados e ajustes.

Antes do envio, conferir a correspondência entre os tokens efetivos do CSS, os textos visíveis, as imagens utilizadas e estas decisões. Caso a implementação adote outra escolha de fonte, cor ou componente, atualizar a documentação em conjunto.

Publicação, repositório novo e envio ao Classroom permanecem fora desta fase por instrução do usuário.
