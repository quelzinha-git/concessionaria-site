# Design System A2 — Rota Motores

Em 30 de novembro de 2026, analisei as seis referências de `DS-selecionados/`, selecionei os elementos adequados ao projeto e defini as regras para a evolução local. Organizei o detalhamento neste arquivo e usei `design-system-a2.md` para manter o nome obrigatório do guia.

## 1. Direção escolhida

Escolhi uma vitrine automotiva de composição editorial: páginas claras, imagens amplas, títulos com hierarquia forte e conteúdo funcional sem excesso de decoração. A Home começa com uma Hero escura e cinematográfica, com um sedã prata em paisagem do sertão ao nascer do sol. O contraste entre a Hero e as seções claras organiza a narrativa e preserva a leitura do catálogo.

Mantive Inter e o azul como cor de ação para preservar a continuidade da identidade anterior. A referência editorial não implica copiar uma marca de luxo nem atribuir serviços premium à concessionária fictícia.

## 2. Análise das seis referências

| Arquivo e identificação | Elementos que observei | Decisão que tomei para a Rota Motores |
| --- | --- | --- |
| `DS-selecionados/design_system1.html` — GenLabs — Web3 Finance Mastery Lab & Design System | Inter, contraste escuro, laranja/âmbar, raios amplos, componentes em formato de pílula e composição de console financeiro. | Analisei a referência, mas não adotei o tema Web3, a linguagem de dashboard ou a paleta laranja. A associação com finanças digitais não contribui para apresentar a concessionária. |
| `DS-selecionados/design_system2.html` — Swipeeely — Design System & Financial Infrastructure Platform | Manrope/Inter, verde esmeralda, seções curvas, cards, escalas tipográficas e estados interativos. | Analisei a hierarquia e o agrupamento. Não selecionei a identidade verde fintech nem os elementos de infraestrutura financeira. |
| `DS-selecionados/design_system3.html` — Gemini 3 Motion & Effects — Instagram Slides Design System | Superfícies escuras, hierarquia expressiva, `animationIn`, revelação por recorte, estados de hover e exemplos de movimento. | Usei como referência complementar para transições discretas e uma abertura escura. Evitei slides horizontais, texto recortado, faixas em movimento infinito e efeitos que disputem atenção com o carro. |
| `DS-selecionados/design_system4.html` — S Y S T E M // 0 2 | Inter, superfícies neutras, hierarquia, campos, botões, cards, estados semânticos e transições. | Escolhi como referência funcional principal para formulários, catálogo, tabela/listagem da gestão, separação de informação e estados interativos. |
| `DS-selecionados/design_system5.html` — Gemini 3 Animation Guide — Monotone V2 Design System | Inter, paleta monocromática escura, movimento de entrada, recortes, contraste e laboratório de animações. | Usei como referência complementar para o tratamento escuro da Hero e a contenção de movimento. Evitei animação infinita, lanterna, feixes de borda e ciclos de cards no fluxo principal. |
| `DS-selecionados/design_system6.html` — Premium Design System v4.0 — Editorial Luxury System | Branco, fundo quente `#F5F5F0`, texto `#1C1C1C`, cinza `#6B6B6B`, espaço em branco, títulos grandes, componentes e composição editorial. | Escolhi como referência visual principal e adotei organização por seções, contraste, respiro e protagonismo da fotografia. Mantive Inter e não adotei Playfair Display nesta versão. |

## 3. Elementos que selecionei

### Composição editorial — DS6

- Defini títulos de destaque com poucas palavras, largura controlada e espaçamento consistente.
- Organizei a separação entre seções pela alternância de branco e fundo quente, sem depender de caixas em toda a página.
- Selecionei fotografias com enquadramento intencional, mantendo o veículo como protagonista.
- Defini um ritmo entre imagem, texto curto e ação; as informações técnicas continuam disponíveis na ficha.

### Componentes funcionais — DS4

- Adotei as mesmas regras de botão, campo e foco em todas as páginas.
- Organizei os cards do catálogo em uma ordem previsível: imagem, identificação, características, preço e ação.
- Estruturei formulários com rótulos persistentes, instruções próximas do campo e mensagens de erro compreensíveis.
- Mantive a listagem da gestão utilizável no celular, sem ocultar ações essenciais.
- Identifiquei os estados de sucesso, erro e aviso também por texto, não apenas por cor.

### Movimento contido — DS3 e DS5

- Adotei estados de hover e foco suaves.
- Limitei o movimento para não alterar a legibilidade de uma palavra ou esconder conteúdo essencial.
- Implementei a Hero com mídia controlada pela rolagem; a técnica de parallax é um requisito do guia da A2, não uma funcionalidade atribuída automaticamente a esses arquivos de referência.
- Respeitei a preferência de redução de movimento e mantive uma composição estática legível quando necessário.

## 4. Tokens e regras adotados para a implementação

Organizei os nomes abaixo por função, sem exigir a renomeação dos tokens existentes no CSS da A1. Posso mapear os valores para as variáveis anteriores para preservar a compatibilidade.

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

Amostras de cor não equivalem a teste de contraste. Sobre as fotografias, usei uma sobreposição para manter a leitura e conferi diferentes instantes da mídia.

## 5. Hierarquia tipográfica

1. **Hero:** maior escala do site, quebra por palavras inteiras, largura que preserve a headline “Seu próximo capítulo começa na estrada.” A escala deve se ajustar à largura da tela.
2. **Título de página:** identificar o objetivo em uma leitura rápida e não competir com a Hero da Home.
3. **Título de seção:** organizar estoque, benefícios, simulação e informações.
4. **Título de card:** nome do veículo legível, sem truncar informações essenciais.
5. **Corpo e campos:** tamanho confortável para leitura e interação no celular.
6. **Legenda e aviso:** dimensão menor, mantendo contraste e compreensão.

Evitei espaçamento ou efeitos por letra que produzissem variação de tamanho dentro da mesma palavra. Defini uma ordem e um alinhamento consistentes para preços e características.

## 6. Aplicação por página

| Página | Aplicação que defini |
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

- Reorganizei as colunas antes de cortar conteúdo e evitei que imagens e campos impusessem largura maior que a tela.
- Mantive o acesso às páginas pela navegação móvel e a indicação do estado de abertura.
- Defini foco visível e rótulos compreensíveis para links e botões.
- Conferi os textos sobre imagens no desktop e no celular.
- Mantive as ações de cards, formulários e listas acessíveis sem depender apenas de hover.
- Mantive uma alternativa legível caso a mídia ou a animação não carregue.
- Defini descrições alternativas de acordo com a finalidade de cada imagem e alternativa vazia para cenas puramente decorativas.

## 8. Estado documental e verificação

Registrei neste documento minha análise e minhas decisões para a A2. Para distinguir as escolhas de projeto dos resultados efetivamente testados, reuni na auditoria as páginas, os tamanhos de tela, as ações, os resultados e os ajustes.

Antes do envio, vou conferir a correspondência entre os tokens do CSS, os textos visíveis, as imagens e estas decisões. Se eu alterar a fonte, a cor ou algum componente, também atualizarei a documentação.

Decidi deixar a publicação, o novo repositório e o envio ao Classroom para uma etapa posterior.
