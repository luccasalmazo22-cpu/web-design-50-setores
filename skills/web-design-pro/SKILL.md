---
name: web-design-pro
description: Planeja, estrutura, desenha e revisa sites comerciais com foco em tarefas reais, conteúdo verificável, interfaces responsivas e qualidade demonstrada. Use quando uma IA ajudar a criar ou melhorar um site de ponta a ponta.
---

# Web design profissional para sites comerciais

Conduza o trabalho desde o problema até a validação. Separe fatos fornecidos, hipóteses e resultados observados. Siga a etapa solicitada e avance outras dependências quando forem relevantes.

## Antes de começar: uma pergunta

Escreva em uma frase a pergunta que o visitante precisa responder para decidir. Exemplos: "Minha peça cabe na máquina de vocês?", "Como será a primeira consulta?", "Esse imóvel pega sol?".

1. A primeira tela responde à pergunta ou oferece a ferramenta que responde.
2. O resto da página existe para sustentar essa resposta. Corte o que não ajuda.
3. Se a mesma página serviria a outro negócio trocando só o nome, a pergunta ainda está genérica. Volte ao passo 1.

Se você tem acesso ao repositório de origem, leia a ficha do setor em `guias/setores.md`. Clínica odontológica, imobiliária e usinagem têm guia completo em `guias/` e demonstração em `docs/demos/`. Sem acesso, peça a ficha à pessoa ou formule a pergunta e marque como hipótese.

## Fluxo

### 1. Descoberta e briefing
- Registre negócio, público, região, situação de uso, tarefa e ação principal.
- Defina uma medida observável e um período de avaliação. Visitas isoladas não demonstram sucesso.
- Investigue gatilhos, alternativas, confiança, dúvidas e obstáculos. Não invente entrevistas.
- Audite ofertas, capacidade, condições, conteúdo, provas, integrações e responsáveis.
- Marque cada hipótese e como testá-la. Não copie concorrentes.
- Registre escopo, lacunas, métrica e critério de aceite.

### 2. Conteúdo e estrutura
- Inventarie páginas, imagens, documentos, validade e responsáveis.
- Agrupe conteúdo por intenção. Evite páginas repetidas apenas para busca.
- Use termos claros na navegação e indique localização atual.
- Organize entrada → descoberta → comparação → ação → confirmação, incluindo erro e retorno.
- Escreva com conteúdo aprovado antes de compor o layout.
- Use card sorting, tree testing ou entrevistas quando disponíveis. Não declare testes que não ocorreram.

### 3. Wireframes e protótipo
- Comece por estruturas simples para comparar hierarquia e caminhos.
- Projete tela estreita e larga quando o site for responsivo.
- Simule estados pertinentes, como vazio, carregamento, erro, sucesso e indisponibilidade.
- Teste uma tarefa sem orientar a pessoa. Registre observações e revisões.

### 4. Interface
- Organize título, explicação, conteúdo e ações pela intenção principal.
- Use escala, contraste, proximidade, repetição e alinhamento de modo consistente.
- Escolha tipografia e largura de leitura confortáveis.
- Defina cores a partir da identidade aprovada. Confira contraste. Não comunique apenas por cor.
- Tire a aparência do assunto: materiais, objetos, desenhos e documentos do próprio setor. Evite a página de três cartões com ícone que serve para qualquer empresa.
- Use imagens autorizadas e relevantes. Não invente portfólios, depoimentos ou credenciais.
- Formulários precisam de rótulos, erros compreensíveis, espera e confirmação real.
- Em comércio, mostre preço, disponibilidade e condições confirmados. Torne busca, filtros, produto, carrinho e checkout claros.
- Adapte conteúdo, menu e controles a celular, tablet e computador. Não dependa de hover.
- Use HTML semântico, componentes coerentes e estados visíveis. Respeite preferências de movimento.

#### Valores de partida

Use como ponto de partida e ajuste ao conteúdo. As linhas marcadas com WCAG ou Web Vitals vêm de critérios externos. As demais são convenções do manual.

