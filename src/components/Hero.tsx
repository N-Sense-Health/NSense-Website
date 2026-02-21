import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Clinical Grid Background + glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-x-0 top-32 h-72 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.12),_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded bg-teal-50 border border-teal-100 text-teal-800 text-xs font-semibold tracking-wide uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-teal-600" />
            Unified Clinical AI Platform · v2.0
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-semibold text-slate-50 tracking-tight leading-[1.05] mb-8"
          >
            Bridging clinical efficiency <br />
            <span className="text-slate-400">with emotional intelligence.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-10"
          >
            NSense is a unified clinical assistant for the Indian healthcare ecosystem, integrating offline-first scribing, digital prescriptions, and patient engagement across cloud-connected clinics and fully offline hospital wards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <button className="px-8 py-4 bg-teal-500 text-slate-950 rounded-full font-medium hover:bg-teal-400 transition-all shadow-[0_18px_60px_rgba(45,212,191,0.35)] flex items-center gap-2">
              Schedule Platform Demo <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/documentation"
              className="px-8 py-4 rounded-full border border-slate-600/60 text-slate-100 font-medium hover:border-teal-400/80 hover:text-teal-100 transition-colors flex items-center gap-2 bg-slate-900/40 backdrop-blur-sm"
            >
              View Documentation
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-500"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              <span>HIPAA & DPDP Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              <span>99.9% Uptime SLA</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              <span>Offline-First Architecture</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Technical Decorative Element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-1/3 h-full border-l border-slate-100 bg-slate-50/50">
        <div className="h-full w-full relative">
           <div className="absolute top-32 left-8 right-8 p-6 bg-white border border-slate-200 shadow-sm rounded-sm">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
                 <span className="text-xs font-mono text-slate-400">SESSION_ID: 8X92-A1</span>
                 <span className="text-xs font-mono text-teal-700">RECORDING</span>
              </div>
              <div className="space-y-3">
                 <div className="h-2 w-3/4 bg-slate-100 rounded-sm" />
                 <div className="h-2 w-full bg-slate-100 rounded-sm" />
                 <div className="h-2 w-5/6 bg-slate-100 rounded-sm" />
                 <div className="h-2 w-2/3 bg-slate-100 rounded-sm" />
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                 <div className="h-8 w-24 bg-teal-50 border border-teal-100 rounded-sm" />
                 <div className="h-8 w-24 bg-slate-50 border border-slate-100 rounded-sm" />
              </div>
           </div>
           
           <div className="absolute top-80 left-16 right-0 p-6 bg-white border-l border-y border-slate-200 shadow-sm rounded-l-sm">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-8 h-8 rounded bg-slate-100" />
                 <div>
                    <div className="h-3 w-32 bg-slate-200 rounded-sm mb-1" />
                    <div className="h-2 w-20 bg-slate-100 rounded-sm" />
                 </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                 <div className="h-16 bg-slate-50 rounded-sm border border-slate-100" />
                 <div className="h-16 bg-slate-50 rounded-sm border border-slate-100" />
                 <div className="h-16 bg-slate-50 rounded-sm border border-slate-100" />
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
