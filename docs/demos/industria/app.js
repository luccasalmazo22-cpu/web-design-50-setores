"use strict";

/* ---------- Conteúdo fictício ----------
   Limites em mm e kg. `tol` é a menor tolerância que a máquina garante. */
const MAQUINAS = [
  { nome: "Torno CNC T-20", uso: "Peças pequenas em série", d: 200, l: 400, kg: 30, tol: 0.02 },
  { nome: "Torno CNC T-45", uso: "Peças médias, lotes curtos", d: 450, l: 1000, kg: 180, tol: 0.05 },
  { nome: "Torno convencional C-60", uso: "Peça única e manutenção", d: 600, l: 2000, kg: 900, tol: 0.1 },
  { nome: "Retífica cilíndrica R-30", uso: "Acabamento fino em aço, depois do torno", d: 300, l: 1000, kg: 120, tol: 0.005, retifica: true },
];
/* Densidades usuais, em g/cm³. */
const MATERIAIS = {
  "1045": { nome: "Aço SAE 1045", densidade: 7.85, aco: true },
  "304": { nome: "Aço inox AISI 304", densidade: 8, aco: true },
  "6061": { nome: "Alumínio 6061", densidade: 2.7 },
  "360": { nome: "Latão C360", densidade: 8.5 },
  pom: { nome: "Poliacetal (POM)", densidade: 1.41 },
};
const TOLERANCIAS = { "0.5": "±0,5 mm", "0.1": "±0,1 mm", "0.05": "±0,05 mm", "0.02": "±0,02 mm", "0.01": "±0,01 mm", "": "Ainda não sei" };
const LIMITES = { d: [3, 2000, "O diâmetro"], l: [5, 6000, "O comprimento"], q: [1, 100000, "A quantidade"] };
const PADRAO = { d: "80", l: "300", t: "0.05", m: "1045", q: "50" };
const ESBELTA = 10; // regra prática: acima de 10 diâmetros, a peça pede apoio no meio

const $ = (seletor) => document.querySelector(seletor);
const form = $("#medidas");
const num = (v, casas = 2) => v.toLocaleString("pt-BR", { maximumFractionDigits: casas });
/* Aceita 80,5, 80.5 e 1.200 (ponto de milhar). */
const ler = (texto) => {
  const t = texto.trim().replace(/\s/g, "");
  return /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t) ? +t.replaceAll(".", "").replace(",", ".") : /^\d+([.,]\d+)?$/.test(t) ? +t.replace(",", ".") : NaN;
};
const peso = (v) => (v < 1 ? `${num(v * 1000, 0)} g` : `${num(v, v < 10 ? 2 : 1)} kg`);
let arquivo = "";

/* ---------- Leitura e validação ---------- */
function erroDe(campo) {
  const [min, max, nome] = LIMITES[campo], v = ler(form[campo].value);
  if (!form[campo].value.trim()) return `Preencha este campo com um número.`;
  if (Number.isNaN(v)) return "Use só números, como 80 ou 80,5.";
  if (campo === "q" && !Number.isInteger(v)) return "Use um número inteiro de peças.";
  if (v < min || v > max) return `${nome} precisa ficar entre ${num(min)} e ${num(max)}.`;
  return "";
}
function lerPeca() {
  let valido = true;
  for (const campo of Object.keys(LIMITES)) {
    const erro = erroDe(campo);
    $(`#erro-${campo}`).textContent = erro;
    form[campo].setAttribute("aria-invalid", !!erro);
    if (erro) valido = false;
  }
  if (!valido) return null;
  const p = { d: ler(form.d.value), l: ler(form.l.value), q: ler(form.q.value), t: form.t.value === "" ? null : +form.t.value, material: MATERIAIS[form.m.value] };
  p.kg = (Math.PI / 4) * p.d ** 2 * p.l * p.material.densidade * 1e-6;
  return p;
}

/* ---------- Regras de capacidade ---------- */
const faltas = (maq, p) => [
  p.d > maq.d && `o diâmetro passa ${num(p.d - maq.d)} mm do limite`,
  p.l > maq.l && `o comprimento passa ${num(p.l - maq.l)} mm do limite`,
  p.kg > maq.kg && `o peso passa ${peso(p.kg - maq.kg)} do limite`,
].filter(Boolean);
const lista = new Intl.ListFormat("pt-BR");
const garante = (maq, p) => p.t === null || p.t >= maq.tol;
const tolerancia = (p) => (p.t === null ? "" : `±${num(p.t, 3)} mm`);

