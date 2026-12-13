# Documentação técnica

## Execução
Python 3.11+ recomendado. Na raiz, execute `python -m http.server 8000` e abra http://localhost:8000/docs/. Também é possível abrir os HTML diretamente. Não há dependências de runtime.

## Arquitetura
- docs/index.html: página inicial, com os três exemplos e o filtro das 50 perguntas. Estilo, script e fonte ficam em docs/assets/.
- docs/demos/: três exemplos independentes. Cada um tem uma página HTML e uma pasta com `estilo.css`, `app.js`, `fonte/` e `fotos/`. Nenhum compartilha código com outro, para que a pasta possa ser copiada sozinha.
- Imobiliária: filtros e imóvel aberto ficam no hash do endereço.
- Indústria: as medidas ficam no hash do endereço, para o link ser compartilhado.
- Clínica: nada vai para o endereço nem para o armazenamento do navegador, porque o motivo da consulta é dado de saúde.
- docs/demos/CREDITOS.md: origem das fotos e fontes dos três exemplos.
- docs/.nojekyll: publica os arquivos como estão, sem processamento do GitHub Pages.
- templates/base.html: ponto de partida em um arquivo só.
- guias/setores.md: fonte das perguntas. README.md e docs/index.html repetem essas perguntas, e os testes acusam diferença.
- tests/: verificações estruturais via biblioteca padrão.

## Limites
As marcas são fictícias. Formulários validam localmente e não enviam dados; não são sistemas de agendamento ou cotação reais. Não há analytics, banco de dados, autenticação ou backend. Em produção, implemente validação no servidor, controles de acesso, privacidade e tratamento de erros.

## Qualidade
Execute `python -m unittest discover -s tests -v`, que confere estrutura, links, fotos e as 50 perguntas. Com Node 20 ou mais novo, `node --test tests/regras.test.mjs` confere as contas das demonstrações: capacidade, peso e horas de sol. Revise manualmente teclado, zoom, dispositivos, contraste, leitores de tela e fluxos de erro. Os testes estruturais não provam conformidade WCAG nem desempenho. Referências: https://www.w3.org/TR/WCAG22/ e https://web.dev/learn/accessibility/.

## Publicação
O GitHub Pages publica a pasta /docs da branch main em <https://luccasalmazo22-cpu.github.io/web-design-50-setores/>. Cada merge na main atualiza o site. A configuração fica em Settings → Pages.
