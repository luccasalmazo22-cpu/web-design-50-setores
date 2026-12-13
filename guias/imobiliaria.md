# Imobiliária: guia completo

[Ficha do setor](setores.md#02-imobiliárias) · [Demonstração](../docs/demos/imobiliaria.html) · [Código da demonstração](../docs/demos/imobiliaria/app.js)

Os itens sem fonte são hipóteses editoriais. Confirme com corretores e compradores antes de construir.

## A pergunta

Foto bonita todo portal tem. O que faz alguém visitar ou desistir é saber se o imóvel **serve para a rotina da pessoa**: quanto sai por mês, o que dá para fazer a pé e onde bate sol.

A demonstração escolheu o sol, porque é a informação que quase nenhum anúncio mostra e que só se descobre visitando na hora certa.

## O caminho

1. Filtros curtos: bairro, preço máximo, quartos e hora de sol.
2. Lista com preço, condomínio e IPTU já visíveis.
3. Ficha com fotos, custo mensal somado e sol por cômodo.
4. Visita marcada num horário em que o sol entra na sala.
5. Volta para a lista **com os mesmos filtros**.

O passo 5 é o que mais falha. Na demonstração, filtros e imóvel aberto ficam no endereço da página. Assim, o botão voltar funciona e o link pode ser enviado a outra pessoa.

## O que pedir à imobiliária

| Informação | Para que serve |
| --- | --- |
| Número do CRECI da empresa, com "J" | Identificação obrigatória |
| Preço, condomínio e IPTU de cada imóvel, com data de atualização | Custo mensal sem surpresa |
| Orientação da fachada, conferida com bússola ou planta | Cálculo do sol |
| Defeitos conhecidos e o que fica no imóvel | Evita visita perdida |
| Quem tira o anúncio do ar e em quanto tempo depois da venda | Imóvel vendido no ar destrói a confiança |
| Fotos originais, com autorização de uso | Direito de imagem e qualidade |

## Textos para adaptar

- Título: "Saiba onde bate sol antes de visitar".
- Lista vazia: diga qual filtro está barrando e ofereça afrouxar só ele. "Nenhum imóvel até R$ 400 mil no Centro. Com até R$ 450 mil, há 2."
- Preço: "R$ 2.900 de aluguel + R$ 610 de condomínio + R$ 120 de IPTU = R$ 3.630 por mês".
- Defeito: "Sem elevador. São dois andares de escada."

## Regras da profissão

Verifique a versão em vigor antes de publicar.

- **Registro no anúncio.** A [Lei 6.530/1978](https://www.planalto.gov.br/ccivil_03/leis/L6530.htm), art. 20, veda anunciar sem o número de inscrição e anunciar loteamento ou condomínio sem o número do registro no cartório.
- **Tamanho do CRECI.** A [Resolução COFECI 1.065/2007](https://www.normasbrasil.com.br/norma/resolucao-1065-2007_105573.html), art. 5º, pede "CRECI", o número e a letra "J" com pelo menos 25% do tamanho do nome da empresa. O art. 7º aplica a regra a qualquer tipo de divulgação.
- **Dados pessoais.** Peça nome e telefone só na hora de marcar a visita. Renda e documentos ficam para a proposta, em canal protegido.

Na dúvida, consulte o CRECI do estado ou um advogado.

## O cálculo do sol

A função `entraSol` usa a altura e a direção do sol em cada hora, a latitude e o lado da janela. Ela considera que o sol entra quando alcança pelo menos 1,2 m do piso. Para latitude 25° sul, nos dias extremos do ano:

| Janela | Inverno | Verão |
| --- | ---: | ---: |
| Norte | 10,5 h | 0 h |
| Leste ou oeste | 3,7 h | 4,6 h |
| Sul | 0 h | 3,9 h |

O cálculo ignora prédios vizinhos, árvores e beirais. Num site real, escreva essa limitação ao lado do resultado e confirme na visita.

## Estados que não podem faltar

- Um resultado, vários resultados e nenhum.
- Imóvel sem foto de um cômodo.
- Imóvel reservado ou vendido, aberto por um link antigo.
- Preço "sob consulta": evite. Se for exigência do dono, explique.

## Como testar

"Ache um apartamento de dois quartos até R$ 500 mil com sol de manhã. Abra um, volte e abra outro." Conte quantas vezes a pessoa refaz os filtros. O certo é nenhuma.

## O que a demonstração não tem

Mapa, imóveis reais, envio do pedido de visita e área do corretor. A imobiliária e os nove imóveis são fictícios.