function avaliar(p) {
  const tornos = MAQUINAS.filter((m) => !m.retifica), retifica = MAQUINAS.find((m) => m.retifica);
  const cabem = tornos.filter((m) => !faltas(m, p).length), prontos = cabem.filter((m) => garante(m, p));
  const usaRetifica = !prontos.length && cabem.length > 0 && p.material.aco && !faltas(retifica, p).length && garante(retifica, p);
  const apoio = p.l / p.d > ESBELTA ? ` A peça é fina para o comprimento. Vamos apoiar o meio com uma luneta para ela não flexionar.` : "";
  if (prontos.length) return { ok: true, usaRetifica, titulo: "Cabe.", texto: `Faríamos no ${prontos[0].nome}.${p.t === null ? " Falta definir a tolerância para fechar o preço." : ""}${apoio}` };
  if (usaRetifica) return { ok: true, usaRetifica, titulo: "Cabe, em duas etapas.", texto: `${cabem[0].nome} primeiro, depois retífica para chegar a ${tolerancia(p)}.${apoio}` };
  if (cabem.length) {
    const melhor = Math.min(...cabem.map((m) => m.tol));
    return { ok: false, titulo: "Cabe, mas a tolerância não.", texto: `Nessas medidas garantimos ±${num(melhor, 3)} mm. Veja se isso atende à função da peça.` };
  }
  return { ok: false, titulo: "Não cabe.", texto: `Na nossa maior máquina, ${lista.format(faltas(tornos.at(-1), p))}.` };
}

/* ---------- Desenho técnico ----------
   Duas vistas, linha de centro e cotas. Peça muito fina ganha linha de ruptura. */
const seta = (x, y, graus) => `<path class="seta" d="M0 0L-11 -4V4Z" transform="translate(${x} ${y}) rotate(${graus})"/>`;
function desenhar(p) {
  const svg = $("#eixo"), W = Math.max(svg.clientWidth, 280), H = W < 460 ? 250 : 320;
  const esq = 62, topo = 66, vao = 40, livre = W - esq - 20 - vao, alto = H - topo - 30;
  const s = Math.min(livre / (p.l + p.d), alto / p.d);
  let w = p.l * s, h = p.d * s;
  const fina = h < 34, curta = w < 22;
  if (fina) { h = 34; w = livre - h; }
  if (curta) w = 22;
  const x = esq + Math.max(0, (livre - w - h) / 2), cy = topo + alto / 2, y = cy - h / 2, c = Math.min(7, h * 0.12, w * 0.2);
  const x2 = x + w, y2 = y + h, cx = x2 + vao + h / 2, meio = x + w / 2;
  const onda = (dx) => `M${meio + dx} ${y - 5}q7 ${(h + 10) / 4} 0 ${(h + 10) / 2}t0 ${(h + 10) / 2}`;
  const cota = `${num(p.d)}${p.t === null ? "" : ` ±${num(p.t, 3)}`}`;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.style.height = `${H}px`;
  svg.setAttribute("aria-label", `Desenho de um eixo com ${num(p.d)} mm de diâmetro e ${num(p.l)} mm de comprimento${fina || curta ? ", fora de escala" : ""}.`);
  svg.innerHTML = `
    <path class="peca" d="M${x + c} ${y}H${x2 - c}L${x2} ${y + c}V${y2 - c}L${x2 - c} ${y2}H${x + c}L${x} ${y2 - c}V${y + c}Z"/>
    <path class="fina" d="M${x + c} ${y}V${y2}M${x2 - c} ${y}V${y2}"/>
    <circle class="peca" cx="${cx}" cy="${cy}" r="${h / 2}"/><circle class="fina" cx="${cx}" cy="${cy}" r="${h / 2 - c}"/>
    ${fina ? `<path class="vazio" d="${onda(-5)}l10 0${`q7 ${-(h + 10) / 4} 0 ${-(h + 10) / 2}t0 ${-(h + 10) / 2}`}Z"/><path class="fina" d="${onda(-5)}${onda(5)}"/>` : ""}
    <path class="centro" d="M${x - 12} ${cy}H${cx + h / 2 + 12}M${cx} ${y - 12}V${y2 + 12}"/>
    <path class="fina" d="M${x} ${y - 6}V${topo - 34}M${x2} ${y - 6}V${topo - 34}M${x} ${topo - 28}H${x2}M${x - 6} ${y}H${x - 34}M${x - 6} ${y2}H${x - 34}M${x - 28} ${y}V${y2}"/>
    ${w > 60 ? seta(x, topo - 28, 180) + seta(x2, topo - 28, 0) : seta(x, topo - 28, 0) + seta(x2, topo - 28, 180)}${seta(x - 28, y, -90)}${seta(x - 28, y2, 90)}
    <text x="${meio}" y="${topo - 37}">${num(p.l)}</text>
    <text transform="translate(${x - 37} ${cy}) rotate(-90)">Ø ${cota}</text>
    <text class="pe" x="${W - 8}" y="${H - 8}">${fina || curta ? "Fora de escala" : "Em escala"}, medidas em mm</text>`;
  $("#legenda").innerHTML = [["Material", p.material.nome], ["Peso por peça", peso(p.kg)], ["Quantidade", num(p.q)], ["Peso do lote", peso(p.kg * p.q)]]
    .map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("");
}

