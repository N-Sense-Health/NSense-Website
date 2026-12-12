import { MotionPreference } from "../context/PublicMotion";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const location = useLocation();
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  async function handleSignOut() {
    setError(false);
    try {
      await signOut();
    } catch {
      setError(true);
    }
  }

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-nav"
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Main"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              document
                .querySelector<HTMLButtonElement>(".menu-toggle")
                ?.focus();
            }
          }}
        >
          <NavLink to="/patients">For patients</NavLink>
          <NavLink to="/platform">For clinics</NavLink>
          <NavLink to="/features">Feature plan</NavLink>
          <NavLink to="/security">Privacy & consent</NavLink>
          <MotionPreference />
          {!loading &&
            (user ? (
              <button
                className="button button-outline"
                type="button"
                onClick={handleSignOut}
              >
                Sign out
              </button>
            ) : (
              <Link className="button button-outline" to="/login">
                Sign in
              </Link>
            ))}
          {error && <span role="alert">Couldn’t sign out. Try again.</span>}
        </nav>
      </div>
    </header>
  );
}
