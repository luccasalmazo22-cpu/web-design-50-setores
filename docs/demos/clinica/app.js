"use strict";

/* ---------- Conteúdo fictício ----------
   Cada motivo diz quem atende, as etapas em minutos e o que levar. */
const FICHA = [5, "Chegada e ficha de saúde"];
const FIM = [5, "Próximos passos e orçamento por escrito"];
const LEVAR = ["Documento com foto", "Lista dos remédios que você usa", "Radiografias recentes, se tiver"];
const MOTIVOS = {
  dor: { nome: "Dor", quem: "clínico geral, com apoio de endodontista se for caso de canal", urgente: true,
    etapas: [FICHA, [10, "Conversa sobre a dor: quando começou e o que piora"], [15, "Exame e radiografia do dente, se necessária"], [15, "Alívio da dor, quando for possível na hora"], FIM] },
  quebrado: { nome: "Dente quebrado", quem: "clínico geral", urgente: true, levar: ["O pedaço do dente, se encontrou"],
    etapas: [FICHA, [5, "Conversa sobre o que aconteceu"], [10, "Exame e radiografia, se necessária"], [15, "Proteção provisória do dente, quando indicada"], FIM] },
  gengiva: { nome: "Gengiva sangrando", quem: "periodontista",
    etapas: [FICHA, [10, "Conversa sobre escovação e histórico"], [20, "Exame da gengiva, dente por dente"], [10, "Explicação do que foi encontrado"], FIM] },
  revisao: { nome: "Limpeza e revisão", quem: "clínico geral",
    etapas: [FICHA, [5, "Conversa sobre o que mudou desde a última vez"], [10, "Exame completo"], [20, "Limpeza, quando indicada"], FIM] },
  aparelho: { nome: "Aparelho", quem: "ortodontista",
    etapas: [FICHA, [10, "Conversa sobre o que incomoda você"], [15, "Exame, fotos e medidas"], [15, "Explicação das opções e do tempo de cada uma"], FIM] },
  faltando: { nome: "Dente faltando", quem: "especialista em prótese ou implante",
    etapas: [FICHA, [10, "Conversa sobre histórico e saúde geral"], [15, "Exame e pedido de tomografia, se necessária"], [15, "Opções: prótese, ponte ou implante"], FIM] },
  siso: { nome: "Dente do siso", quem: "cirurgião-dentista com atuação em cirurgia", destaque: ["18", "28", "38", "48"],
    etapas: [FICHA, [10, "Conversa sobre dor e histórico"], [10, "Exame e pedido de radiografia panorâmica"], [10, "Explicação: acompanhar ou retirar"], FIM] },
  crianca: { nome: "Consulta de criança", quem: "odontopediatra", infantil: true, levar: ["Caderneta da criança", "Um brinquedo de que ela goste"],
    etapas: [[10, "Chegada e tempo para a criança conhecer a sala"], [5, "Conversa com o responsável"], [15, "Exame, no ritmo da criança"], [5, "Como escovar em casa"], FIM] },
};

const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const estado = { motivo: "dor", dente: "" };

/* ---------- Dentes ----------
   Numeração FDI. O desenho é espelhado: a direita da tela é a direita de quem olha. */
const ADULTO = ["", "Incisivo central", "Incisivo lateral", "Canino", "Primeiro pré-molar", "Segundo pré-molar", "Primeiro molar", "Segundo molar", "Siso"];
const LEITE = ["", "Incisivo central", "Incisivo lateral", "Canino", "Primeiro molar", "Segundo molar"];
const LARGURA = { cima: [0, 8.5, 6.7, 7.6, 7, 6.8, 10, 9.4, 8.6], baixo: [0, 5.6, 6, 6.9, 7, 7.2, 11, 10.5, 10] };
const LARGURA_LEITE = { cima: [0, 6.6, 5.2, 6.8, 7.2, 8.8], baixo: [0, 4.6, 4.8, 5.8, 7.8, 9.8] };
const LADOS = { 1: "em cima, à direita", 2: "em cima, à esquerda", 3: "embaixo, à esquerda", 4: "embaixo, à direita" };
const infantil = () => !!MOTIVOS[estado.motivo].infantil;
const quadrante = (n) => ((+n[0] - 1) % 4) + 1;
const nomeDente = (n) => `${(infantil() ? LEITE : ADULTO)[+n[1]]}${infantil() ? " de leite" : ""}`;

function fileiras() {
  const n = infantil() ? 5 : 8, base = infantil() ? 4 : 0;
  const seq = (q) => Array.from({ length: n }, (_, i) => `${q + base}${i + 1}`);
  return { cima: [...seq(2).reverse(), ...seq(1)], baixo: [...seq(3).reverse(), ...seq(4)] };
}

