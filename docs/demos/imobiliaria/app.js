"use strict";

/* ---------- Dados fictícios ----------
   face: lado para onde a sala está virada (N, L, S, O)
   cond e iptu: valores por mês, em reais */
const BAIRROS = { centro: "Centro", jardim: "Jardim Norte", porto: "Vila do Porto", alto: "Alto da Serra" };
const IMOVEIS = [
  { id: "studio-rua-nova", nome: "Studio na Rua Nova", bairro: "centro", preco: 245000, cond: 310, iptu: 48, quartos: 1, vagas: 0, area: 36, andar: "3º andar, sem elevador", face: "S",
    texto: "Um ambiente só, com pé-direito alto e duas janelas grandes. A luz é constante e indireta, boa para quem trabalha com tela. No inverno não entra sol direto.",
    fotos: [["studio", "Ambiente branco com cadeira de corda, cepo de madeira e janela grande"]] },
  { id: "quarto-sala-da-praca", nome: "Quarto e sala da Praça", bairro: "centro", preco: 298000, cond: 420, iptu: 62, quartos: 1, vagas: 0, area: 48, andar: "2º andar, com elevador", face: "L",
    texto: "Sala com piso de madeira original e rodapé alto. O sol entra cedo e sai antes das onze, então a tarde é fresca.",
    fotos: [["centro-sofa", "Sala clara com sofá azul-acinzentado, almofadas amarelas e luminária de pé"]] },
  { id: "apartamento-acacias", nome: "Apartamento das Acácias", bairro: "jardim", preco: 435000, cond: 560, iptu: 95, quartos: 2, vagas: 1, area: 68, andar: "5º andar, com elevador", face: "N",
    texto: "Piso de taco em espinha de peixe e cozinha reformada, aberta para a sala. É o melhor sol de inverno da nossa lista nessa faixa de preço.",
    fotos: [["acacias-sala", "Sala com piso de taco, sofá azul, estante branca baixa e janela ampla"], ["acacias-cozinha", "Cozinha branca com bancada, banquetas pretas e pendentes"]] },
  { id: "loft-tecelagem", nome: "Loft da Tecelagem", bairro: "porto", preco: 515000, cond: 640, iptu: 88, quartos: 1, vagas: 1, area: 74, andar: "Térreo e mezanino", face: "O",
    texto: "Antigo galpão com tijolo aparente restaurado. A sala recebe sol do meio da tarde em diante, por isso vale prever cortina ou brise.",
    fotos: [["loft-sala", "Sala com parede de tijolo aparente, sofá cinza e poltrona amarela"], ["loft-estar", "Canto de estar com sofá de couro, poltrona clara e janelas altas"]] },
  { id: "apartamento-patio", nome: "Apartamento do Pátio", bairro: "porto", preco: 560000, cond: 590, iptu: 102, quartos: 2, vagas: 1, area: 82, andar: "1º andar, com elevador", face: "L",
    texto: "Quarto com espaço para mesa de trabalho e sala com vitrine de ferro voltada para o pátio interno do prédio.",
    fotos: [["patio-quarto", "Quarto claro com cama, mesa de trabalho branca e duas janelas"], ["patio-sala", "Sala com parede de tijolo, sofá claro, tapete e plantas junto à janela de ferro"]] },
  { id: "apartamento-biblioteca", nome: "Apartamento da Biblioteca", bairro: "jardim", preco: 640000, cond: 720, iptu: 130, quartos: 3, vagas: 1, area: 96, andar: "7º andar, com elevador", face: "N",
    texto: "Estante de parede inteira que fica no imóvel e janela de ponta a ponta. Os três quartos dão para os fundos, longe da avenida.",
    fotos: [["estante", "Sala com estante de livros, sofá azul, poltrona de madeira e cortina clara"]] },
  { id: "sobrado-rosa", nome: "Sobrado Rosa", bairro: "porto", preco: 720000, cond: 0, iptu: 165, quartos: 3, vagas: 0, area: 148, andar: "Casa de dois pisos", face: "L",
    texto: "Fachada preservada, direto na calçada. Não tem garagem nem condomínio. As grades e a porta são as originais.",
    fotos: [["sobrado", "Fachada de sobrado cor-de-rosa com porta vermelha e janelas com grade"]] },
  { id: "casa-jardim", nome: "Casa da Cozinha Azul", bairro: "jardim", preco: 980000, cond: 0, iptu: 240, quartos: 4, vagas: 2, area: 210, andar: "Casa térrea", face: "L",
    texto: "A cozinha é o centro da casa: ilha com duas bancadas, mesa para seis e janelas dos dois lados. O café da manhã pega sol o ano inteiro.",
    fotos: [["jardim-cozinha", "Cozinha ampla com ilha azul, armários brancos, pendentes de vidro e mesa"]] },
  { id: "cobertura-mirante", nome: "Cobertura do Mirante", bairro: "alto", preco: 1150000, cond: 1380, iptu: 310, quartos: 3, vagas: 2, area: 132, andar: "14º andar, com elevador", face: "O",
    texto: "Janela inclinada de ponta a ponta, com a cidade inteira embaixo. Recebe o pôr do sol e esquenta nas tardes de verão.",
    fotos: [["mirante-sala", "Sala alta com vista para a cidade, poltrona laranja e sofá verde-claro"]] },
];
const FACES = {
  N: { graus: 0, nome: "norte", selo: "Sol o dia todo no inverno" },
  L: { graus: 90, nome: "leste", selo: "Sol da manhã" },
  S: { graus: 180, nome: "sul", selo: "Luz indireta" },
  O: { graus: 270, nome: "oeste", selo: "Sol da tarde" },
};

