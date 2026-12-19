import { useState, type FormEvent } from "react";
import { registerUser, loginUser, resetUserPassword } from "../lib/auth";

type AuthMode = "login" | "register" | "forgot";
interface AuthPageProps {
  initialMode?: AuthMode;
}

function AuthPage({ initialMode = "login" }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "register") {
        await registerUser(name.trim(), email.trim(), password);
      } else if (mode === "login") {
        await loginUser(email.trim(), password);
      } else {
        await resetUserPassword(email.trim());
        setSuccess("Password reset email sent. Please check your inbox.");
      }
    } catch (err: unknown) {
      const firebaseError = err as { code?: string };

      switch (firebaseError.code) {
        case "auth/email-already-in-use":
          setError("This email is already registered. Please log in.");
          break;
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;
        case "auth/weak-password":
          setError("Your password must contain at least 6 characters.");
          break;
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
          setError("Incorrect email or password.");
          break;
        case "auth/too-many-requests":
          setError("Too many attempts. Please try again later.");
          break;
        default:
          setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const changeMode = (newMode: AuthMode) => {
    setMode(newMode);
    setError("");
    setSuccess("");
  };

  return (
    <main className="auth-page">
      {/* BRAND PANEL */}

      <section className="auth-brand-panel">
        <div className="auth-brand">
          LINGOTIVA<span>.</span>
        </div>

        <div className="auth-brand-content">
          <span className="section-label">LEARN BEYOND BORDERS</span>

          <h1>
            Your next language.
            <br />
            Your next opportunity.
          </h1>

          <p>
            Discover new languages, build confidence, and connect with a world
            of opportunities. Your learning journey starts here.
          </p>
        </div>

        <div className="auth-brand-decoration"></div>

        <div className="auth-brand-footer">
          © {new Date().getFullYear()} LINGOTIVA. All rights reserved.
        </div>
      </section>

      {/* AUTHENTICATION FORM */}

      <section className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            LINGOTIVA<span>.</span>
          </div>

          {mode === "login" && (
            <>
              <h2>Welcome back</h2>
              <p className="auth-description">
                Sign in to continue your language-learning journey.
              </p>
            </>
          )}

          {mode === "register" && (
            <>
              <h2>Create your account</h2>
              <p className="auth-description">
                Join LINGOTIVA and start learning beyond borders.
              </p>
            </>
          )}

          {mode === "forgot" && (
            <>
              <h2>Reset your password</h2>
              <p className="auth-description">
                Enter your email address and we'll send you a password reset
                link.
              </p>
            </>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === "register" && (
              <div className="auth-field">
                <label htmlFor="auth-name">Full name</label>
                <input
                  id="auth-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email address</label>
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            {mode !== "forgot" && (
              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={
                    mode === "register" ? "new-password" : "current-password"
                  }
                  minLength={6}
                  required
                />
              </div>
            )}

            {mode === "login" && (
              <button
                type="button"
                className="auth-forgot"
                onClick={() => changeMode("forgot")}
              >
                Forgot password?
              </button>
            )}

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-success" role="status">
                {success}
              </div>
            )}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : mode === "login"
                  ? "Sign in"
                  : mode === "register"
                    ? "Create account"
                    : "Send reset link"}
            </button>
          </form>

          <div className="auth-switch">
            {mode === "login" && (
              <>
                Don't have an account?{" "}
                <button onClick={() => changeMode("register")}>Sign up</button>
              </>
            )}

            {mode === "register" && (
              <>
                Already have an account?{" "}
                <button onClick={() => changeMode("login")}>Sign in</button>
              </>
            )}

            {mode === "forgot" && (
              <button onClick={() => changeMode("login")}>
                Back to sign in
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AuthPage;
