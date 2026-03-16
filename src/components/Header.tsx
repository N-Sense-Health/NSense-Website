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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b backdrop-blur-md",
        isScrolled
          ? "bg-white/92 border-slate-200 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-teal-700 rounded-md flex items-center justify-center group-hover:bg-teal-600 transition-colors">
              <span className="font-sans font-bold text-white text-lg tracking-tighter">N</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">NSense</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "transition-colors hover:text-slate-900",
                  location.pathname === link.path ? "text-teal-700 font-semibold" : ""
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
              className="hidden lg:inline-flex text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              Download PDF
            </a>
            <Link to="/login" className="hidden md:block text-sm font-medium text-slate-600 hover:text-slate-900">
              Log in
            </Link>
            <button
              type="button"
              onClick={() => window.alert("Request Demo is coming soon.")}
              className="px-4 py-2 rounded-md bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors"
            >
              Request Demo · Coming Soon
            </button>
          </div>
        </div>

        <nav className="md:hidden mt-4 flex gap-4 overflow-x-auto text-sm text-slate-700 pb-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "whitespace-nowrap px-2 py-1 rounded",
                location.pathname === link.path ? "text-teal-700 bg-teal-50 font-semibold" : "hover:text-slate-900"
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