/* ---------- Utilidades ---------- */
const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const reais = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const mensal = (i) => i.cond + i.iptu;
const hora = (h) => `${Math.floor(h)}h${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, "0") : ""}`;
const foto = ([arquivo, alt], tamanhos, extra = "") =>
  `<img src="imobiliaria/fotos/${arquivo}-720.webp" srcset="imobiliaria/fotos/${arquivo}-720.webp 720w, imobiliaria/fotos/${arquivo}-1440.webp 1440w" sizes="${tamanhos}" alt="${alt}" ${extra}>`;

/* ---------- Posição do sol ----------
   Altura e azimute (a partir do norte, sentido horário) na hora solar h. */
const RAD = Math.PI / 180;
const LATITUDE = -25 * RAD;
const INVERNO = 23.44;
const VERAO = -23.44;
function posicaoSol(h, declinacao) {
  const H = 15 * (h - 12) * RAD, d = declinacao * RAD;
  return {
    altura: Math.asin(Math.sin(LATITUDE) * Math.sin(d) + Math.cos(LATITUDE) * Math.cos(d) * Math.cos(H)),
    azimute: Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(LATITUDE) - Math.cos(d) * Math.sin(LATITUDE) * Math.cos(H)),
  };
}
/* Quantos metros o sol avança no piso por uma janela de 2,1 m de altura. */
function alcance(h, declinacao, face) {
  const s = posicaoSol(h, declinacao);
  const frente = Math.cos(s.azimute - FACES[face].graus * RAD);
  return s.altura > 0 && frente > 0 ? (2.1 * frente) / Math.tan(s.altura) : 0;
}
const entraSol = (h, declinacao, face) => alcance(h, declinacao, face) >= 1.2;
function horasDeSol(declinacao, face) {
  let total = 0;
  for (let h = 4; h < 20; h += 0.05) if (entraSol(h, declinacao, face)) total += 0.05;
  return total;
}
function declinacaoEm(data) {
  const dia = Math.round((Date.UTC(data.getFullYear(), data.getMonth(), data.getDate()) - Date.UTC(data.getFullYear(), 0, 0)) / 864e5);
  return -23.44 * Math.cos((2 * Math.PI / 365) * (dia + 10));
}

/* ---------- Estado no endereço ----------
   Filtros e imóvel aberto ficam no hash. Assim o botão Voltar e o link
   compartilhado funcionam, inclusive abrindo o arquivo sem servidor. */
const CAMPOS = ["bairro", "ate", "quartos", "luz", "ordem"];
const estado = { bairro: "", ate: "", quartos: "", luz: "", ordem: "", imovel: "" };
let rolagemLista = 0;

function endereco(mudancas = {}) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...estado, ...mudancas })) if (v) p.set(k, v);
  return String(p) ? `#${p}` : "#imoveis";
}
function lerEndereco() {
  const hash = location.hash.slice(1);
  estado.imovel = "";
  if (hash && !hash.includes("=")) return hash; // âncora comum: mantém os filtros
  const p = new URLSearchParams(hash);
  for (const c of CAMPOS) {
    const valor = p.get(c) || "";
    estado[c] = [...$(`#${c}`).options].some((o) => o.value === valor) ? valor : "";
  }
  if (IMOVEIS.some((i) => i.id === p.get("imovel"))) estado.imovel = p.get("imovel");
  return "";
}

