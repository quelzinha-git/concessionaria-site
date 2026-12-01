# Conteúdo A2 — Rota Motores

Revisão em 30 de novembro de 2026. Conteúdo editorial definido a partir de `conteudo.md` e `briefing.md`, com preservação das oito páginas atuais. Este arquivo é a referência de aplicação; resultados de verificação da interface pertencem a `auditoria-a2.md`.

## 1. Voz e limites

A voz é direta, acolhedora e informativa. A persuasão vem de clareza, imagens coerentes e benefícios relacionados ao uso do site. Os dados são demonstrativos. Não prometer aprovação de crédito, inspeção, garantia, menor preço ou atendimento efetivo sem base.

Manter rótulos em português do Brasil, preços em reais e quilometragem em km. Usar “simulação” e “estimativa” para os cálculos. Usar “visualizar mensagem” para o formulário de contato, pois ele não envia uma mensagem.

## 2. Conteúdo por página

### Home — `site/index.html`

- **Título do documento:** Rota Motores — Seu próximo capítulo começa na estrada.
- **Descrição:** Explore seminovos, compare características e simule parcelas na vitrine acadêmica da Rota Motores, ambientada em Sousa, PB.
- **Identificador:** Rota Motores · Seminovos em Sousa, PB.
- **Headline:** Seu próximo capítulo começa na estrada.
- **Texto de apoio:** Encontre um carro para a sua rotina. Compare modelos, conheça os detalhes e explore uma simulação antes de escolher.
- **CTA principal:** Explorar estoque.
- **CTA secundário:** Simular parcelas.
- **Orientação do movimento, quando disponível:** Role para explorar.

Seção de estoque:

- **Título:** Novas possibilidades para a sua rotina.
- **Apoio:** Conheça os destaques da vitrine e abra a ficha para comparar o que importa para você.
- **Link:** Ver todo o estoque.
- **Cards:** nome, ano, quilometragem, câmbio, preço e “Ver detalhes”.

Seção de benefícios:

| Título | Texto |
| --- | --- |
| Compare com clareza | Veja preço e características em um só lugar para organizar sua escolha. |
| Conheça cada detalhe | Abra a ficha do veículo e explore as informações antes do próximo passo. |
| Explore as possibilidades | Ajuste entrada e prazo para entender uma estimativa de parcelas. |

Convite final:

- **Título:** Comece pela escolha. Explore as possibilidades.
- **Texto:** Do primeiro olhar à simulação, encontre as informações que ajudam você a seguir adiante.
- **CTA:** Explorar estoque.

### Estoque — `site/estoque.html`

- **Título do documento:** Estoque de seminovos — Rota Motores.
- **Descrição:** Explore o estoque demonstrativo da Rota Motores. Pesquise modelos, filtre categorias e consulte preço e ficha técnica.
- **Identificador:** Explore o estoque.
- **Título:** Um carro para cada próximo passo.
- **Texto:** Use os filtros para encontrar opções para a sua rotina. Compare as informações e abra a ficha do modelo que chamou sua atenção.
- **Busca:** Buscar por modelo ou marca.
- **Categoria:** Todas as categorias.
- **Ordenação:** Ordenar por.
- **Ação de limpeza:** Limpar filtros.
- **CTA dos cards:** Ver detalhes.
- **Sem resultados:** Nenhum veículo encontrado.
- **Apoio do estado vazio:** Tente outra busca ou limpe os filtros para explorar o estoque.

Não apresentar o estoque como disponibilidade comercial confirmada. Imagens ilustrativas gerais da página não substituem a foto e a identificação dos registros.

### Detalhes — `site/veiculo.html?id=...`

- **Título do documento:** Detalhes do veículo — Rota Motores; pode ser atualizado com o nome do registro.
- **Descrição:** Consulte preço, características e descrição do veículo demonstrativo e leve a seleção para uma simulação.
- **Identificador:** Conheça os detalhes.
- **Título:** Nome do veículo, preenchido a partir do registro.
- **Seção:** O que você precisa saber.
- **Ficha:** Ano, quilometragem, câmbio, combustível, cor e categoria, conforme campos existentes.
- **Descrição do veículo:** Manter dados específicos do registro. Evitar inferir opcionais, condição mecânica ou benefícios não sustentados pelos campos.
- **CTA principal:** Simular este veículo.
- **CTA secundário:** Voltar ao estoque.
- **Aviso:** Veículo, imagem e valores demonstrativos para fins acadêmicos.
- **Registro ausente:** Veículo não encontrado.
- **Apoio do erro:** Este registro pode ter sido removido ou o link pode estar incorreto. Volte ao estoque para explorar outras opções.

