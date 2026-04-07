import { useState, useEffect } from "react";
import { motion, useScroll } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const isSolidHeader = isScrolled || location.pathname !== "/";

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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isSolidHeader
          ? "py-3 bg-[linear-gradient(180deg,rgba(255,250,242,0.92),rgba(255,250,242,0.8))] backdrop-blur-xl"
          : "py-5 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className={cn(
          "flex items-center justify-between rounded-full border px-4 md:px-6 transition-all duration-300",
          isSolidHeader
            ? "bg-white/75 border-[#d8cfbf] shadow-[0_14px_40px_-22px_rgba(31,41,55,0.55)]"
            : "bg-white/55 border-[#e9dfcf]"
        )}>
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-md bg-[linear-gradient(140deg,#0e7a6f,#0c2f52)] flex items-center justify-center transition-transform duration-300 group-hover:rotate-6">
              <span className="font-sans font-bold text-white text-lg tracking-tighter">N</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">NSense</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "transition-colors hover:text-slate-900",
                  location.pathname === link.path ? "text-[#0e7a6f]" : ""
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <a
              href="/nnsense.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:inline-flex text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              Download PDF
            </a>
            <Link to="/login" className="hidden md:block text-sm font-semibold text-slate-600 hover:text-slate-900">
              Log in
            </Link>
            <button
              type="button"
              onClick={() => window.alert("Request Demo is coming soon.")}
              className="px-4 py-2 rounded-full bg-[#111827] text-white text-sm font-semibold hover:bg-black transition-colors"
            >
              Request Demo
            </button>
          </div>
        </div>

        <nav className="md:hidden mt-4 flex gap-3 overflow-x-auto text-sm text-slate-700 pb-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "whitespace-nowrap px-3 py-1.5 rounded-full border border-[#d8cfbf] bg-white/70",
                location.pathname === link.path ? "text-[#0e7a6f] font-semibold" : "hover:text-slate-900"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