/* ---------- Lista ---------- */
const passa = (i, f) =>
  (!f.bairro || i.bairro === f.bairro) && (!f.ate || i.preco <= +f.ate) && (!f.quartos || i.quartos >= +f.quartos) && (!f.luz || i.face === f.luz);
const filtrar = (f = estado) => IMOVEIS.filter((i) => passa(i, f));
const ORDENS = { "": (a, b) => a.preco - b.preco, mensal: (a, b) => mensal(a) - mensal(b), area: (a, b) => b.area - a.area };

/* Símbolo de fachada: o traço grosso é a parede da janela. Norte fica em cima. */
const simbolo = (face) =>
  `<svg class="simbolo" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="5" y="5" width="14" height="14"/><path d="M4 5H20" transform="rotate(${FACES[face].graus} 12 12)"/></svg>`;

const cartao = (i) => `<li><a class="cartao" id="cartao-${i.id}" href="${endereco({ imovel: i.id })}">
  <span class="moldura">${foto(i.fotos[0], "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px", 'loading="lazy" width="720" height="480"')}</span>
  <span class="preco">${reais(i.preco)}</span>
  <h3>${i.nome}</h3>
  <span>${BAIRROS[i.bairro]}, ${i.area} m², ${plural(i.quartos, "quarto", "quartos")}</span>
  <span class="mais">+ ${reais(mensal(i))} por mês</span>
  <span class="selo">${simbolo(i.face)}${FACES[i.face].selo}</span>
</a></li>`;

function mostrarLista() {
  const achados = filtrar().sort(ORDENS[estado.ordem]);
  for (const c of CAMPOS) $(`#${c}`).value = estado[c];
  const ativos = ["bairro", "ate", "quartos", "luz"].filter((c) => estado[c]);
  const texto = plural(achados.length, "imóvel", "imóveis");
  $("#contagem").textContent = achados.length ? `${texto} ${ativos.length ? (achados.length === 1 ? "encontrado" : "encontrados") : "disponíveis"}` : "Nenhum imóvel encontrado";
  $("#ver").textContent = achados.length ? `Ver ${texto}` : "Nenhum imóvel com esses filtros";
  $("#limpar").hidden = !ativos.length;
  $("#cartoes").innerHTML = achados.map(cartao).join("");
  $("#vazio").hidden = achados.length > 0;
  if (!achados.length) mostrarVazio(ativos);
}

/* Lista vazia: em vez de um beco sem saída, mostra qual filtro soltar. */
function mostrarVazio(ativos) {
  const rotulo = { bairro: "Procurar em todos os bairros", ate: "Tirar o limite de preço", quartos: "Aceitar menos quartos", luz: "Aceitar qualquer posição do sol" };
  const saidas = ativos.map((c) => [c, filtrar({ ...estado, [c]: "" }).length]).filter(([, n]) => n);
  $("#vazio").innerHTML = `<h3>Nenhum imóvel atende a tudo isso</h3>
    <p>${saidas.length ? "Mude um ponto da busca e veja o que aparece:" : "Essa combinação está longe do que temos hoje. Limpe os filtros para recomeçar."}</p>
    <div class="saidas">${saidas.map(([c, n]) => `<button type="button" class="secundario" data-soltar="${c}">${rotulo[c]} (${plural(n, "imóvel", "imóveis")})</button>`).join("")}</div>`;
}

function aplicar(mudancas) {
  Object.assign(estado, mudancas);
  history.replaceState(null, "", endereco());
  mostrarLista();
}

function mostrarBarras() {
  const valores = Object.entries(FACES).map(([k, f]) => [f, horasDeSol(INVERNO, k), horasDeSol(VERAO, k)]);
  const barra = (rotulo, classe, n) =>
    `<div class="linha"><span>${rotulo}</span><i class="${classe}" style="--n:${(n / 11) * 100}%"></i><b>${n < 0.1 ? "0 h" : `${n.toFixed(1).replace(".", ",")} h`}</b></div>`;
  $("#barras").innerHTML = valores
    .map(([f, inverno, verao]) => `<div class="face"><h3>Sala para o ${f.nome}</h3>${barra("Inverno", "inverno", inverno)}${barra("Verão", "verao", verao)}</div>`)
    .join("");
}

