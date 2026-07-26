import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function App() {
  if (!googleClientId) {
    return (
      <main className="login-page">
        <section className="login-stage">
          <p className="brand-mark">Sara7a</p>
          <p className="login-error">Missing VITE_GOOGLE_CLIENT_ID in .env</p>
        </section>
      </main>
    );
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}