/* Distribui os dentes ao longo de meia elipse, conforme a largura de cada um. */
function curva(fileira, dentes) {
  const leite = infantil(), larguras = (leite ? LARGURA_LEITE : LARGURA)[fileira];
  const sinal = fileira === "cima" ? -1 : 1, cy = fileira === "cima" ? 272 : 392;
  const rx = leite ? 168 : 206, ry = leite ? 172 : 214;
  const pontos = [];
  for (let i = 0; i <= 600; i++) {
    const a = Math.PI * (1 - i / 600);
    pontos.push([300 + rx * Math.cos(a), cy + sinal * ry * Math.sin(a)]);
  }
  const acumulado = [0];
  for (let i = 1; i < pontos.length; i++) acumulado.push(acumulado[i - 1] + Math.hypot(pontos[i][0] - pontos[i - 1][0], pontos[i][1] - pontos[i - 1][1]));
  const escala = acumulado.at(-1) / dentes.reduce((s, d) => s + larguras[+d[1]], 0);
  let inicio = 0;
  const posicoes = dentes.map((d) => {
    const largura = larguras[+d[1]] * escala, meio = inicio + largura / 2;
    inicio += largura;
    const i = Math.max(1, acumulado.findIndex((v) => v >= meio)), [x, y] = pontos[i];
    const angulo = (Math.atan2(y - pontos[i - 1][1], x - pontos[i - 1][0]) * 180) / Math.PI;
    return { d, x, y, largura, angulo: sinal < 0 ? angulo : angulo + 180 };
  });
  return { posicoes, caminho: `M${pontos.filter((_, i) => i % 12 === 0).map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}` };
}

function desenharDente({ d, x, y, largura, angulo }) {
  const p = +d[1], molar = infantil() ? p >= 4 : p >= 6, pre = !infantil() && (p === 4 || p === 5);
  const w = largura * 0.95, h = molar ? 58 : pre ? 50 : p === 3 ? 50 : 42, r = molar ? 17 : pre ? 18 : 13;
  const sulco = molar ? `M${-w * 0.24} 0H${w * 0.24}M0 ${-h * 0.2}V${h * 0.2}` : pre ? `M${-w * 0.2} 0H${w * 0.2}` : `M${-w * 0.22} ${h * 0.12}H${w * 0.22}`;
  const classe = `dente${estado.dente === d ? " marcado" : ""}${MOTIVOS[estado.motivo].destaque?.includes(d) ? " destaque" : ""}`;
  return `<g class="${classe}" data-dente="${d}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angulo.toFixed(1)})">
    <rect class="base" x="${-w / 2}" y="${-h / 2 + 6}" width="${w}" height="${h}" rx="${r}"/>
    <rect class="coroa" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}"/><path class="sulco" d="${sulco}"/></g>`;
}

function desenharArcada() {
  const f = fileiras(), cima = curva("cima", f.cima), baixo = curva("baixo", f.baixo), d = estado.dente;
  const fio = (c) => `<path class="fio" d="M${c.posicoes.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}"/>${c.posicoes.map((p) => `<rect class="suporte" x="-7" y="-7" width="14" height="14" rx="3" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.angulo.toFixed(1)})"/>`).join("")}`;
  const aparelho = estado.motivo === "aparelho" ? fio(cima) + fio(baixo) : "";
  const linhas = d ? [`Dente ${d}`, nomeDente(d).replace(" de leite", ""), LADOS[quadrante(d)]] : ["Toque no dente", "se souber qual é", ""];
  $("#arcada").innerHTML = `${[cima, baixo].map((c) => `<path class="gengiva-fundo" d="${c.caminho}"/><path class="gengiva" d="${c.caminho}"/>`).join("")}
    ${[...cima.posicoes, ...baixo.posicoes].map(desenharDente).join("")}${aparelho}
    <text class="rotulo" x="300" y="322">${linhas[0]}</text><text x="300" y="352">${linhas[1]}</text><text x="300" y="380">${linhas[2]}</text>
    <text class="lado" x="6" y="654">Sua esquerda</text><text class="lado fim" x="594" y="654">Sua direita</text>`;
  $("#arcada").setAttribute("aria-label", `Desenho dos dentes, como no espelho. ${d ? `Marcado: ${nomeDente(d)}, ${LADOS[quadrante(d)]}.` : "Nenhum dente marcado."}`);
}

function preencherLista() {
  const f = fileiras(), todos = [...f.cima, ...f.baixo];
  $("#dente").innerHTML = `<option value="">Não sei dizer qual</option>${[1, 2, 4, 3].map((q) => `<optgroup label="${LADOS[q][0].toUpperCase()}${LADOS[q].slice(1)}">${todos.filter((d) => quadrante(d) === q).sort().map((d) => `<option value="${d}">${nomeDente(d)} (${d})</option>`).join("")}</optgroup>`).join("")}`;
  $("#dente").value = estado.dente;
}

/* ---------- Roteiro da consulta ---------- */
const duracao = (m) => m.etapas.reduce((s, [min]) => s + min, 0);
function mostrarConsulta() {
  const m = MOTIVOS[estado.motivo];
  $("#resumo").innerHTML = `Motivo: <strong>${m.nome.toLowerCase()}</strong>. Leva cerca de <strong>${duracao(m)} minutos</strong>. Quem atende: ${m.quem}.`;
  $("#etapas").innerHTML = m.etapas.map(([min, texto]) => `<li style="--min:${min}"><b>${min} min</b><span>${texto}</span></li>`).join("");
  $("#urgencia").hidden = !m.urgente;
  $("#levar").innerHTML = [...LEVAR, ...(m.levar || [])].map((x) => `<li>${x}</li>`).join("");
}

