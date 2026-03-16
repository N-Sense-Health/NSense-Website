import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute left-[-10%] top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(15,118,110,0.18),_transparent_70%)] pointer-events-none" />
      <div className="absolute right-[-8%] top-10 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,_rgba(11,74,111,0.16),_transparent_70%)] pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr,0.85fr] gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-teal-100 border border-teal-200 text-teal-900 text-xs font-semibold tracking-[0.12em] uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-700 animate-pulse" />
            Medtech Platform for Clinics and Wards
          </motion.div>

          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-semibold text-slate-900 tracking-tight leading-[1.08] mb-6"
            >
              Clinical workflows,
              <br />
              <span className="text-slate-700">without operational friction.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-700 max-w-2xl leading-relaxed mb-9"
            >
              NSense unifies scribing, prescription intelligence, consent records, and patient follow-up in one clinical system built for Indian care settings.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <button
                type="button"
                onClick={() => window.alert("Request Demo is coming soon.")}
                className="px-7 py-3.5 bg-teal-700 text-white rounded-md font-semibold hover:bg-teal-800 transition-colors"
              >
                Schedule Platform Demo · Coming Soon
              </button>
              <Link
                to="/documentation"
                className="px-7 py-3.5 rounded-md border border-slate-300 text-slate-800 font-medium hover:border-slate-400 hover:bg-white transition-colors"
              >
                Read Whitepaper
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              {[
                { k: "Compliance", v: "HIPAA + DPDP Aligned" },
                { k: "Reliability", v: "99.9% Uptime SLA" },
                { k: "Deployment", v: "Offline-First Infrastructure" },
              ].map((item) => (
                <div key={item.k} className="rounded-md border border-slate-200 bg-white px-4 py-3">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-slate-500">{item.k}</div>
                  <div className="text-sm text-slate-800 mt-1">{item.v}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-slate-500 mb-5">Clinical Signal Map</p>
            <div className="relative rounded-xl border border-slate-200 bg-slate-50 p-4 h-52 overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.2)_1px,transparent_1px)] bg-[size:26px_26px]" />
              <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2px] bg-slate-300" />
              <div className="absolute left-5 right-5 top-[38%] h-[54px]">
                <svg viewBox="0 0 400 70" className="w-full h-full" preserveAspectRatio="none">
                  <path d="M0 45 C40 44,40 12,80 12 C120 12,120 56,160 56 C200 56,200 24,240 24 C280 24,280 50,320 50 C360 50,360 22,400 22" fill="none" stroke="#0f766e" strokeWidth="2.5" />
                </svg>
              </div>
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-2">
                <div className="rounded-md border border-slate-200 bg-white px-3 py-2">
                  <p className="text-[11px] text-slate-500 uppercase tracking-[0.12em]">Latency</p>
                  <p className="text-sm font-semibold text-slate-900">&lt; 500ms</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-white px-3 py-2">
                  <p className="text-[11px] text-slate-500 uppercase tracking-[0.12em]">Coverage</p>
                  <p className="text-sm font-semibold text-slate-900">24/7</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="rounded-md bg-slate-900 text-white p-3">
                <p className="text-[10px] uppercase tracking-[0.12em] text-slate-300">Sites</p>
                <p className="text-lg font-semibold mt-1">32</p>
              </div>
              <div className="rounded-md bg-teal-700 text-white p-3">
                <p className="text-[10px] uppercase tracking-[0.12em] text-teal-100">Wards</p>
                <p className="text-lg font-semibold mt-1">118</p>
              </div>
              <div className="rounded-md border border-slate-200 bg-white p-3">
                <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">Sync</p>
                <p className="text-lg font-semibold mt-1 text-slate-900">99.2%</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
