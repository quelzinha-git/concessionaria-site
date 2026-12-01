# Briefing A2 — Rota Motores

Revisão em 30 de novembro de 2026. Base: `briefing.md`, `conteudo.md`, `mapa-site.md` e projeto da A1 nesta pasta. Este documento registra as decisões da evolução local; não representa uma nova publicação.

## 1. Continuidade e escopo

A Rota Motores permanece uma concessionária fictícia de seminovos ambientada em Sousa, Paraíba, criada para Desenvolvimento de Aplicações Web do IFPB Campus Sousa, tema 9 — Concessionária / Loja de Automóveis. A A2 evolui a comunicação, a composição visual e as mídias da base da A1 com HTML, CSS e JavaScript.

O usuário identificou `concessionaria-site/` como a base correta e autorizou o trabalho nesta pasta. A pasta `Projeto_A2/` será preparada por ele para o envio. Nenhum repositório, deploy ou envio ao Classroom deve ser criado nesta fase. Os arquivos originais de briefing, conteúdo e mapa são mantidos como referência da A1.

## 2. Identidade e informações conferidas

| Informação | Decisão para a A2 |
| --- | --- |
| Nome | Rota Motores. |
| Segmento | Vitrine de carros seminovos com comparação, ficha técnica e simulação acadêmica de financiamento. |
| Localidade | Sousa, Paraíba, como ambientação fictícia. |
| Identidade | Preservar a marca existente, com apresentação mais editorial e imagens automotivas coerentes. |
| Dados comerciais | Veículos, preços, disponibilidade, canais e condições são demonstrativos. |
| Instagram | `@rotamotores` permanece uma referência ilustrativa; não afirmar ser uma conta oficial verificada. |
| E-mail | Manter o domínio reservado `.example` para o canal de demonstração. |
| Histórico cadastral | A data de início e a situação cadastral do briefing original são dados da ambientação fictícia, não evidência de empresa real. Não usá-las como prova comercial. |
| Equipe | Manter os integrantes da A1. Os nomes devem ser conferidos pelo usuário antes de preencher a entrega. |

## 3. Público e problema

O visitante quer encontrar um carro adequado à sua rotina, comparar preço e características e entender uma estimativa de parcelas antes de entrar em uma conversa comercial. Precisa de informações legíveis, imagens claras e um caminho previsível entre catálogo, ficha e simulação.

O responsável pela demonstração precisa manter registros e imagens no navegador e demonstrar cadastro, consulta, edição e exclusão sem perder as funcionalidades da A1.

## 4. Proposta de valor e comunicação

**Proposta:** aproximar o visitante de uma escolha informada, reunindo descoberta de veículos, comparação de características e exploração de cenários de pagamento em uma experiência clara.

**Conceito da Home:** “Seu próximo capítulo começa na estrada.” O foco é a relação entre carro, rotina e próximos planos. O catálogo continua sendo a ação principal; a simulação é um próximo passo opcional.

O visitante deve:

1. Perceber uma identidade consistente e entender o que a vitrine oferece.
2. Sentir interesse em explorar as opções sem pressão ou promessas exageradas.
3. Abrir o estoque, consultar uma ficha e, se desejar, simular o veículo escolhido.

Regras de texto: português do Brasil; frases curtas; benefícios concretos; moeda brasileira e quilômetros; CTAs que descrevem a ação. Não afirmar aprovação de crédito, menor taxa, certificação, garantia, inspeção ou atendimento real sem suporte no projeto.

## 5. Arquitetura preservada

O `mapa-site.md` original registra sete páginas. A base atual também inclui `login.html`; a A2 considera e preserva os oito arquivos HTML.

