document.addEventListener("DOMContentLoaded", () => {
  const user = Auth.getSessionUser();
  const nameEl = document.getElementById("user-name");
  if (user && nameEl) nameEl.textContent = user.nome;

  document.getElementById("btn-logout")?.addEventListener("click", Auth.logout);
});