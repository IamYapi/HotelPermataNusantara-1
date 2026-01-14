import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../style/Auth.css";

export default function Login() {
  const { login, isAuthenticated, role } = useAuth();
  const nav = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  // Kalau sudah login, jangan tampilkan login lagi
  useEffect(() => {
    if (!isAuthenticated) return;

    if (role === "admin") {
      nav("/admin/dashboard", { replace: true });
    } else {
      nav("/", { replace: true });
    }
  }, [isAuthenticated, role, nav]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const result = await login({ email, password });
      const userRole = result?.role;

      if (userRole === "admin") {
        nav("/admin/dashboard", { replace: true });
      } else {
        nav(from, { replace: true });
      }
    } catch (error) {
      setErr(error?.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      {err ? <p className="auth-error">{err}</p> : null}

      <form onSubmit={onSubmit} className="auth-form">
        <div className="auth-field">
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="email"
            required
          />
        </div>

        <div className="auth-field">
          <label>Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="password"
            required
          />
        </div>

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>

      <p className="auth-footer">
        Belum punya akun?{" "}
        <Link to="/register" state={{ from: location.state?.from }}>
          Register
        </Link>
      </p>
    </div>
  );
}
