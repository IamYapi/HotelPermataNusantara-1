import React, { createContext, useContext, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);
const AUTH_KEY = "auth";

function readAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeAuth(payload) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
}

function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}

export function AuthProvider({ children }) {
  const initial = readAuth();

  const [token, setToken] = useState(initial?.token || "");
  const [user, setUser] = useState(initial?.user || null);
  const [role, setRole] = useState(initial?.role || "");

  const isAuthenticated = !!token;

  const login = async ({ email, password }) => {
    const res = await api.post("/login", { email, password });

    // response backend harus: { success, message, role, token, user }
    const newToken = res.data?.token || "";
    const newUser = res.data?.user || null;
    const newRole = res.data?.role || newUser?.role || "user";

    if (!newToken) {
      throw new Error("Token tidak ditemukan dari response login.");
    }

    const payload = { token: newToken, user: newUser, role: newRole };
    writeAuth(payload);

    setToken(newToken);
    setUser(newUser);
    setRole(newRole);

    return payload;
  };

  const register = async ({ name, email, password }) => {
    await api.post("/register", { name, email, password });
    return login({ email, password }); // auto login
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } catch {
      // ignore
    } finally {
      clearAuth();
      setToken("");
      setUser(null);
      setRole("");
    }
  };

  const value = useMemo(
    () => ({ token, user, role, isAuthenticated, login, register, logout }),
    [token, user, role, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
