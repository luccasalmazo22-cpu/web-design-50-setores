# Web design para 50 setores

[English](README.en.md) · [Setores](#setores) · [Skill para IA](skills/web-design-pro/SKILL.md) · [Contribuir](CONTRIBUTING.md)

Quem visita um site quer tirar uma dúvida antes de ligar. Este repositório reúne a dúvida de 50 setores e mostra, em três deles, como construir o site a partir dela.

| [Bate sol na sala?](https://luccasalmazo22-cpu.github.io/web-design-50-setores/demos/imobiliaria.html) | [Dói aqui. E agora?](https://luccasalmazo22-cpu.github.io/web-design-50-setores/demos/clinica.html) | [Cabe na máquina?](https://luccasalmazo22-cpu.github.io/web-design-50-setores/demos/industria.html) |
| --- | --- | --- |
| [![Página da imobiliária fictícia Casa Norte](docs/assets/previa/imobiliaria.webp)](https://luccasalmazo22-cpu.github.io/web-design-50-setores/demos/imobiliaria.html) | [![Página da Clínica Horizonte, com o desenho dos dentes](docs/assets/previa/clinica.webp)](https://luccasalmazo22-cpu.github.io/web-design-50-setores/demos/clinica.html) | [![Página da Atlas Usinagem, com o desenho técnico de um eixo](docs/assets/previa/industria.webp)](https://luccasalmazo22-cpu.github.io/web-design-50-setores/demos/industria.html) |
| Filtros que não se perdem e sol por hora em cada imóvel. [Guia](guias/imobiliaria.md) | O paciente marca o dente e vê a consulta etapa por etapa. [Guia](guias/clinica-odontologica.md) | Medidas viram desenho, peso e resposta por máquina. [Guia](guias/usinagem.md) |

As três empresas são fictícias. Os sites não enviam dados e não usam bibliotecas externas.

## Ver funcionando

**[Abrir o site](https://luccasalmazo22-cpu.github.io/web-design-50-setores/)**

Para ver no seu computador, baixe o repositório e abra `docs/index.html` no navegador. Se preferir um servidor local:

```
python -m http.server 8000
```

Depois acesse `http://localhost:8000/docs/`.

## Usar em um projeto

1. Abra a [ficha do setor](#setores) e leia a pergunta, o que responde na tela e o erro comum.
2. Confirme a pergunta com clientes reais e preencha o [briefing](modelos/briefing.md).
3. Entregue a [skill](skills/web-design-pro/SKILL.md) e a ficha à sua IA, ou siga as etapas por conta própria. Veja [como instalar](docs/ai.md).
4. Comece do [template](templates/base.html), um arquivo HTML sem dependências.
5. Revise com a [checklist](modelos/checklist.md) antes de publicar.

## O que tem aqui, sem exagero

| Parte | Estado |
| --- | --- |
| Imobiliária, clínica odontológica e usinagem | Guia completo e site de exemplo |
| Outros 47 setores | Ficha curta: pergunta, resposta na tela, erro comum e dez buscas de referência |
| Perguntas e erros das fichas | Hipóteses editoriais, ainda sem entrevista com clientes |
| Notas de 78 a 98 | Opinião editorial. Não há cálculo por trás |
| 500 buscas no Pinterest | Links de pesquisa. Os resultados mudam e podem exigir login |
| Resultado comercial | Nenhum medido |

## Documentos de origem

| PDF | Onde começar |
| --- | --- |
| [Manual profissional de web design](pdfs/manual_profissional_web_design.pdf) | 21 capítulos nas pp. 3–23, exemplos e CSS nas pp. 24–26, setores nas pp. 29–33 |
| [Guia de pesquisa visual no Pinterest](pdfs/guia_pinterest_web_design_50_setores.pdf) | Dez buscas por setor nas pp. 4–53, critérios de seleção na p. 54 |
| [50 setores que mais se beneficiam de ter um site](pdfs/50_setores_vantagens_de_ter_um_site.pdf) | Notas nas pp. 1–3, fontes e limitações na p. 4 |

## Setores

| Nº | Setor | Pergunta do visitante | Ação principal |
| ---: | --- | --- | --- |
| 01 | [Clínicas odontológicas](guias/setores.md#01-clínicas-odontológicas) · [guia](guias/clinica-odontologica.md) | O que vai acontecer na minha primeira consulta? | Solicitar agendamento |
| 02 | [Imobiliárias](guias/setores.md#02-imobiliárias) · [guia](guias/imobiliaria.md) | Esse imóvel serve para a minha rotina? | Agendar visita |
| 03 | [Clínicas médicas particulares](guias/setores.md#03-clínicas-médicas-particulares) | Esse médico atende o meu caso e o meu convênio? | Agendar consulta |
| 04 | [Empresas de energia solar](guias/setores.md#04-empresas-de-energia-solar) | Quanto da minha conta de luz isso cobre? | Solicitar análise |
| 05 | [Construtoras](guias/setores.md#05-construtoras) | Em que ponto está a obra e o que recebo na entrega? | Consultar empreendimento |
| 06 | [Clínicas de estética](guias/setores.md#06-clínicas-de-estética) | Esse procedimento é para mim e quem faz? | Agendar avaliação |
| 07 | [Empresas de reformas e interiores](guias/setores.md#07-empresas-de-reformas-e-interiores) | Quanto tempo minha casa fica em obra e em que ordem? | Solicitar orçamento |
| 08 | [Escritórios de arquitetura](guias/setores.md#08-escritórios-de-arquitetura) | Esse escritório já resolveu um problema como o meu? | Conversar sobre projeto |
| 09 | [Hotéis e pousadas](guias/setores.md#09-hotéis-e-pousadas) | Quanto custa nas minhas datas, com tudo incluído? | Consultar disponibilidade |
| 10 | [Escritórios de advocacia](guias/setores.md#10-escritórios-de-advocacia) | Meu caso é com vocês e o que preciso reunir? | Consultar canais de contato |
| 11 | [Lojas de móveis planejados](guias/setores.md#11-lojas-de-móveis-planejados) | Cabe no meu espaço e quanto custa, mais ou menos? | Solicitar projeto |
| 12 | [Empresas de climatização e ar-condicionado](guias/setores.md#12-empresas-de-climatização-e-ar-condicionado) | Qual aparelho serve para o meu quarto? | Pedir orçamento |
| 13 | [Revendedoras de veículos](guias/setores.md#13-revendedoras-de-veículos) | Esse carro está inteiro e cabe no meu bolso? | Consultar veículo |
| 14 | [Empresas de segurança eletrônica](guias/setores.md#14-empresas-de-segurança-eletrônica) | Quais pontos da minha casa ficam descobertos? | Solicitar visita técnica |
| 15 | [Escritórios de contabilidade](guias/setores.md#15-escritórios-de-contabilidade) | Quanto vou pagar por mês e o que está incluído? | Conversar com especialista |
| 16 | [Clínicas veterinárias](guias/setores.md#16-clínicas-veterinárias) | Isso é urgente? Vocês atendem agora? | Agendar atendimento |
| 17 | [Empresas de dedetização](guias/setores.md#17-empresas-de-dedetização) | Que bicho é esse e o produto é seguro aqui em casa? | Solicitar atendimento |
| 18 | [Transportadoras e empresas de logística](guias/setores.md#18-transportadoras-e-empresas-de-logística) | Vocês levam minha carga nesse trecho e em quantos dias? | Solicitar cotação |
| 19 | [Empresas de instalação de piscinas](guias/setores.md#19-empresas-de-instalação-de-piscinas) | Cabe no meu quintal e quanto custa manter? | Solicitar projeto |
| 20 | [Oficinas mecânicas](guias/setores.md#20-oficinas-mecânicas) | Que barulho é esse e quanto custa descobrir? | Agendar serviço |
| 21 | [Escolas particulares](guias/setores.md#21-escolas-particulares) | Como é um dia do meu filho aí? | Agendar visita |
| 22 | [Clínicas de fisioterapia](guias/setores.md#22-clínicas-de-fisioterapia) | O que acontece na avaliação e nas primeiras sessões? | Solicitar agendamento |
| 23 | [Empresas de automação industrial](guias/setores.md#23-empresas-de-automação-industrial) | Conversa com as máquinas que eu já tenho? | Falar com engenharia |
| 24 | [Corretoras de seguros](guias/setores.md#24-corretoras-de-seguros) | O que esse seguro não cobre? | Solicitar cotação |
| 25 | [Empresas de usinagem industrial](guias/setores.md#25-empresas-de-usinagem-industrial) · [guia](guias/usinagem.md) | Minha peça cabe na máquina de vocês? | Solicitar cotação técnica |
| 26 | [Empresas de mudanças](guias/setores.md#26-empresas-de-mudanças) | Qual caminhão preciso e o que vocês embalam? | Solicitar orçamento |
| 27 | [Empresas de limpeza profissional](guias/setores.md#27-empresas-de-limpeza-profissional) | O que está incluído na visita? | Pedir proposta |
| 28 | [Marmorarias](guias/setores.md#28-marmorarias) | Essa pedra mancha? Aguenta panela quente? | Solicitar orçamento |
| 29 | [Serralherias e metalúrgicas](guias/setores.md#29-serralherias-e-metalúrgicas) | Vocês fabricam nessa medida e instalam? | Solicitar orçamento técnico |
| 30 | [Eletricistas e empresas elétricas](guias/setores.md#30-eletricistas-e-empresas-elétricas) | É perigoso? O que faço até vocês chegarem? | Solicitar visita |
| 31 | [Empresas de locação de equipamentos](guias/setores.md#31-empresas-de-locação-de-equipamentos) | Qual equipamento dá conta do serviço e está livre na data? | Consultar locação |
| 32 | [Empresas de impermeabilização](guias/setores.md#32-empresas-de-impermeabilização) | De onde vem essa infiltração? | Agendar avaliação |
| 33 | [Vidraçarias](guias/setores.md#33-vidraçarias) | Que vidro vai aí e com que espessura? | Pedir orçamento |
| 34 | [Escolas de idiomas](guias/setores.md#34-escolas-de-idiomas) | Qual é o meu nível e quando consigo conversar? | Solicitar informações |
| 35 | [Empresas de tecnologia e suporte de TI](guias/setores.md#35-empresas-de-tecnologia-e-suporte-de-ti) | Quando o sistema parar, quem atende e em quanto tempo? | Solicitar diagnóstico |
| 36 | [Distribuidoras e atacadistas](guias/setores.md#36-distribuidoras-e-atacadistas) | Qual é o pedido mínimo e quando chega? | Solicitar tabela/cotação |
| 37 | [Fabricantes de máquinas industriais](guias/setores.md#37-fabricantes-de-máquinas-industriais) | Quanto produz e o que preciso ter no galpão? | Falar com especialista |
| 38 | [Academias e centros esportivos](guias/setores.md#38-academias-e-centros-esportivos) | Cabe na minha rotina e como eu cancelo? | Conhecer planos |
| 39 | [Restaurantes e pizzarias](guias/setores.md#39-restaurantes-e-pizzarias) | O que tem hoje, quanto custa e está aberto? | Pedir ou reservar |
| 40 | [Salões de festas e espaços para eventos](guias/setores.md#40-salões-de-festas-e-espaços-para-eventos) | Minha festa cabe aí nessa data? | Consultar data |
| 41 | [Fotógrafos e produtoras audiovisuais](guias/setores.md#41-fotógrafos-e-produtoras-audiovisuais) | Como ficam as fotos de um trabalho inteiro? | Consultar disponibilidade |
| 42 | [Empresas de jardinagem e paisagismo](guias/setores.md#42-empresas-de-jardinagem-e-paisagismo) | Vai sobreviver ao sol daqui e dar quanto trabalho? | Solicitar visita |
| 43 | [Lojas de materiais de construção](guias/setores.md#43-lojas-de-materiais-de-construção) | Quanto eu compro para essa parede? | Consultar produto |
| 44 | [Agências de turismo](guias/setores.md#44-agências-de-turismo) | O que está incluído e o que eu pago lá? | Consultar pacote |
| 45 | [Fabricantes de embalagens](guias/setores.md#45-fabricantes-de-embalagens) | Protege meu produto e qual é o lote mínimo? | Solicitar cotação |
| 46 | [Empresas de comunicação visual](guias/setores.md#46-empresas-de-comunicação-visual) | Dá para ler de longe e quanto dura no sol? | Solicitar orçamento |
| 47 | [Lojas de autopeças](guias/setores.md#47-lojas-de-autopeças) | Essa peça serve no meu carro? | Consultar compatibilidade |
| 48 | [Pet shops](guias/setores.md#48-pet-shops) | Tem horário hoje para o porte do meu bicho? | Comprar ou agendar |
| 49 | [Salões de beleza e barbearias](guias/setores.md#49-salões-de-beleza-e-barbearias) | Quanto custa no meu cabelo e quem faz? | Agendar horário |
| 50 | [Lojas de roupas e acessórios](guias/setores.md#50-lojas-de-roupas-e-acessórios) | Vai servir em mim? | Comprar |

## Licença

Ainda não há licença de uso. Veja a [proposta](LICENSING.md) antes de redistribuir. As fotos são CC0 e as fontes usam a SIL Open Font License, com [créditos](docs/demos/CREDITOS.md).

[Roadmap](ROADMAP.md) · [Documentação técnica](docs/technical.md)