### Financiamento — `site/financiamento.html`

- **Título do documento:** Simulador de financiamento — Rota Motores.
- **Descrição:** Ajuste entrada e prazo e explore uma estimativa acadêmica de parcelas para um veículo da vitrine.
- **Identificador:** Planeje o próximo passo.
- **Título:** Veja como a escolha cabe nos seus planos.
- **Texto:** Escolha um veículo, ajuste a entrada e compare prazos. A simulação ajuda a entender a estimativa antes de seguir adiante.
- **Seção do formulário:** Monte sua simulação.
- **Campos:** Veículo; valor do veículo; valor da entrada; prazo em meses.
- **CTA:** Calcular parcelas.
- **Resultado:** Sua estimativa, com clareza.
- **Dados do resultado:** Saldo financiado; prazo; taxa mensal; parcela estimada; total das parcelas; entrada; total estimado com entrada; juros, conforme resultados existentes.
- **Estado inicial:** Preencha os dados para visualizar a estimativa.
- **Aviso obrigatório:** Simulação acadêmica. A estimativa não constitui proposta de crédito e não inclui tarifas, impostos ou seguros.

Manter a taxa fictícia de 1,49% ao mês já adotada no projeto, com sinalização explícita de demonstração. Preservar as validações do motor existente, incluindo entrada mínima e saldo mínimo financiado. Não alterar regras de cálculo por uma decisão apenas editorial.

### Sobre — `site/sobre.html`

- **Título do documento:** Sobre a Rota Motores — Projeto acadêmico.
- **Descrição:** Conheça a proposta da Rota Motores, uma concessionária fictícia de seminovos criada como projeto acadêmico em Sousa, PB.
- **Identificador:** Conheça a Rota Motores.
- **Título:** Mais clareza para imaginar o próximo caminho.
- **Abertura:** A Rota Motores é uma concessionária fictícia de seminovos ambientada em Sousa, Paraíba. Esta vitrine foi criada para tornar a descoberta de veículos mais clara, visual e fácil de explorar.
- **Seção — Uma escolha começa com informação:** Reunimos imagens, preço e ficha técnica para que o visitante possa comparar opções e explorar uma estimativa de parcelas em seu próprio ritmo.
- **Seção — Um projeto em evolução:** Desenvolvido para a disciplina de Desenvolvimento de Aplicações Web do IFPB Campus Sousa, o projeto evolui na A2 com comunicação refinada, novas imagens e uma experiência visual mais consistente.
- **Seção — Como funciona:** Os registros e as imagens cadastrados na gestão ficam neste navegador. A simulação é acadêmica e o formulário de contato mostra uma prévia local.
- **CTA:** Explorar estoque.
- **Link secundário:** Acessar gestão.
- **Créditos de imagens:** Distinguir fotos de catálogo de terceiros, quando mantidas, e cenas geradas com IA. Preservar os créditos e licenças aplicáveis; indicar prompts e finalidades em `imagens-a2.md`.

Informações da matriz, data de início, horários e perfis pertencem à ambientação fictícia. A narrativa não deve apresentá-los como comprovação de uma empresa real.

### Contato — `site/contato.html`

- **Título do documento:** Contato e atendimento — Rota Motores.
- **Descrição:** Experimente o formulário de contato da Rota Motores e visualize uma prévia da mensagem na própria página.
- **Identificador:** Vamos conversar sobre o próximo passo.
- **Título:** Sua próxima escolha começa com uma boa conversa.
- **Texto:** Organize sua dúvida sobre um veículo ou uma simulação e veja como a mensagem ficaria. Este formulário é uma demonstração local.
- **Seção do formulário:** Prepare sua mensagem.
- **Campos:** Nome completo; e-mail; telefone; assunto; mensagem.
- **Placeholder da mensagem:** Conte qual veículo chamou sua atenção ou o que gostaria de entender melhor.
- **CTA:** Visualizar mensagem.
- **Seção dos canais:** Informações ilustrativas.
- **Rótulos:** Localidade fictícia; horário ilustrativo; e-mail demonstrativo; rede social ilustrativa.
- **Seção de resultado:** Prévia da sua mensagem.
- **Confirmação:** Sua prévia está pronta.
- **Aviso:** Esta é uma prévia local para demonstração acadêmica. A mensagem não foi enviada.