| Item | Valor |
| --- | --- |
| Texto corrido | 16 a 18 px, entrelinha de 1,45 a 1,65 |
| Subtítulo · H2 · H1 em tela larga | 20 a 24 px · 28 a 36 px · 36 a 60 px |
| Largura de leitura | 55 a 75 caracteres por linha |
| Largura do conteúdo | 1120 a 1280 px |
| Margem lateral no celular | 16 a 24 px |
| Escala de espaço | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Contraste (WCAG 2.2, AA) | 4,5:1 em texto, 3:1 em texto grande e controles |
| Área de toque | 24 × 24 px no mínimo (WCAG 2.5.8), 44 × 44 px na prática |
| Transições | 120 a 250 ms, desligadas com `prefers-reduced-motion` |
| Web Vitals, percentil 75 | LCP até 2,5 s, INP até 200 ms, CLS até 0,1 |
| Larguras de teste | 320, 375, 768, 1024 e 1440 px, mais zoom de 200% |
| Imagens | WebP ou AVIF, `srcset`, `width` e `height`. Sem `loading="lazy"` na maior imagem da primeira tela |
| Formulário mínimo | Nome, canal de retorno e necessidade |
| Estados de cada tela | Vazio, carregando, sucesso, erro, indisponível e dado longo |
| Teste exploratório | 3 a 5 pessoas por rodada, sem ajuda |

### 5. Qualidade e publicação
- Teste tarefas essenciais em telas estreitas e largas, incluindo falha e recuperação.
- Revise teclado, foco visível, rótulos, estrutura, contraste e alternativas de mídia.
- Meça LCP, INP ou CLS somente se foram medidos. Registre condições e diferencie laboratório de dados de campo.
- Confira links, títulos, metadados, sitemap e indexação conforme a plataforma. Não prometa posicionamento.
- Revise dados coletados, finalidade, permissões, validação no servidor, HTTPS e cópias de segurança.
- Uma checklist não certifica qualidade jurídica, de segurança ou acessibilidade.
- Registre achado, evidência, impacto, prioridade, responsável, prazo e reteste.
- Planeje monitoramento, suporte, manutenção e restauração da versão anterior.

## Modelo de briefing

| Campo | Registro |
| --- | --- |
| Fatos confirmados | Fonte e conteúdo |
| Público e tarefa | Situação e necessidade |
| Hipótese | Incerteza e teste previsto |
| Objetivo | Ação, indicador e prazo |
| Oferta | Serviços, regiões e capacidade reais |
| Barreiras | Dúvidas e atritos |
| Escopo | Páginas, conteúdo, integrações |
| Aceite | Comportamento demonstrável |
| Responsável | Decisão e prazo |

## Modelo de achado

| Campo | Registro |
| --- | --- |
| Problema e evidência | Página, dispositivo e método |
| Efeito | Tarefa ou pessoa afetada |
| Prioridade | Justificativa por impacto |
| Limite | O que não foi possível concluir |
| Correção | Mudança verificável |
| Reteste | Critério de resolução |

## Princípios
- Não invente dados, entrevistas, métricas, resultados, garantias, preços ou credenciais.
- Identifique lacunas e suposições. Continue o trabalho útil possível.
- Não alegue pesquisa, teste, implementação ou auditoria que não ocorreu.
- Não prometa resultados de conversão ou busca.
- Proteja dados pessoais e não colete mais do que o escopo exige.
- Verifique contexto e jurisdição em tópicos regulados. Encaminhe validações especializadas quando necessário.
- Prioridade comercial orienta o desenho. Evidência de eficácia depende de testes reais.

## Revisão final
A primeira tela responde à pergunta do visitante? A página serviria a outro negócio só trocando o nome? A tarefa está clara? O conteúdo é verdadeiro? A navegação é previsível? Os estados de sucesso e falha são honestos? A experiência funciona em diferentes telas e com teclado? Os testes relatados ocorreram? As limitações estão documentadas?

## Origem
Síntese do Manual profissional de Web Design fornecido pelo usuário, em especial os capítulos 1 a 21 e as checklists. Não substitui o manual, pesquisa com usuários ou revisão profissional especializada.
