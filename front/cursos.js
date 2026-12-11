document.addEventListener("DOMContentLoaded", () => {
  const user = Auth.getSessionUser();
  const nameEl = document.getElementById("user-name");
  if (user && nameEl) nameEl.textContent = user.nome;

  document.getElementById("btn-logout")?.addEventListener("click", Auth.logout);

 const grid = document.getElementById("cursos-grid");
 if (!grid) return;

  CONFIG.cursos.forEach((c) => {
    const card = document.createElement("div");
    card.className = "course-card";

    const texto = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = c.nomeCurto;
    const p = document.createElement("p");
    p.textContent = c.resumo;
    texto.append(h3, p);

    const link = document.createElement("a");
    link.className = "btn btn-cta";
    link.href = "disciplina.html?id=" + encodeURIComponent(c.id);
    link.textContent = "Acessar curso";

    card.append(texto, link);
    grid.append(card);
  });
 });