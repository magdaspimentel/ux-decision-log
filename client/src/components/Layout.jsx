import { NavLink, Outlet } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export function Layout() {
  const { logout, user } = useAppContext();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">ProductPulse</p>
          <h1>Feedback Ops</h1>
          <p className="muted">Turn raw user feedback into product decisions.</p>
        </div>

        <nav className="nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/insights">Insights</NavLink>
        </nav>

        <div className="sidebar-footer">
          <p className="muted">Signed in as {user?.email}</p>
          <button className="button button-secondary" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}

