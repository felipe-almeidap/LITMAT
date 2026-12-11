const Auth = (() => {
  const USERS_KEY = "litmat_users";
  const ATTEMPTS_KEY = "litmat_attempts";
  const SESSION_KEY = "litmat_session"; 
  const ACTIVE_KEY = "litmat_active";  

  const MAX_ATTEMPTS = 5;
  const LOCK_MS = 5 * 60 * 1000;
  const HEARTBEAT_MS = 60000;  
  const ALIVE_MS = 180000;  

  const readJSON = (storage, key, fallback) => {
    try {
      return JSON.parse(storage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };

  const normalizeEmail = (email) => email.trim().toLowerCase();

  const readUsers = () => {
    const data = readJSON(localStorage, USERS_KEY, {});
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  };
  const writeUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const toHex = (buffer) =>
    [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));

  const hashPassword = async (password, salt) => {
    if (!window.crypto?.subtle) throw new Error("NO_CRYPTO");
    const data = new TextEncoder().encode(salt + password);
    return toHex(await crypto.subtle.digest("SHA-256", data));
  };
  
  function normalizeRecoveryCode(code) {
    return String(code || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
  }

  function formatRecoveryCode(raw) {
    const clean = normalizeRecoveryCode(raw);
    return clean.match(/.{1,4}/g)?.join("-") || "";
  }

  async function generateRecoveryBundle() {
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let rawcode = "";
    for (let i = 0; i < bytes.length; i++) {
      rawcode += alphabet[bytes[i] % alphabet.length];
    }

  const recSalt = newSalt();
  const recHash = await hashPassword(normalizeRecoveryCode(rawcode), recSalt);

  return {
    code: formatRecoveryCode(rawcode),
    recSalt,
    recHash,
  };
}

  const readAttempts = () => readJSON(localStorage, ATTEMPTS_KEY, {});

  const lockRemaining = (email) => {
    const lockedUntil = readAttempts()[email]?.lockedUntil || 0;
    return Math.max(0, lockedUntil - Date.now());
  };

  const registerFailure = (email) => {
    const all = readAttempts();
    let entry = all[email] || { count: 0, lockedUntil: 0 };
    if (entry.lockedUntil && entry.lockedUntil <= Date.now()) {
      entry = { count: 0, lockedUntil: 0 };
    }
    entry.count += 1;
    if (entry.count >= MAX_ATTEMPTS) {
      entry = { count: 0, lockedUntil: Date.now() + LOCK_MS };
    }
    all[email] = entry;
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(all));
  };

  const clearFailures = (email) => {
    const all = readAttempts();
    delete all[email];
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(all));
  };

  const readActive = () => readJSON(localStorage, ACTIVE_KEY, {});
  const writeActive = (active) => localStorage.setItem(ACTIVE_KEY, JSON.stringify(active));
  const getSession = () => readJSON(sessionStorage, SESSION_KEY, null);

  const isSessionValid = (session) =>
    !!session && readActive()[session.email]?.sid === session.sid;

  const getSessionUser = () => {
    const session = getSession();
    const user = session ? readUsers()[session.email] : null;
    return user && isSessionValid(session) ? { email: session.email, nome: user.nome } : null;
  };

  const startSession = (email) => {
    const active = readActive();
    const entry = active[email];
    const current = getSession();
    const isAlive = entry && Date.now() - entry.lastSeen < ALIVE_MS;
    const isMine = current && current.email === email && current.sid === entry?.sid;

    if (isAlive && !isMine) {
      delete active[email];
      writeActive(active);
      sessionStorage.removeItem(SESSION_KEY);
      return { ok: false, conflict: true };
    }

    const sid = newSalt();
    active[email] = { sid, lastSeen: Date.now() };
    writeActive(active);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email, sid }));
    return { ok: true };
  };

  const endSession = () => {
    const session = getSession();
    if (session) {
      const active = readActive();
      if (active[session.email]?.sid === session.sid) {
        delete active[session.email];
        writeActive(active);
      }
    }
    sessionStorage.removeItem(SESSION_KEY);
  };

  const forceLogout = (reason) => {
    sessionStorage.removeItem(SESSION_KEY);
    location.replace("login.html" + (reason ? `?motivo=${reason}` : ""));
  };

  const logout = () => {
    endSession();
    location.replace("login.html");
  };

  let monitoring = false;
  const startMonitor = () => {
    if (monitoring) return;
    monitoring = true;

    const check = () => {
      const session = getSession();
      if (!session) return forceLogout();
      if (!isSessionValid(session)) return forceLogout("conflito");
      return true;
    };

    const beat = () => {
      if (!check()) return;
      const session = getSession();
      const active = readActive();
      active[session.email].lastSeen = Date.now();
      writeActive(active);
    };

    beat();
    setInterval(beat, HEARTBEAT_MS);
    window.addEventListener("storage", (e) => { if (e.key === ACTIVE_KEY) check(); });
    window.addEventListener("pageshow", beat);
    window.addEventListener("pagehide", () => {
      // Aba fechando: marca como inativa (se for refresh, o beat() restaura)
      const session = getSession();
      const active = readActive();
      if (session && active[session.email]?.sid === session.sid) {
        active[session.email].lastSeen = 0;
        writeActive(active);
      }
    });
  };

  const requireAuth = () => {
    if (!getSessionUser()) {
      location.replace("login.html");
      return;
    }
    startMonitor();
  };

  return {
    normalizeEmail, readUsers, writeUsers, newSalt, hashPassword,
    lockRemaining, registerFailure, clearFailures,
    getSessionUser, startSession, requireAuth, logout,
  };
})();
