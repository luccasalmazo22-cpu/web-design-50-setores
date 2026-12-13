# Usinagem industrial: guia completo

[Ficha do setor](setores.md#25-empresas-de-usinagem-industrial) · [Demonstração](../docs/demos/industria.html) · [Código da demonstração](../docs/demos/industria/app.js)

Os itens sem fonte são hipóteses editoriais. Confirme com quem orça e com quem compra antes de construir.

## A pergunta

Quem compra usinagem tem um desenho na mão e três fornecedores abertos em abas. A pergunta é objetiva: **minha peça cabe na máquina de vocês, nessa tolerância?**

"Alta precisão" não responde. "Até 200 mm de diâmetro, com ±0,02 mm" responde.

## O caminho

1. Diâmetro, comprimento, tolerância, material e quantidade.
2. O desenho aparece cotado, e o peso é calculado.
3. A página diz se cabe, em qual máquina e o motivo quando não cabe.
4. O resumo sai pronto para colar no e-mail ou no sistema de compras.
5. O link guarda as medidas, e o engenheiro envia ao comprador.

Dizer "não cabe" cedo também é atendimento. Poupa o tempo dos dois lados.

## O que pedir à empresa

| Informação | Para que serve |
| --- | --- |
| Diâmetro, comprimento e peso máximos de cada máquina, medidos e não copiados do catálogo | Regra de "cabe" |
| Menor tolerância que a empresa garante em produção, por máquina | Regra de tolerância |
| Materiais trabalhados e materiais recusados | Lista de materiais |
| Instrumentos de medição e validade da calibração | Prova da tolerância |
| Lote mínimo e faixa em que cada máquina compensa | Indicação da máquina |
| Certificados, com número e validade | Só entram no site se existirem |
| Quem responde o pedido e em quanto tempo | Promessa da confirmação |

## Textos para adaptar

- Título: "Sua peça cabe na nossa máquina?".
- Resposta boa: "Cabe. Faríamos no Torno CNC T-20."
- Resposta parcial: "Cabe, mas a tolerância não. Nessas medidas garantimos ±0,02 mm. Veja se isso atende à função da peça."
- Resposta negativa: "Não cabe. Na nossa maior máquina, o diâmetro passa 100 mm do limite."
- Erro de digitação: "Use só números, como 80 ou 80,5."

## As contas da demonstração

- **Peso:** π ÷ 4 × diâmetro² × comprimento × densidade. Um eixo de aço 1045 com 80 mm por 300 mm pesa 11,8 kg. O valor não inclui o sobremetal que vira cavaco.
- **Densidades usadas, em g/cm³:** aço 1045, 7,85. Inox 304, 8,0. Alumínio 6061, 2,70. Latão C360, 8,5. POM, 1,41. Confira no certificado do material.
- **Peça esbelta:** acima de 10 diâmetros de comprimento, a página avisa que a peça pede apoio no meio. É uma regra prática. Ajuste com quem opera a máquina.
- **Duas etapas:** se nenhum torno garante a tolerância e a peça é de aço, a página indica torno e depois retífica.

Os limites das quatro máquinas são inventados.

## Sigilo do desenho

O desenho costuma ser segredo do cliente do seu cliente. Num site real:

- diga quem abre o arquivo, onde ele fica e quando é apagado;
- ofereça acordo de confidencialidade antes do envio;
- aceite só os tipos previstos, confira o conteúdo no servidor e não só a extensão;
- não mande o arquivo por serviço de formulário sem contrato.

## Estados que não podem faltar

- Vírgula e ponto: "80,5", "80.5" e "1.200" precisam funcionar.
- Medida apagada no meio da digitação: avise qual campo falta e deixe a resposta anterior esmaecida, sem sumir com tudo.
- Tolerância desconhecida: aceite "ainda não sei".
- Navegador que bloqueia a cópia: selecione o texto e ensine Ctrl+C.
- Arquivo grande demais ou de tipo errado.

## Como testar

Dê um desenho real, sem segredo, a alguém de compras e peça um orçamento. Anote o que a pessoa precisou perguntar a outro setor. Esses campos devem aceitar "ainda não sei".

## O que a demonstração não tem

Envio do arquivo, preço, prazo, furos, roscas e peças fresadas. Ela cobre só peças cilíndricas. A empresa é fictícia.
