// Confere as contas das demonstrações. Execute: node --test tests/regras.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

/* Executa só o começo do script, antes da parte que desenha a página. */
function carregar(arquivo, ate, nomes) {
  const fonte = readFileSync(new URL(`../docs/demos/${arquivo}`, import.meta.url), "utf-8");
  const fim = fonte.indexOf(ate);
  assert.ok(fim > 0, `marcador ausente em ${arquivo}: ${ate}`);
  return new Function("document", `${fonte.slice(0, fim)}; return { ${nomes} };`)({ querySelector: () => null });
}

test("usinagem: capacidade, tolerância e peso", () => {
  const { MAQUINAS, MATERIAIS, avaliar, faltas, ler, peso } = carregar("industria/app.js", "/* ---------- Desenho técnico", "MAQUINAS, MATERIAIS, avaliar, faltas, ler, peso");
  const peca = (d, l, t, m = "1045") => ({ d, l, t, material: MATERIAIS[m], kg: (Math.PI / 4) * d ** 2 * l * MATERIAIS[m].densidade * 1e-6 });
  assert.equal(peso(peca(80, 300, 0.05).kg), "11,8 kg");
  assert.equal(avaliar(peca(80, 300, 0.05)).titulo, "Cabe.");
  assert.match(avaliar(peca(80, 300, 0.05)).texto, /T-20/);
  assert.match(avaliar(peca(80, 900, 0.05)).texto, /T-45.*luneta/);
  assert.equal(avaliar(peca(80, 300, 0.01)).usaRetifica, true);
  assert.equal(avaliar(peca(80, 300, 0.01, "6061")).ok, false);
  assert.equal(avaliar(peca(700, 2500, 0.1)).titulo, "Não cabe.");
  assert.equal(avaliar(peca(200, 400, null, "pom")).ok, true);
  assert.equal(faltas(MAQUINAS[0], peca(200, 400, 0.05)).length, 1); // só o peso passa
  assert.deepEqual(["80,5", "80.5", "1.200", "1.200,5", " 80 "].map(ler), [80.5, 80.5, 1200, 1200.5, 80]);
  assert.ok(["", "abc", "-5", "1e3", "8,"].every((t) => Number.isNaN(ler(t))));
});

test("imobiliária: horas de sol por lado da janela", () => {
  const { horasDeSol, INVERNO, VERAO } = carregar("imobiliaria/app.js", "/* ---------- Estado", "horasDeSol, INVERNO, VERAO");
  const horas = (declinacao) => ["N", "L", "O", "S"].map((face) => horasDeSol(declinacao, face));
  const [n, l, o, s] = horas(INVERNO);
  assert.ok(n > 10 && s === 0 && Math.abs(l - o) < 0.2, "no inverno, só o sul fica sem sol");
  const [N, L, O, S] = horas(VERAO);
  assert.ok(N === 0 && S > 3 && L > 4 && Math.abs(L - O) < 0.2, "no verão, o norte fica sem sol direto");
});
