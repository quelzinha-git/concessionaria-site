# Briefing A2 — Rota Motores

Revisei este briefing a partir de 30 de novembro de 2026, usando `briefing.md`, `conteudo.md`, `mapa-site.md` e a base da A1 nesta pasta. Registrei aqui minhas decisões para a evolução local do projeto, sem realizar uma nova publicação.

## 1. Continuidade e escopo

Mantive a Rota Motores como uma concessionária fictícia de seminovos ambientada em Sousa, Paraíba, criada para Desenvolvimento de Aplicações Web do IFPB Campus Sousa, tema 9 — Concessionária / Loja de Automóveis. Na A2, evoluí a comunicação, a composição visual e as mídias da A1 com HTML, CSS e JavaScript.

Identifiquei `concessionaria-site/` como a base correta e decidi trabalhar nesta pasta. Vou preparar `Projeto_A2/` para o envio. Nesta fase, optei por manter tudo local, sem criar repositório remoto, deploy ou envio ao Classroom. Mantive os arquivos de briefing, conteúdo e mapa como referência da A1.

## 2. Identidade e informações conferidas

| Informação | Decisão que defini para a A2 |
| --- | --- |
| Nome | Rota Motores. |
| Segmento | Vitrine de carros seminovos com comparação, ficha técnica e simulação acadêmica de financiamento. |
| Localidade | Sousa, Paraíba, como ambientação fictícia. |
| Identidade | Preservei a marca existente e defini uma apresentação mais editorial, com imagens automotivas coerentes. |
| Dados comerciais | Veículos, preços, disponibilidade, canais e condições são demonstrativos. |
| Instagram | Mantive `@rotamotores` como referência ilustrativa, sem apresentá-la como uma conta oficial verificada. |
| E-mail | Mantive o domínio reservado `.example` para o canal de demonstração. |
| Histórico cadastral | A data de início e a situação cadastral do briefing original são dados da ambientação fictícia, não evidência de empresa real. Não uso essas informações como prova comercial. |
| Equipe | Vou manter os integrantes da A1 e conferir os nomes antes de preencher a entrega. |

## 3. Público e problema

O visitante quer encontrar um carro adequado à sua rotina, comparar preço e características e entender uma estimativa de parcelas antes de entrar em uma conversa comercial. Precisa de informações legíveis, imagens claras e um caminho previsível entre catálogo, ficha e simulação.

O responsável pela demonstração precisa manter registros e imagens no navegador e demonstrar cadastro, consulta, edição e exclusão sem perder as funcionalidades da A1.

## 4. Proposta de valor e comunicação

**Minha proposta:** aproximar o visitante de uma escolha informada, reunindo descoberta de veículos, comparação de características e exploração de cenários de pagamento em uma experiência clara.

**Conceito que escolhi para a Home:** “Seu próximo capítulo começa na estrada.” O foco é a relação entre carro, rotina e próximos planos. O catálogo continua sendo a ação principal; a simulação é um próximo passo opcional.

Quero que o visitante:

1. Perceba uma identidade consistente e entenda o que a vitrine oferece.
2. Sinta interesse em explorar as opções sem pressão ou promessas exageradas.
3. Abra o estoque, consulte uma ficha e, se desejar, simule o veículo escolhido.

Adotei português do Brasil, frases curtas, benefícios concretos, moeda brasileira, quilômetros e CTAs que descrevem a ação. Evitei afirmar aprovação de crédito, menor taxa, certificação, garantia, inspeção ou atendimento real sem suporte no projeto.

## 5. Arquitetura preservada

Conferi as sete páginas registradas no `mapa-site.md` original e identifiquei também `login.html` na base atual. Por isso, preservei os oito arquivos HTML na A2.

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

Preservei os fluxos: Home → Estoque → Ficha → Simulação; Gestão → Cadastrar → Conferir → Editar → Excluir; Contato → Prévia local. Defini que os parâmetros do veículo devem ser mantidos entre a ficha e o simulador.

## 6. Direção visual e multimídia

- Escolhi como referência principal: `DS-selecionados/design_system6.html` (Editorial Luxury), para composição, respiro, hierarquia e imagens amplas.
- Escolhi como referência funcional: `DS-selecionados/design_system4.html` (SYSTEM // 02), para componentes, campos, estados e separação de informações.
- Usei como referências complementares: `design_system3.html` e `design_system5.html`, com movimento discreto e contraste escuro na Hero.
- Produzi uma imagem nova com IA para cada uma das oito páginas e dois frames adicionais para o vídeo. Apliquei as imagens nas respectivas páginas e distingui as cenas ilustrativas das imagens de cada registro do catálogo.
- Priorizei o refinamento visual da Hero: headline, descrição curta, identidade da marca, CTA e narrativa automotiva.
- O requisito final do guia é um MP4 de aproximadamente oito segundos, sem áudio na interface, com sequência controlada pela rolagem nos dois sentidos. Um fallback ou transição entre imagens não comprova sozinho esse requisito.

Registrei os prompts e arquivos efetivamente gerados em `imagens-a2.md`. Documentei a origem e o estado do vídeo sem atribuir a uma ferramenta uma geração que não ocorreu.

## 7. Funcionalidades que preservei

1. Navegação entre as oito páginas em computador e celular.
2. Pesquisa, filtros e ordenação do estoque.
3. Abertura de ficha por ID, inclusive estado de veículo ausente.
4. Transferência do veículo selecionado para a simulação.
5. Cálculo da estimativa, validações e aviso de demonstração acadêmica.
6. Cadastro, consulta, edição, exclusão e upload/prévia de imagem.
7. Persistência de registros e imagens no IndexedDB deste navegador.
8. Acesso e saída da gestão conforme o fluxo demonstrativo existente.
9. Prévia de contato na própria página, sem prometer envio de mensagem.

O login é uma demonstração no navegador, não uma comprovação de autenticação de produção. Uso apenas credenciais demonstrativas e não incluo segredos reais no código público.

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
| Entrega local | Mantive os arquivos disponíveis para meus refinamentos; deixei a publicação e o Classroom para uma etapa posterior. |

Não considero um item aprovado apenas por estar documentado. Na auditoria, distingui o que testei, o que corrigi e o que ainda preciso concluir.
