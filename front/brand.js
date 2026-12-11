document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-nome]").forEach((el) => {
    el.textContent = CONFIG.nome;
  });
  document.querySelectorAll("[data-rodape]").forEach((el) => {
    el.textContent = CONFIG.rodape;
  });
  document.title += " - " + CONFIG.nome;
});