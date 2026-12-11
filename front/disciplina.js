document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id");
  const c = CONFIG.cursos.find((x) => x.id === id);
  if (!c) return location.replace("cursos.html");

  document.title = c.titulo; // o brand.js acrescenta " - nome"

  const el = (tag, cls, texto) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto !== undefined) e.textContent = texto;
    return e;
  };

  // Cabeçalho do curso
  const hero = el("section", "course-hero");
  const meta = el("div", "course-meta");
  meta.append(el("span", "", "Professor: " + c.professor), el("span", "", "Duração: " + c.horas + " horas"));
  hero.append(el("h1", "", c.titulo), el("p", "", c.subtitulo), meta);

  // O que você vai aprender
  const aprender = el("div", "course-card course-card--static course-block");
  const lista = el("ul", "course-list");
  c.aprender.forEach((t) => lista.append(el("li", "", t)));
  aprender.append(el("h3", "", "O que você vai aprender"), lista);

  // Ementa
  const grade = el("div", "courses-grid course-block");
  c.modulos.forEach((m, i) => {
    const card = el("div", "course-card course-card--static");
    card.append(el("h3", "", `Módulo ${i + 1}: ${m.titulo} (${m.horas}h)`), el("p", "", m.texto));
    grade.append(card);
  });

  // Chamada final
  const cta = el("div", "course-card course-card--static course-card--cta");
  const botao = el("a", "btn btn-cta", "Iniciar módulo 1");
  botao.href = "#";
  cta.append(el("h3", "", "Pronto para começar?"), el("p", "", c.chamada), botao);

  document.getElementById("curso").append(hero, aprender, el("h2", "", "Ementa detalhada"), grade, cta);
});