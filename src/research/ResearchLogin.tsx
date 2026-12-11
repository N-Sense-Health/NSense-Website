import { useState, type FormEvent } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { ArrowUpRight, FlaskConical, LockKeyhole } from "lucide-react";
import { researchAuth, researchConfigured } from "./cloud";

export default function ResearchLogin({
  onPreview,
}: {
  onPreview: () => void;
}) {
  const [mode, setMode] = useState<"login" | "create" | "reset">("login");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!researchAuth) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setMessage("");
    try {
      const email = String(data.get("email")).trim().toLowerCase();
      const password = String(data.get("password"));
      if (mode === "reset") {
        await sendPasswordResetEmail(researchAuth, email);
        setMessage(
          "If that account exists, a password reset email has been requested.",
        );
      } else if (mode === "create") {
        const account = await createUserWithEmailAndPassword(
          researchAuth,
          email,
          password,
        );
        await sendEmailVerification(account.user);
      } else {
        await signInWithEmailAndPassword(researchAuth, email, password);
      }
    } catch {
      setMessage(
        "We couldn’t complete that request. Check your details, connection, and account setup, then try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="r-login">
      <a className="r-wordmark" href="https://nsense.co.in">
        <img src="/nsense.svg" alt="" /> NSENSE <span>Research</span>
      </a>
      <div className="r-login-layout">
        <section className="r-login-story">
          <p className="r-eyebrow">
            <FlaskConical size={16} /> A space for the work in progress
          </p>
          <h1>
            Give the next
            <br />
            idea <em>some room.</em>
          </h1>
          <p>
            Connect early thinking to the work that moves it forward. Projects,
            a team board, and a place to map the questions worth exploring.
          </p>
          <div className="r-login-notes" aria-hidden="true">
            <div>
              What should
              <br />
              we explore?<span>Capture the question.</span>
            </div>
            <div>
              Make it
              <br />
              testable.<span>Turn the idea into work.</span>
            </div>
            <div>
              Learn.
              <br />
              Then iterate.<span>Keep the progress visible.</span>
            </div>
          </div>
        </section>
        <section
          className="r-login-panel"
          aria-labelledby="research-login-title"
        >
          <span className="r-lock">
            <LockKeyhole size={22} />
          </span>
          <h2 id="research-login-title">
            {mode === "login"
              ? "Welcome to the lab."
              : mode === "create"
                ? "Set up your account."
                : "Reset your password."}
          </h2>
          <p>
            {researchConfigured
              ? "Use the email address your workspace admin has granted access to."
              : "The private workspace is awaiting account and storage setup. You can explore its sample workspace below."}
          </p>
          <form onSubmit={submit}>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
                disabled={!researchConfigured || pending}
              />
            </label>
            {mode !== "reset" && (
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  minLength={mode === "create" ? 10 : undefined}
                  autoComplete={
                    mode === "create" ? "new-password" : "current-password"
                  }
                  required
                  disabled={!researchConfigured || pending}
                />
              </label>
            )}
            <button
              className="r-button r-primary"
              disabled={!researchConfigured || pending}
            >
              {pending
                ? "Working…"
                : mode === "login"
                  ? "Sign in to research"
                  : mode === "create"
                    ? "Create account"
                    : "Send reset email"}
            </button>
            {message && (
              <p className="r-feedback" role="status">
                {message}
              </p>
            )}
          </form>
          <div className="r-login-links">
            <button
              onClick={() => {
                setMode(mode === "create" ? "login" : "create");
                setMessage("");
              }}
            >
              {mode === "create"
                ? "Back to sign in"
                : "Create an invited account"}
            </button>
            <button
              onClick={() => {
                setMode(mode === "reset" ? "login" : "reset");
                setMessage("");
              }}
            >
              {mode === "reset" ? "Back to sign in" : "Forgot password?"}
            </button>
          </div>
          <div className="r-preview-entry">
            <p>Take a look around with fictional project data.</p>
            <button className="r-button r-secondary" onClick={onPreview}>
              Open sample workspace <ArrowUpRight size={16} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
