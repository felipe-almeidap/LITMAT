const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const clearError = (form) => form.querySelector(".form-error")?.remove();

const showError = (form, message) => {
  clearError(form);
  const el = document.createElement("p");
  el.className = "form-error";
  el.setAttribute("role", "alert");
  el.textContent = message;
  form.prepend(el);
};

const CONFLICT_MSG =
  "Esta conta foi acessada em dois lugares ao mesmo tempo. Por segurança, os dois acessos foram encerrados. Entre novamente.";

const CRYPTO_ERROR =
  "Seu navegador bloqueou a criptografia. Abra o site por HTTPS ou localhost.";

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");

  if ((registerForm || loginForm) && Auth.getSessionUser()) {
    location.replace("cursos.html");
    return;
  }

  if (loginForm && new URLSearchParams(location.search).get("motivo") === "conflito") {
    showError(loginForm, CONFLICT_MSG);
  }

  registerForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError(registerForm);

    const nome = registerForm.querySelector("#reg-nome").value.trim();
    const email = Auth.normalizeEmail(registerForm.querySelector("#reg-email").value);
    const senha = registerForm.querySelector("#reg-senha").value; // sem trim

    if (!nome || !email || !senha) return showError(registerForm, "Preencha todos os campos.");
    if (!EMAIL_RE.test(email)) return showError(registerForm, "Digite um e-mail válido.");
    if (senha.length < MIN_PASSWORD)
      return showError(registerForm, `A senha precisa ter ao menos ${MIN_PASSWORD} caracteres.`);

    const users = Auth.readUsers();
    if (users[email]) return showError(registerForm, "Este e-mail já está cadastrado. Faça login.");

    try {
      const salt = Auth.newSalt();
      const hash = await Auth.hashPassword(senha, salt);
      users[email] = { nome, salt, hash };
      Auth.writeUsers(users);
      Auth.startSession(email);
      location.href = "cursos.html";
    } catch {
      showError(registerForm, CRYPTO_ERROR);
    }
  });

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearError(loginForm);

    const email = Auth.normalizeEmail(loginForm.querySelector("#login-email").value);
    const senha = loginForm.querySelector("#login-senha").value;

    if (!email || !senha) return showError(loginForm, "Preencha e-mail e senha.");

    const wait = Auth.lockRemaining(email);
    if (wait > 0) {
      const min = Math.ceil(wait / 60000);
      return showError(loginForm, `Muitas tentativas. Tente de novo em ${min} min.`);
    }

    const user = Auth.readUsers()[email];
    try {
      const hash = user ? await Auth.hashPassword(senha, user.salt) : null;
      if (!user || hash !== user.hash) {
        Auth.registerFailure(email);
        return showError(loginForm, "E-mail ou senha incorretos.");
      }
      Auth.clearFailures(email);
      if (!Auth.startSession(email).ok) return showError(loginForm, CONFLICT_MSG);
      location.href = "cursos.html";
    } catch {
      showError(loginForm, CRYPTO_ERROR);
    }
  });
});
