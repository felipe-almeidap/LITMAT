/* theme.js — tema claro/escuro escolhido pelo usuário.
   Carregar no <head>, ANTES do CSS, para evitar "piscada" de tema errado. */
(() => {
  const KEY = "litmat_theme";
  const root = document.documentElement;

  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const write = (value) => { try { localStorage.setItem(KEY, value); } catch { /* ignora */ } };
  const systemTheme = () =>
    window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const isTheme = (v) => v === "dark" || v === "light";

  const apply = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.title = theme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro";
    });
  };

  // Sem escolha salva, segue a preferência do sistema.
  const saved = read();
  apply(isTheme(saved) ? saved : systemTheme());

  document.addEventListener("DOMContentLoaded", () => {
    apply(root.dataset.theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        write(next);
        apply(next);
      })
    );
  });

  // Mantém várias abas sincronizadas.
  window.addEventListener("storage", (e) => {
    if (e.key === KEY && isTheme(e.newValue)) apply(e.newValue);
  });
})();