/* ---------- Ficha ---------- */
function mostrarFicha(i) {
  const f = FACES[i.face];
  const n = filtrar().length;
  $("#vista-ficha").innerHTML = `
  <div class="faixa ficha">
    <a class="voltar" href="${endereco({ imovel: "" })}"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg>Voltar para ${n === 1 ? "o imóvel encontrado" : `os ${n} imóveis`}</a>
    <div class="ficha-topo">
      <div><h1 tabindex="-1">${i.nome}</h1><p>${BAIRROS[i.bairro]}. ${i.andar}.</p></div>
      <p class="valor">${reais(i.preco)}</p>
    </div>
    <div class="galeria fotos-${i.fotos.length}">${i.fotos.map((x, k) => foto(x, k ? "(max-width: 760px) 100vw, 420px" : "(max-width: 760px) 100vw, 1240px")).join("")}</div>
    <div class="ficha-corpo">
      <div><p class="texto">${i.texto}</p><button type="button" data-ir-visita>Agendar visita</button></div>
      <dl>
        <div><dt>Área</dt><dd>${i.area} m²</dd></div>
        <div><dt>Quartos</dt><dd>${i.quartos}</dd></div>
        <div><dt>Vagas</dt><dd>${i.vagas || "Sem vaga"}</dd></div>
        <div><dt>Condomínio</dt><dd>${i.cond ? `${reais(i.cond)} por mês` : "Não tem"}</dd></div>
        <div><dt>IPTU</dt><dd>${reais(i.iptu)} por mês</dd></div>
        <div class="total"><dt>Custo mensal</dt><dd>${reais(mensal(i))}</dd></div>
      </dl>
    </div>
  </div>
  <section class="ceu" aria-labelledby="titulo-relogio"><div class="faixa relogio">
    <div>
      <h2 id="titulo-relogio">A sala está virada para o ${f.nome}</h2>
      <p id="leitura" class="leitura"></p>
      <fieldset class="estacao"><legend>Época do ano</legend>
        <label><input type="radio" name="estacao" value="inverno" checked><span>Inverno</span></label>
        <label><input type="radio" name="estacao" value="verao"><span>Verão</span></label></fieldset>
      <label for="hora">Hora do dia</label>
      <input type="range" id="hora" min="5" max="19" step="0.25" value="${{ N: 10, L: 8, S: 12, O: 16 }[i.face]}">
      <p class="nota">Hora solar, na latitude 25° Sul. Prédios vizinhos e árvores não entram na conta: confira na visita.</p>
    </div>
    <svg id="planta" viewBox="0 0 360 360" role="img" aria-label="Planta da sala com a posição do sol"></svg>
  </div></section>
  <section id="visita" class="faixa visita" aria-labelledby="titulo-visita"></section>`;
  ligarRelogio(i);
  mostrarVisita(i);
}

