const AUTH_KEY = "babybook_session";

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY));
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(AUTH_KEY);
}

function requireAuth(redirectTo = "index.html") {
  if (!getSession()) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

function login(userId, password) {
  const user = DEMO_USERS.find(
    (u) => u.id === userId.trim().toLowerCase() && u.password === password
  );
  if (!user) return null;
  const session = { id: user.id, role: user.role, name: user.name };
  setSession(session);
  return session;
}

function logout() {
  clearSession();
  window.location.href = "index.html";
}

function redirectAfterLogin(session) {
  if (session.role === "doctor") {
    window.location.href = "patients.html";
  } else {
    window.location.href = "home.html";
  }
}