Manter `atendimento@rotamotores.example` e Sousa, Paraíba, como referências ilustrativas. Não usar “Mensagem enviada” nem criar promessa de retorno enquanto não houver envio real.

### Login — `site/login.html`

- **Título do documento:** Acesso à gestão — Rota Motores.
- **Descrição:** Acesse a demonstração local da gestão de estoque da Rota Motores.
- **Identificador:** Área de gestão.
- **Título:** O estoque começa por aqui.
- **Texto:** Acesse o painel para organizar os veículos e manter a vitrine da demonstração atualizada.
- **Campos:** Usuário; senha.
- **CTA:** Entrar na gestão.
- **Retorno:** Voltar ao site.
- **Erro:** Não foi possível entrar. Confira os dados informados e tente novamente.
- **Aviso:** Acesso demonstrativo para fins acadêmicos.

Não afirmar proteção de produção ou segurança de dados reais. A demonstração deve usar somente dados fictícios; segredos reais não pertencem ao HTML, JavaScript ou à documentação publicada.

### Gestão — `site/admin.html`

- **Título do documento:** Gestão de estoque — Rota Motores.
- **Descrição:** Gerencie os registros e as imagens da vitrine demonstrativa da Rota Motores neste navegador.
- **Identificador:** Gestão da vitrine.
- **Título:** Uma vitrine organizada começa nos detalhes.
- **Texto:** Cadastre veículos, revise as informações e atualize as imagens que ajudam o visitante a comparar as opções.
- **Aviso de armazenamento:** Os registros e as fotos ficam neste navegador.
- **CTA inicial:** Novo veículo.
- **Título do formulário novo:** Cadastrar veículo.
- **Título do formulário de edição:** Editar veículo.
- **Ação de salvar:** Salvar veículo / Salvar alterações, conforme modo atual.
- **Ação de cancelar:** Cancelar edição.
- **Ações da imagem:** Escolher foto; remover foto.
- **Ajuda de imagem:** Use JPEG, PNG ou WebP de até 5 MB.
- **Listagem:** Veículos da vitrine.
- **Ações de registro:** Ver ficha; editar; excluir.
- **Confirmação de exclusão:** Excluir este veículo? Ele será removido da vitrine deste navegador.
- **Sucesso no cadastro:** Veículo cadastrado. Confira como ele aparece na vitrine.
- **Sucesso na edição:** Alterações salvas.
- **Sucesso na exclusão:** Veículo excluído.
- **Estado vazio:** Sua vitrine está pronta para começar. Cadastre o primeiro veículo.
- **Saída:** Sair da gestão.

## 3. Conteúdo compartilhado

Navegação principal: Início; Estoque; Financiamento; Sobre; Contato. Acesso de gestão separado da ação principal de descoberta do visitante.

Rodapé:

> Rota Motores — Um próximo caminho começa com uma escolha bem informada.
>
> Projeto acadêmico · Veículos e valores demonstrativos.

Usar rótulos de erro específicos para orientar a correção do campo. Estados de carregamento devem informar a ação em curso, como “Carregando veículos...”. Texto alternativo de imagens deve descrever a cena ou o veículo sem repetir slogans. Quando a imagem é puramente decorativa e a informação já está no texto, usar alternativa vazia.

## 4. Revisão de aplicação

Antes de encerrar a auditoria: conferir se os textos acima correspondem ao comportamento final, se todos os botões levam à ação descrita e se mensagens dinâmicas não contradizem os avisos de demonstração. Qualquer alteração editorial durante a implementação deve ser refletida neste documento.

## 5. Atualização das imagens de catálogo — 1 de dezembro de 2026

Os quatro veículos padrão utilizam agora imagens ilustrativas geradas com IA, documentadas em `imagens-a2.md`. A ficha identifica essa origem; Sobre mantém os créditos das fotografias usadas como referência visual. As imagens não comprovam equipamentos ou estado de um veículo real.