function ligarRelogio(i) {
  const raiz = $("#vista-ficha"), controle = $("#hora"), planta = $("#planta");
  const C = 180, R = 148, CASA = 58; // centro, raio do horizonte, meia largura da sala
  const ponto = (s) => {
    const r = CASA + 22 + (R - CASA - 22) * (1 - s.altura / (Math.PI / 2));
    return [C + r * Math.sin(s.azimute), C - r * Math.cos(s.azimute)];
  };
  const desenhar = () => {
    const inverno = $("input[name=estacao]:checked", raiz).value === "inverno";
    const dec = inverno ? INVERNO : VERAO, h = +controle.value, s = posicaoSol(h, dec), dia = s.altura > 0;
    const metros = alcance(h, dec, i.face), entra = metros >= 1.2;
    const trilha = [];
    for (let t = 4; t <= 20; t += 0.1) { const p = posicaoSol(t, dec); if (p.altura > 0) trilha.push(ponto(p).map((v) => v.toFixed(1)).join(" ")); }
    const [x, y] = ponto(s);
    // Faixa de luz: desenhada com a janela em cima e girada para a face certa.
    const desvio = s.azimute - FACES[i.face].graus * RAD, fundo = Math.min(metros / 5, 1) * CASA * 2;
    const lado = -Math.tan(desvio) * fundo;
    const luz = entra ? `<path class="luz" d="M${C - 34} ${C - CASA}H${C + 34}L${C + 34 + lado} ${C - CASA + fundo}H${C - 34 + lado}Z"/>` : "";
    planta.innerHTML = `<defs><clipPath id="sala"><rect x="${C - CASA}" y="${C - CASA}" width="${CASA * 2}" height="${CASA * 2}"/></clipPath></defs>
      <circle class="horizonte" cx="${C}" cy="${C}" r="${R}"/><path class="trilha" d="M${trilha.join("L")}"/>
      <g transform="rotate(${FACES[i.face].graus} ${C} ${C})"><rect class="piso" x="${C - CASA}" y="${C - CASA}" width="${CASA * 2}" height="${CASA * 2}"/><g clip-path="url(#sala)">${luz}</g>
      <rect class="parede" x="${C - CASA}" y="${C - CASA}" width="${CASA * 2}" height="${CASA * 2}"/><path class="janela" d="M${C - 34} ${C - CASA}H${C + 34}"/></g>
      <text x="${C}" y="${C + 6}">Sala</text>${dia ? `<circle class="astro" cx="${x}" cy="${y}" r="15"/>` : ""}
      <text class="rumo" x="${C}" y="22">N</text><text class="rumo" x="348" y="${C + 6}">L</text><text class="rumo" x="${C}" y="352">S</text><text class="rumo" x="12" y="${C + 6}">O</text>`;
    const frase = !dia ? "o sol está abaixo do horizonte." : entra ? `o sol entra e alcança ${metros > 5 ? "a sala inteira" : `${metros.toFixed(1).replace(".", ",")} m do piso`}.` : "a sala fica clara, sem sol direto no piso.";
    const total = horasDeSol(dec, i.face).toFixed(1).replace(".", ",").replace(",0", "");
    $("#leitura").innerHTML = `<strong>Às ${hora(h)}, ${frase}</strong> ${inverno ? "No inverno" : "No verão"}, são ${total} horas de sol por dia.`;
    controle.setAttribute("aria-valuetext", `${hora(h)}, ${frase}`);
    planta.setAttribute("aria-label", `Sala com janela para o ${FACES[i.face].nome}. Às ${hora(h)}, ${frase}`);
  };
  controle.addEventListener("input", desenhar);
  $(".estacao", raiz).addEventListener("change", desenhar);
  desenhar();
}

/* ---------- Visita ---------- */
function proximosDias(quantidade) {
  const dias = [], d = new Date();
  d.setHours(12, 0, 0, 0);
  while (dias.length < quantidade) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) dias.push(new Date(d)); // domingo não tem visita
  }
  return dias;
}
const diaCurto = (d) => d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" }).replace(".", "");
const diaLongo = (d) => d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });

