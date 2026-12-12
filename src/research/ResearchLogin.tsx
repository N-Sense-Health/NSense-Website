import { useState, type FormEvent } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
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
          <div className="wb-login-label">
            <span>NSENSE RESEARCH</span>
            <span>PRIVATE WORKSPACE ↗</span>
          </div>
          <h1>
            Projects.
            <br />
            Ideas.
            <br />
            <span>Progress.</span>
          </h1>
          <p>The shared workspace for the people building NSENSE.</p>
          <div className="wb-login-index">
            <span>01 / Plan the work</span>
            <span>02 / Map the questions</span>
            <span>03 / Keep it moving</span>
          </div>
          <img className="wb-login-mark" src="/nsense.svg" alt="" />
        </section>
        <section
          key={mode}
          className="r-login-panel"
          aria-labelledby="research-login-title"
        >
          <span className="r-lock">
            <LockKeyhole size={22} />
          </span>
          <h2 id="research-login-title">
            {mode === "login"
              ? "Sign in to Research."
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
