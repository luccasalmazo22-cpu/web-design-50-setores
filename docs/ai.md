# Uso com inteligências artificiais

A fonte canônica é [SKILL.md](../skills/web-design-pro/SKILL.md). Não é necessário instalar extensões.

| Ambiente | Como utilizar |
|---|---|
| ChatGPT | Anexar ou colar SKILL.md e a ficha do setor; solicitar uma entrega com critérios de aceite |
| Claude Code | Copiar a pasta `skills/web-design-pro` para `.claude/skills/` no seu projeto. A skill passa a ser oferecida quando a tarefa for criar ou revisar um site |
| Claude (aplicativo) | Anexar SKILL.md e a ficha do setor à conversa ou ao projeto |
| Codex | Trabalhar na raiz do repositório e consultar AGENTS.md e a skill |
| Cursor / Copilot / outros | Incluir explicitamente os arquivos relevantes no contexto da tarefa |

São instruções portáteis; não há certificação de integração nativa nem testes realizados em todos os produtos.

## Prompt inicial
Use a skill web-design-pro e a ficha do setor indicado. Comece escrevendo a pergunta do visitante em uma frase e diga como a primeira tela responde a ela. Declare fatos, hipóteses e lacunas. Entregue briefing, fluxo, estrutura de páginas, implementação e testes conforme o escopo. Não invente métricas ou credenciais. Informe o que realmente foi validado.

## Casos de avaliação
- Todos: a primeira tela responde à pergunta da ficha. A página não serviria a outro setor só trocando o nome.
- Clínica: agendamento claro, sem promessa clínica, preço ou dado de saúde no endereço.
- Imobiliária: filtros preservados, estado vazio e possibilidade de voltar à listagem.
- Indústria: limites com número, resposta "não cabe" com motivo e validação de medidas.
- Todos: navegação por teclado, texto legível, responsividade, evidência de testes e limitações.
