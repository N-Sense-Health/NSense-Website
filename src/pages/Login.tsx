import { useState, type FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";

export default function Login() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setError("");
    setPending(true);
    try {
      await signInWithEmailAndPassword(auth, String(fields.get("email")).trim(), String(fields.get("password")));
      navigate("/");
    } catch {
      setError("We couldn’t sign you in. Check your credentials and try again.");
      setPending(false);
    }
  }

  return (
    <section className="wrap info-page sign-in">
      <p className="eyebrow">NSENSE accounts</p>
      <h1>Sign in.</h1>
      <form onSubmit={handleLogin} className="login-form">
        {error && <p role="alert">{error}</p>}
        <label>Email <input name="email" type="email" autoComplete="username" required /></label>
        <label>Password <input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="button button-dark" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      </form>
      <Link className="text-link" to="/contact">Request access</Link>
    </section>
  );
}
