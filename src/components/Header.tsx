import { useState, useEffect } from "react";
import { motion, useScroll } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 20);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const navLinks = [
    { name: "Platform", path: "/platform" },
    { name: "Technology", path: "/technology" },
    { name: "Security", path: "/security" },
    { name: "Documentation", path: "/documentation" },
    { name: "About", path: "/about" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b backdrop-blur-sm",
        isScrolled
          ? "bg-slate-950/90 border-slate-800 py-3 shadow-[0_18px_60px_rgba(15,23,42,0.9)]"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center group-hover:bg-teal-400 transition-colors shadow-[0_0_25px_rgba(45,212,191,0.6)]">
            <span className="font-sans font-bold text-white text-lg tracking-tighter">N</span>
          </div>
          <span className="text-xl font-semibold tracking-tight text-slate-50">NSense</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "transition-colors hover:text-teal-300",
                location.pathname === link.path ? "text-teal-300 font-semibold" : ""
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="/nnsense.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex text-sm font-medium text-slate-300 hover:text-teal-300"
          >
            Download PDF
          </a>
          <Link to="/login" className="hidden md:block text-sm font-medium text-slate-300 hover:text-slate-50">
            Log in
          </Link>
          <button className="px-5 py-2 rounded-full bg-teal-500 text-slate-950 text-sm font-medium hover:bg-teal-400 transition-colors shadow-[0_18px_60px_rgba(45,212,191,0.5)]">
            Request Demo
          </button>
        </div>
      </div>
    </motion.header>
  );
}
