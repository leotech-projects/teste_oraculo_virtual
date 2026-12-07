const botao = document.getElementById("botao");
const contador = document.getElementById("contador");
let cliques = 0;

botao?.addEventListener("click", () => {
  cliques += 1;
  if (contador) contador.textContent = String(cliques);
  console.log("Clique número", cliques);
});