function mostrarVisita(i, escolha = {}) {
  const caixa = $("#visita"), dias = proximosDias(6);
  const temSol = [9, 10, 11, 14, 15, 16, 17].some((h) => entraSol(h, declinacaoEm(dias[0]), i.face));
  caixa.innerHTML = `<div><h2 id="titulo-visita" tabindex="-1">Agende a visita</h2>
      <p>Você está marcando <strong>${i.nome}</strong>. ${temSol ? "Os horários com sol ajudam a conferir a luz pessoalmente." : "Nesta época do ano o sol não entra direto nesta sala nos horários de visita."}</p>
      <p class="nota">Simulação: nada é enviado. Em um site real, aqui também entram nome e telefone.</p></div>
    <form novalidate>
      <fieldset aria-describedby="erro-visita"><legend>Dia</legend><div class="opcoes">${dias.map((d, k) => `<label><input type="radio" name="dia" value="${k}" ${escolha.dia === k ? "checked" : ""}><span>${diaCurto(d)}</span></label>`).join("")}</div></fieldset>
      <fieldset aria-describedby="erro-visita"><legend>Horário</legend><div class="opcoes" id="horarios"></div></fieldset>
      <p id="erro-visita" class="erro" role="alert"></p>
      <button type="submit">Simular agendamento</button>
    </form>`;
  const form = $("form", caixa);
  const horarios = () => {
    const k = form.dia.value === "" ? null : +form.dia.value;
    if (k === null) { $("#horarios").innerHTML = "<p>Escolha o dia para ver os horários.</p>"; return; }
    const anterior = form.hora ? +form.hora.value : escolha.hora, dec = declinacaoEm(dias[k]);
    const lista = dias[k].getDay() === 6 ? [9, 10, 11] : [9, 10, 11, 14, 15, 16, 17];
    $("#horarios").innerHTML = lista.map((h) => {
      const ocupado = (h + k * 3 + i.area) % 5 === 0;
      return `<label><input type="radio" name="hora" value="${h}" ${ocupado ? "disabled" : anterior === h ? "checked" : ""}><span>${h}h<small>${ocupado ? "ocupado" : !temSol ? "livre" : entraSol(h, dec, i.face) ? "com sol" : "sem sol"}</small></span></label>`;
    }).join("");
  };
  horarios();
  form.addEventListener("change", (e) => { $("#erro-visita").textContent = ""; if (e.target.name === "dia") horarios(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dia = form.dia.value, h = form.hora ? form.hora.value : "";
    if (dia === "" || !h) {
      $("#erro-visita").textContent = dia === "" ? "Escolha um dia para a visita." : "Escolha um horário para a visita.";
      $(dia === "" ? "input[name=dia]" : "input[name=hora]:not(:disabled)", form).focus();
      return;
    }
    confirmar(i, { dia: +dia, hora: +h }, dias[+dia]);
  });
}

function confirmar(i, escolha, data) {
  const caixa = $("#visita");
  caixa.innerHTML = `<div class="confirmado"><h2 id="titulo-visita" tabindex="-1">Visita simulada para ${diaLongo(data)}, às ${escolha.hora}h</h2>
    <p>${i.nome}, ${BAIRROS[i.bairro]}. Nenhum dado foi enviado. Em um site real, esta tela diria quem vai receber você e como cancelar.</p>
    <div class="saidas"><button type="button" class="secundario" data-remarcar>Mudar dia ou horário</button><a class="botao" href="${endereco({ imovel: "" })}">Ver outros imóveis</a></div></div>`;
  $("[data-remarcar]", caixa).addEventListener("click", () => { mostrarVisita(i, escolha); $("#titulo-visita").focus(); });
  $("#titulo-visita").focus();
}

/* ---------- Navegação entre lista e ficha ---------- */
function navegar() {
  const vinhaDe = $("#vista-ficha").hidden ? "" : $("#vista-ficha").dataset.id;
  const ancora = lerEndereco();
  const imovel = IMOVEIS.find((i) => i.id === estado.imovel);
  $("#vista-lista").hidden = !!imovel;
  $("#vista-ficha").hidden = !imovel;
  mostrarLista();
  if (imovel) {
    $("#vista-ficha").dataset.id = imovel.id;
    document.title = `${imovel.nome} | Casa Norte`;
    mostrarFicha(imovel);
    scrollTo(0, 0);
    $("#vista-ficha h1").focus({ preventScroll: true });
    return;
  }
  document.title = "Casa Norte | Imóveis e posição do sol";
  $("#vista-ficha").innerHTML = "";
  if (vinhaDe && (!ancora || ancora === "imoveis")) {
    // Volta ao mesmo ponto da lista, com o foco no imóvel que estava aberto.
    requestAnimationFrame(() => {
      scrollTo(0, rolagemLista);
      $(`#cartao-${vinhaDe}`)?.focus({ preventScroll: true });
    });
  } else if (ancora) document.getElementById(ancora)?.scrollIntoView();
}

$("#filtros").addEventListener("change", (e) => aplicar({ [e.target.name]: e.target.value }));
$("#filtros").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#imoveis").scrollIntoView();
  $("#titulo-lista").focus({ preventScroll: true });
});
$("#ordem").addEventListener("change", (e) => aplicar({ ordem: e.target.value }));
$("#limpar").addEventListener("click", () => { aplicar({ bairro: "", ate: "", quartos: "", luz: "" }); $("#titulo-lista").focus({ preventScroll: true }); });
$("#vazio").addEventListener("click", (e) => {
  const campo = e.target.dataset.soltar;
  if (campo) { aplicar({ [campo]: "" }); $("#titulo-lista").focus({ preventScroll: true }); }
});
$("#cartoes").addEventListener("click", () => { rolagemLista = scrollY; });
$("#vista-ficha").addEventListener("click", (e) => {
  if ("irVisita" in e.target.dataset) { $("#visita").scrollIntoView(); $("#titulo-visita").focus({ preventScroll: true }); }
});
$(".pular").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); });
addEventListener("hashchange", navegar);
mostrarBarras();
navegar();
