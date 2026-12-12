"use strict";
document.querySelectorAll("form[data-demo]").forEach(form=>{
 form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const status=form.querySelector("[role=status]");
  status.textContent="Simulação concluída. Nenhuma informação foi enviada.";
  form.reset();
 });
});
const filters=document.querySelector("[data-filters]");
if(filters){
 const area=filters.querySelector("#area");
 const budget=filters.querySelector("#budget");
 const cards=[...document.querySelectorAll("[data-price]")];
 const update=()=>{
  let count=0;
  for(const card of cards){
   card.hidden=!( (!area.value||card.dataset.area===area.value)&&(!budget.value||Number(card.dataset.price)<=Number(budget.value)) );
   if(!card.hidden)count++;
  }
  document.querySelector("#results").textContent=count?count+" imóveis encontrados.":"Nenhum imóvel corresponde aos filtros.";
 };
 filters.addEventListener("change",update);
 filters.addEventListener("reset",()=>setTimeout(update,0));
 update();
}