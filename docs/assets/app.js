"use strict";

/* Filtro das 50 perguntas. Sem JavaScript, a lista aparece inteira. */
const filtro = document.querySelector("#filtro");
const itens = [...document.querySelectorAll("#lista li")];
const simples = (texto) => texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const textos = itens.map((li) => simples(li.textContent));

function filtrar() {
  const palavras = simples(filtro.value).split(/\s+/).filter(Boolean);
  let total = 0;
  itens.forEach((li, i) => {
    li.hidden = !palavras.every((p) => textos[i].includes(p));
    if (!li.hidden) total++;
  });
  document.querySelector("#vazio").hidden = total > 0;
  document.querySelector("#contagem").textContent = palavras.length ? `${total} de ${itens.length}` : "";
}
filtro.addEventListener("input", filtrar);
document.querySelector("#limpar").addEventListener("click", () => {
  filtro.value = "";
  filtrar();
  filtro.focus();
});
