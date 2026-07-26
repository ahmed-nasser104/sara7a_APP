import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <p className="brand-mark compact">Sara7a</p>
        <button type="button" className="logout-btn" onClick={logout} disabled={loading}>
          {loading ? "Signing out…" : "Sign out"}
        </button>
      </header>

      <section className="dashboard-panel">
        <h1>Welcome back, {user?.name || "friend"}.</h1>
        <p>You are signed in. Your Google account is linked to this Sara7a profile.</p>

        <dl className="profile-list">
          <div>
            <dt>Name</dt>
            <dd>{user?.name || "—"}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user?.email || "—"}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{user?.isActive ? "Active" : "Inactive"}</dd>
          </div>
          <div>
            <dt>Email confirmed</dt>
            <dd>{user?.emailConfirmed ? "Yes" : "No"}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
