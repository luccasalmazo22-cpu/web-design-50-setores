# Documentação técnica

## Execução
Python 3.11+ recomendado. Na raiz, execute `python -m http.server 8000` e abra http://localhost:8000/docs/. Também é possível abrir os HTML diretamente. Não há dependências de runtime.

## Arquitetura
- docs/index.html: página de apresentação.
- docs/demos/: três exemplos independentes.
- docs/assets/: CSS e JavaScript compartilhados.
- templates/: orientações e estrutura reutilizável.
- tests/: verificações estruturais via biblioteca padrão.
- guias/, pdfs/, skills/: pesquisa e conhecimento existentes.

## Limites
As marcas são fictícias. Formulários validam localmente e não enviam dados; não são sistemas de agendamento ou cotação reais. Não há analytics, banco de dados, autenticação ou backend. Em produção, implemente validação no servidor, controles de acesso, privacidade e tratamento de erros.

## Qualidade
Execute `python -m unittest discover -s tests -v`. Revise manualmente teclado, zoom, dispositivos, contraste, leitores de tela e fluxos de erro. Os testes estruturais não provam conformidade WCAG nem desempenho. Referências: https://www.w3.org/TR/WCAG22/ e https://web.dev/learn/accessibility/.

## Publicação
No GitHub, Settings → Pages → Deploy from a branch → main → /docs. Verifique a URL fornecida pelo GitHub e todos os links após publicar. Configuração administrativa não é realizada por estes arquivos.
