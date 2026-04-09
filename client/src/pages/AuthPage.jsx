import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export function AuthPage() {
  const { isAuthenticated, login, register } = useAppContext();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (mode === "login") {
        await login({
          email: values.email,
          password: values.password,
        });
      } else {
        await register(values);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">ProductPulse MVP</p>
        <h1>Turn feedback into UX decisions</h1>
        <p className="muted">
          Sign in to review product feedback, group recurring issues, and track what the team will do next.
        </p>

        <div className="auth-toggle">
          <button
            className={mode === "login" ? "button" : "button button-secondary"}
            type="button"
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={mode === "register" ? "button" : "button button-secondary"}
            type="button"
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <form className="stack" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label>
              Name
              <input
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="Product team lead"
              />
            </label>
          )}

          <label>
            Email
            <input
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="demo@productpulse.app"
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              placeholder="demo1234"
              required
            />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button className="button" type="submit" disabled={submitting}>
            {submitting ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
          </button>
        </form>

        <div className="mini-card">
          <strong>Demo account</strong>
          <p className="muted">Email: demo@productpulse.app</p>
          <p className="muted">Password: demo1234</p>
        </div>
      </section>
    </div>
  );
}

