import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, loading, error, setError, loginWithGoogle } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  async function handleGoogleSuccess(credentialResponse) {
    const idToken = credentialResponse?.credential;
    if (!idToken) {
      setError("Google did not return a valid credential");
      return;
    }

    try {
      await loginWithGoogle(idToken);
      navigate("/dashboard", { replace: true });
    } catch {
      // error already stored in context
    }
  }

  return (
    <main className="login-page">
      <div className="login-atmosphere" aria-hidden="true" />

      <section className="login-stage">
        <p className="brand-mark">Sara7a</p>
        <h1 className="login-headline">Honest words, quietly shared.</h1>
        <p className="login-support">
          Sign in with Google to open your private inbox and receive anonymous messages.
        </p>

        <div className="login-actions">
          <div className={`google-wrap ${loading ? "is-loading" : ""}`}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError("Google sign-in was cancelled or failed")}
              useOneTap={false}
              theme="outline"
              size="large"
              text="continue_with"
              shape="rectangular"
              width="320"
            />
          </div>

          {loading && <p className="login-status">Connecting to Sara7a…</p>}
          {error && <p className="login-error" role="alert">{error}</p>}
        </div>
      </section>
    </main>
  );
}