/* ---------- Máquinas ---------- */
function mostrarMaquinas(p, resultado) {
  const maior = Math.max(...MAQUINAS.map((m) => m.l));
  $("#lista-maquinas").innerHTML = MAQUINAS.map((m) => {
    const falta = faltas(m, p);
    let ok = !falta.length && garante(m, p), texto;
    if (falta.length) texto = `Não cabe: ${lista.format(falta)}.`;
    else if (m.retifica) {
      ok = resultado.usaRetifica;
      texto = ok ? `Entra depois do torno, para chegar a ${tolerancia(p)}.` : p.material.aco ? "Cabe, mas não precisa. O torno já atende." : "Não usamos: aqui só entra aço.";
    } else texto = ok ? "Cabe." : `Cabe, mas não garante ${tolerancia(p)}.`;
    const w = Math.min(p.l, maior * 1.02), h = Math.min(p.d, m.d * 1.3), y = m.d * 0.18;
    return `<li class="${ok ? "serve" : ""}">
      <svg viewBox="-4 0 ${maior + 48} ${m.d * 1.36}" aria-hidden="true"><rect class="area" x="0" y="${y}" width="${m.l}" height="${m.d}"/><rect class="${falta.length ? "passa" : "dentro"}" x="0" y="${y + (m.d - h) / 2}" width="${w}" height="${h}"/><rect class="borda" x="0" y="${y}" width="${m.l}" height="${m.d}"/></svg>
      <div><h3>${m.nome}</h3><p>${m.uso}</p></div>
      <dl><div><dt>Diâmetro até</dt><dd>${num(m.d)} mm</dd></div><div><dt>Comprimento até</dt><dd>${num(m.l)} mm</dd></div><div><dt>Peso até</dt><dd>${m.kg} kg</dd></div><div><dt>Tolerância</dt><dd>±${num(m.tol, 3)} mm</dd></div></dl>
      <p class="resposta">${texto}</p></li>`;
  }).join("");
}

/* ---------- Pedido ---------- */
function mostrarResumo(p, r) {
  $("#resumo").value = [
    "PEDIDO DE ORÇAMENTO (exemplo)",
    `Peça: eixo, diâmetro ${num(p.d)} mm, comprimento ${num(p.l)} mm`,
    `Tolerância: ${tolerancia(p) || "a definir"}`,
    `Material: ${p.material.nome}`,
    `Quantidade: ${num(p.q)}`,
    `Peso estimado: ${peso(p.kg)} por peça, ${peso(p.kg * p.q)} no lote, sem sobremetal`,
    `Capacidade: ${r.titulo} ${r.texto}`,
    `Desenho: ${arquivo || "sem arquivo"}`,
    "Falta informar: acabamento, roscas e furos, tratamento, prazo",
  ].join("\n");
}
const linkAtual = () => `${location.href.split("#")[0]}#${new URLSearchParams(Object.keys(PADRAO).map((k) => [k, form[k].value]))}`;

