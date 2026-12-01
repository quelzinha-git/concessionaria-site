# Rota Motores — versão local da A2

## Abrir para refinamento

Os arquivos do site estão em `site/`. A implementação mantém HTML, CSS e JavaScript, sem etapa de build.

Em um terminal aberto nesta pasta (`concessionaria-site`):

```powershell
python -m http.server 8001 --bind 127.0.0.1 --directory site
```

Abrir `http://127.0.0.1:8001/`. Se houver um servidor nessa porta, usar outra e alterar a URL. O endereço é local e não publica o projeto. Para parar o servidor, usar Ctrl+C no terminal.

O armazenamento é específico da origem do navegador: outra porta, outro navegador ou janela privada têm um catálogo local separado. Não usar dados pessoais reais na demonstração. O login existente é demonstrativo; não representa autenticação de produção.

## Arquivos da A2

- `briefing-a2.md`: briefing revisado, escopo e critérios.
- `conteudo-a2.md`: conteúdo refinado das oito páginas.
- `imagens-a2.md`: quatorze prompts efetivamente usados, caminhos e finalidades.
- `video-a2.md`: origem do MP4, prompt de referência, integração e testes do vídeo.
- `system-a2.md`: análise e decisões das seis referências de Design System.
- `design-system-a2.md`: arquivo com o nome solicitado no guia, remetendo ao detalhamento.
- `auditoria-a2.md`: testes executados, correções e limites da verificação.
- `entrega-a2.md`: rascunho para o envio posterior.
- `evidencias/a1/`: capturas do servidor original informado pelo usuário.
- `evidencias/a2/`: capturas da nova interface em computador e simulação de celular.

## Onde refinar

- Estilos específicos da A2: `site/css/a2.css`, carregado após o CSS da base.
- Home e seções: `site/index.html`.
- Controle da Hero: `site/js/hero-sequence.js`.
- Configuração da sequência: atributos `data-frame-count` e `data-frame-base` em `site/index.html`.
- Vídeo original: `site/assets/hero-video.mp4`.
- Quadros do vídeo usados na rolagem: `site/assets/hero-frames/`.
- Oito imagens novas: `site/assets/a2/`.
- Dois frames: `site/assets/frame-inicial.jpg` e `site/assets/frame-final.jpg`.

## Pendências para a avaliação

O vídeo fornecido pelo usuário foi integrado à Hero, com avanço e retorno controlados pela rolagem e sem áudio. O original está em `site/assets/hero-video.mp4`; a interface utiliza 95 quadros extraídos do MP4 em `site/assets/hero-frames/`, controlados por `site/js/hero-sequence.js`. O efeito foi conferido em computador e simulação de celular; recomenda-se repetir a conferência no dispositivo físico e na hospedagem final. O cadastro com foto, a prévia, a persistência, a edição, a remoção da imagem e a exclusão do registro temporário foram conferidos no navegador.

Não foram criados repositório público, deploy ou envio ao Classroom. Conforme solicitado, o trabalho foi feito na pasta atual; a cópia `Projeto_A2` ficará para o envio. O código e as publicações remotas da A1 não foram alterados.

Atualização de 1 de dezembro de 2026: as quatro imagens dos veículos padrão foram substituídas por versões de IA em `site/assets/images/*-a2.webp`, com compatibilidade para registros já salvos. Os prompts estão em `imagens-a2.md`.

Após a correção da Hero, abrir `http://127.0.0.1:8001/?hero=frames-2` ou recarregar com Ctrl+F5 para evitar a versão antiga em cache. Se aparecer “Ativar animação”, usar esse botão antes de rolar. O controle respeita a preferência do navegador por movimento reduzido e permite ativação explícita.
