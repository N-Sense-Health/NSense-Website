import { motion } from "motion/react";
import { Link } from "react-router-dom";
import heroClinicalImage from "../../images/ani-kolleshi-7jjnJ-QA9fY-unsplash.jpg";
import heroTeamImage from "../../images/julia-taubitz-vN5s_G5SPkY-unsplash.jpg";

export default function Hero() {
  return (
    <section className="relative pt-34 pb-22 md:pt-42 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute -left-20 top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(236,166,65,0.36),_transparent_70%)] blur-xl pointer-events-none" />
      <div className="absolute -right-20 top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(66,122,185,0.28),_transparent_70%)] blur-xl pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,1fr] gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 border border-[#ddcfb8] text-slate-900 text-xs font-semibold tracking-[0.18em] uppercase mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-[#0e7a6f] animate-pulse" />
            Crafted For Clinical Teams
          </motion.div>

          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[2.9rem] md:text-[4.8rem] font-semibold text-slate-900 leading-[0.95] mb-6"
            >
              Own The
              <br />
              <span className="font-display italic font-semibold text-[1.05em] text-[#0c2f52]">
                Clinical Narrative
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-700 max-w-xl leading-relaxed mb-9"
            >
              From intake to coding, NSense turns fragmented workflows into one confident, auditable command center built for modern care delivery.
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
                className="px-8 py-3.5 bg-[#111827] text-white rounded-full font-semibold hover:bg-black transition-colors"
              >
                Book Interactive Demo
              </button>
              <Link
                to="/documentation"
                className="px-7 py-3.5 rounded-full border border-[#d1c7b7] bg-white/80 text-slate-800 font-semibold hover:bg-white transition-colors"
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
                { k: "Care Capacity", v: "+2.1 hrs reclaimed / clinician" },
                { k: "Governance", v: "HIPAA + DPDP architecture" },
                { k: "Continuity", v: "Offline-first sync reliability" },
              ].map((item) => (
                <div key={item.k} className="rounded-2xl border border-[#d8cfbf] bg-white/75 backdrop-blur-sm px-4 py-4">
                  <div className="text-[10px] uppercase tracking-[0.14em] text-slate-500">{item.k}</div>
                  <div className="text-sm text-slate-800 mt-1 font-semibold">{item.v}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative grain-overlay rounded-[2rem] border border-[#d8cfbf] bg-[#f9f4e8]/90 p-4 md:p-5 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.7)]"
          >
            <div className="absolute -right-8 -top-6 h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(236,166,65,0.5),_transparent_68%)] blur-2xl" />
            <div className="absolute -left-8 bottom-2 h-32 w-32 rounded-full bg-[radial-gradient(circle,_rgba(74,122,182,0.35),_transparent_68%)] blur-2xl" />

            <div className="relative rounded-2xl overflow-hidden border border-[#d7ccb8] h-68 md:h-72">
              <img
                src={heroClinicalImage}
                alt="Clinician working confidently with digital records"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-200">Clinical Command</p>
                  <p className="text-white font-semibold">Human-first automation</p>
                </div>
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-mono text-slate-700">LIVE</span>
              </div>
            </div>

            <div className="relative mt-4 grid grid-cols-1 sm:grid-cols-[1.2fr,0.8fr] gap-3 items-stretch">
              <div className="rounded-2xl border border-[#d7ccb8] bg-white/78 px-4 py-4 flex items-center">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Clinical Flow Layer</p>
                  <p className="text-sm font-semibold mt-1 text-slate-900">Doctors stay in consultation while NSense handles notes and coding in the background.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-[#d7ccb8] bg-white p-2.5 overflow-hidden min-h-40">
                <img src={heroTeamImage} alt="Collaborative team workflow" className="h-full w-full object-cover rounded-xl" />
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-[#d7ccb8] bg-white/80 px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Clinical Continuity Index</p>
                <p className="text-sm font-semibold text-slate-900">99.2% synchronized in low-bandwidth sites</p>
              </div>
              <div className="text-xs font-mono rounded-full px-2.5 py-1 bg-slate-100 text-slate-600">SYNC OK</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