function atualizar() {
  const p = lerPeca(), invalido = !p;
  document.body.classList.toggle("incompleto", invalido);
  $("#copiar").disabled = $("#copiar-link").disabled = invalido;
  $("#copiado").textContent = "";
  if (invalido) {
    $("#veredito").innerHTML = "<strong>Falta corrigir uma medida.</strong> A resposta abaixo ainda é da medida anterior.";
    $("#veredito").className = "veredito espera";
    return;
  }
  const r = avaliar(p);
  desenhar(p);
  mostrarMaquinas(p, r);
  mostrarResumo(p, r);
  $("#veredito").className = `veredito${r.ok ? "" : " nao"}`;
  $("#veredito").innerHTML = `<strong>${r.titulo}</strong> ${r.texto}`;
  history.replaceState(null, "", linkAtual());
}

/* Copia o texto. Sem permissão (ou em file://), seleciona para a pessoa copiar. */
async function copiar(texto, aviso) {
  try {
    await navigator.clipboard.writeText(texto);
    $("#copiado").textContent = aviso;
  } catch {
    const campo = $("#resumo"), antes = campo.value;
    campo.value = texto;
    campo.focus();
    campo.select();
    $("#copiado").textContent = "O navegador não deixou copiar. O texto está selecionado: use Ctrl+C.";
    campo.addEventListener("blur", () => { campo.value = antes; }, { once: true });
  }
}

/* ---------- Início ---------- */
$("#t").innerHTML = Object.entries(TOLERANCIAS).sort(([a], [b]) => (b || -1) - (a || -1)).map(([v, nome]) => `<option value="${v}">${nome}</option>`).join("");
$("#m").innerHTML = Object.entries(MATERIAIS).map(([v, m]) => `<option value="${v}">${m.nome}</option>`).join("");
function lerEndereco() {
  const h = new URLSearchParams(location.hash.slice(1));
  for (const k of Object.keys(PADRAO)) {
    const v = h.has(k) ? h.get(k) : PADRAO[k];
    const aceito = k === "m" ? v in MATERIAIS : k === "t" ? v in TOLERANCIAS : v.length < 12;
    form[k].value = aceito ? v : PADRAO[k];
  }
}
form.addEventListener("input", atualizar);
form.addEventListener("submit", (e) => e.preventDefault());
$("#copiar").addEventListener("click", () => copiar($("#resumo").value, "Resumo copiado."));
$("#copiar-link").addEventListener("click", () => copiar(linkAtual(), "Link copiado. Quem abrir vê as mesmas medidas."));
$("#arquivo").addEventListener("change", (e) => {
  const f = e.target.files[0], aviso = $("#sobre-arquivo");
  const erro = f && (!/\.(pdf|step|stp|dxf|dwg)$/i.test(f.name) ? "Este tipo de arquivo não serve. Use PDF, STEP, DXF ou DWG." : f.size > 20e6 ? "O arquivo passa de 20 MB. Envie uma versão menor." : "");
  arquivo = f && !erro ? f.name : "";
  if (erro) e.target.value = "";
  aviso.className = erro ? "erro" : "";
  aviso.textContent = erro || (f ? `${f.name} entrou no resumo. O arquivo continua só no seu aparelho.` : "PDF, STEP, DXF ou DWG, até 20 MB. O arquivo não sai do seu aparelho.");
  const p = lerPeca();
  if (p) mostrarResumo(p, avaliar(p));
});
addEventListener("hashchange", () => { if (location.hash.includes("=")) { lerEndereco(); atualizar(); } });
let largura = 0;
new ResizeObserver(([e]) => {
  if (Math.abs(e.contentRect.width - largura) < 1) return;
  largura = e.contentRect.width;
  const p = lerPeca();
  if (p) desenhar(p);
}).observe($(".folha"));
$(".pular").addEventListener("click", (e) => { e.preventDefault(); $("#main").focus(); });
document.querySelectorAll('.topo a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault(); // o endereço guarda as medidas, então a âncora não entra nele
  $(a.getAttribute("href")).scrollIntoView();
}));
lerEndereco();
atualizar();