/* ---------- Agenda ---------- */
function proximosDias(quantidade) {
  const dias = [], d = new Date();
  d.setHours(12, 0, 0, 0);
  while (dias.length < quantidade) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) dias.push(new Date(d));
  }
  return dias;
}
const diaCurto = (d) => d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" }).replace(".", "");
const diaLongo = (d) => d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const opcao = (nome, valor, texto, extra = "") => `<label><input type="radio" name="${nome}" value="${valor}" ${extra}><span>${texto}</span></label>`;

function mostrarAgenda(escolha = {}) {
  const caixa = $("#caixa-agenda"), dias = proximosDias(6);
  caixa.innerHTML = `<div><h2 id="titulo-agenda" tabindex="-1">Escolha o horário</h2>
      <p>O motivo que você marcou reserva o tempo certo na agenda.</p>
      <p class="nota">Simulação: nada é enviado. Em um site real, aqui entram nome e telefone. Detalhes de saúde ficam para o atendimento, em canal protegido.</p></div>
    <form novalidate>
      <fieldset aria-describedby="erro-agenda"><legend>Dia</legend><div class="opcoes">${dias.map((d, k) => opcao("dia", k, diaCurto(d), escolha.dia === k ? "checked" : "")).join("")}</div></fieldset>
      <fieldset aria-describedby="erro-agenda"><legend>Horário</legend><div class="opcoes" id="horarios"></div></fieldset>
      <p id="erro-agenda" class="erro" role="alert"></p>
      <button type="submit">Simular agendamento</button></form>`;
  const form = $("form", caixa);
  const horarios = () => {
    if (form.dia.value === "") { $("#horarios").innerHTML = "<p>Escolha o dia para ver os horários.</p>"; return; }
    const k = +form.dia.value, anterior = form.hora ? form.hora.value : escolha.hora;
    const lista = dias[k].getDay() === 6 ? ["8h", "9h", "10h", "11h"] : ["8h", "9h", "10h", "11h", "14h", "15h", "16h", "17h"];
    $("#horarios").innerHTML = lista.map((h) => {
      const ocupado = (parseInt(h) * 2 + k) % 5 === 0;
      return opcao("hora", h, `${h}${ocupado ? "<small>ocupado</small>" : ""}`, ocupado ? "disabled" : anterior === h ? "checked" : "");
    }).join("");
  };
  horarios();
  form.addEventListener("change", (e) => { $("#erro-agenda").textContent = ""; if (e.target.name === "dia") horarios(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dia = form.dia.value, h = form.hora ? form.hora.value : "";
    if (dia === "" || !h) {
      $("#erro-agenda").textContent = dia === "" ? "Escolha um dia para a consulta." : "Escolha um horário para a consulta.";
      $(dia === "" ? "input[name=dia]" : "input[name=hora]:not(:disabled)", form).focus();
      return;
    }
    confirmar({ dia: +dia, hora: h }, dias[+dia]);
  });
}

function confirmar(escolha, data) {
  const m = MOTIVOS[estado.motivo], d = estado.dente;
  $("#caixa-agenda").innerHTML = `<div class="confirmado"><h2 id="titulo-agenda" tabindex="-1">Consulta simulada para ${diaLongo(data)}, às ${escolha.hora}</h2>
    <p>${m.nome}${d ? `, ${nomeDente(d).toLowerCase()} (${d})` : ""}. Reserve ${duracao(m)} minutos. Quem atende: ${m.quem}.</p>
    <p class="nota">Nenhum dado foi enviado. Em um site real, esta tela diria como cancelar e quando chega o lembrete.</p>
    <button type="button">Mudar dia ou horário</button></div>`;
  $("#caixa-agenda button").addEventListener("click", () => { mostrarAgenda(escolha); $("#titulo-agenda").focus(); });
  $("#titulo-agenda").focus();
}

/* ---------- Ligações ---------- */
function marcar(d) {
  estado.dente = d;
  $("#dente").value = d;
  desenharArcada();
}
$("#motivos .opcoes").innerHTML = Object.entries(MOTIVOS).map(([k, m]) => opcao("motivo", k, m.nome, k === estado.motivo ? "checked" : "")).join("");
$("#motivos").addEventListener("change", (e) => {
  const antes = infantil();
  estado.motivo = e.target.value;
  if (antes !== infantil()) estado.dente = ""; // a numeração muda entre adulto e criança
  preencherLista();
  desenharArcada();
  mostrarConsulta();
  if ($(".confirmado")) mostrarAgenda();
});
$("#arcada").addEventListener("click", (e) => {
  const d = e.target.closest("[data-dente]")?.dataset.dente;
  if (d) marcar(d === estado.dente ? "" : d);
});
$("#dente").addEventListener("change", (e) => marcar(e.target.value));
$(".pular").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); });
preencherLista();
desenharArcada();
mostrarConsulta();
mostrarAgenda();