| Página | Finalidade | Ação principal |
| --- | --- | --- |
| `site/index.html` | Apresentar proposta de valor, Hero e destaques. | Explorar estoque. |
| `site/estoque.html` | Pesquisar, filtrar e ordenar veículos. | Ver detalhes. |
| `site/veiculo.html?id=...` | Consultar imagem, preço, descrição e ficha técnica de um registro. | Simular este veículo. |
| `site/financiamento.html?id=...` | Explorar entrada, prazo e estimativa de pagamento. | Calcular parcelas. |
| `site/sobre.html` | Explicar a Rota Motores e o caráter acadêmico. | Explorar estoque. |
| `site/contato.html` | Demonstrar o preenchimento e a prévia de uma mensagem. | Visualizar mensagem. |
| `site/login.html` | Acessar a demonstração da gestão. | Entrar na gestão. |
| `site/admin.html` | Gerenciar registros e imagens locais. | Novo veículo / Salvar veículo. |

Fluxos preservados: Home → Estoque → Ficha → Simulação; Gestão → Cadastrar → Conferir → Editar → Excluir; Contato → Prévia local. Nenhum parâmetro de veículo deve se perder entre ficha e simulador.

## 6. Direção visual e multimídia

- Referência principal: `DS-selecionados/design_system6.html` (Editorial Luxury), para composição, respiro, hierarquia e imagens amplas.
- Referência funcional: `DS-selecionados/design_system4.html` (SYSTEM // 02), para componentes, campos, estados e separação de informações.
- Referências complementares: `design_system3.html` e `design_system5.html`, com movimento discreto e contraste escuro na Hero.
- Produzir uma imagem nova de IA para cada uma das oito páginas e dois frames adicionais para o vídeo. As imagens devem aparecer nas respectivas páginas; fotos de catálogo não devem ser confundidas com cenas ilustrativas geradas.
- A Hero recebe maior esforço visual: headline, descrição curta, identidade da marca, CTA e narrativa automotiva.
- O requisito final do guia é um MP4 de aproximadamente oito segundos, sem áudio na interface, com sequência controlada pela rolagem nos dois sentidos. Um fallback ou transição entre imagens não comprova sozinho esse requisito.

Os prompts e arquivos efetivamente gerados são registrados em `imagens-a2.md`. A origem e o estado do vídeo devem ser descritos sem atribuir a uma ferramenta uma geração que não ocorreu.

## 7. Funcionalidades que devem continuar funcionando

1. Navegação entre as oito páginas em computador e celular.
2. Pesquisa, filtros e ordenação do estoque.
3. Abertura de ficha por ID, inclusive estado de veículo ausente.
4. Transferência do veículo selecionado para a simulação.
5. Cálculo da estimativa, validações e aviso de demonstração acadêmica.
6. Cadastro, consulta, edição, exclusão e upload/prévia de imagem.
7. Persistência de registros e imagens no IndexedDB deste navegador.
8. Acesso e saída da gestão conforme o fluxo demonstrativo existente.
9. Prévia de contato na própria página, sem prometer envio de mensagem.

O login é uma demonstração no navegador, não uma comprovação de autenticação de produção. Não utilizar credenciais reais nem inserir segredos no código público.

## 8. Critérios de aceitação e evidências

| Critério | Evidência necessária |
| --- | --- |
| Continuidade | Oito páginas e fluxos anteriores disponíveis. |
| Comunicação | Conteúdo refinado por página em `conteudo-a2.md` e aplicado à interface. |
| Imagens | Oito imagens distintas novas, visíveis no site; prompts, caminhos e finalidades registrados. |
| Hero | CTA legível, narrativa coerente e adaptação para telas pequenas. |
| Vídeo/parallax | MP4 original e teste de avanço e retorno com a rolagem; registrar pendência caso falte o vídeo. |
| Design System | Referências reais identificadas em `system-a2.md` e `design-system-a2.md`. |
| Qualidade | Testes, falhas, correções e novos testes registrados em `auditoria-a2.md`. |
| Entrega local | Arquivos disponíveis para refinamento do usuário; publicação e Classroom pendentes por escolha dele. |

Não considerar um item aprovado apenas porque está documentado. A auditoria deve distinguir o que foi testado, o que foi corrigido e o que permanece pendente.
