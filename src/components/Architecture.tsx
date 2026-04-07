import { motion } from "motion/react";

const layers = [
  {
    name: "Presentation Layer",
    description: "Doctor web/tablet app, patient mobile app, and bedside touch interface.",
  },
  {
    name: "API Gateway & Sync",
    description: "Cloud sync with offline-first local storage for unreliable networks.",
  },
  {
    name: "Core Services",
    description: "Clinical engine, patient CRM, consent manager, and verification services.",
  },
  {
    name: "AI Processing",
    description: "Speech-to-text, summarization, prescription parsing, and emotion models.",
  },
  {
    name: "Data Layer",
    description: "Local SQLite/FAISS paired with encrypted cloud storage and audit logs.",
  },
];

export default function Architecture() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute left-[-4rem] bottom-8 h-52 w-52 rounded-full bg-[radial-gradient(circle,_rgba(236,166,65,0.26),_transparent_70%)] blur-2xl pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.3em] text-[#0e7a6f] uppercase mb-4">
              System Architecture
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 mb-4 leading-[1.02]">
              Hybrid deployment, <span className="font-display italic text-gradient-brand">one operational brain.</span>
            </h2>
            <p className="text-slate-700 text-lg leading-relaxed">
              A single architecture that spans cloud-connected clinics and fully offline hospital wards,
              keeping doctors in flow while the platform handles sync, security, and scale.
            </p>
          </div>
          <div className="mt-2 md:mt-0 rounded-full glass-card-soft px-4 py-2">
            <div className="flex items-center gap-3 text-xs font-mono text-slate-700">
              <span className="w-2 h-2 rounded-full bg-[#0e7a6f]" />
              LIVE SESSIONS: 8  |  EDGE NODES: 32  |  UPTIME: 99.9%
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[2.3fr,2fr] gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl glass-card p-6 sm:p-8"
          >
            <div className="relative z-10 space-y-6">
              {layers.map((layer, index) => (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex items-start gap-4"
                >
                  <div className="mt-1 flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full border border-[#b8d7d3] bg-[#dbefec] flex items-center justify-center text-[11px] font-mono text-[#0e7a6f]">
                      {index + 1}
                    </div>
                    {index !== layers.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-[#0e7a6f]/40 via-slate-300 to-transparent mt-2" />
                    )}
                  </div>
                  <div className="flex-1 rounded-xl glass-card-soft px-4 py-3 sm:px-5 sm:py-4 card-lift">
                    <div className="flex items-center justify-between gap-4 mb-1.5">
                      <p className="text-sm font-semibold text-slate-900">{layer.name}</p>
                      <span className="hidden sm:inline-block text-[10px] font-mono tracking-[0.18em] text-slate-500 uppercase">
                        LAYER {index + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="rounded-3xl glass-card p-6">
              <p className="text-xs font-mono text-slate-500 mb-3 tracking-[0.18em] uppercase">Deployment Modes</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl glass-card-soft p-4 card-lift">
                  <p className="text-xs font-mono text-[#0e7a6f] mb-1 uppercase tracking-[0.18em]">Cloud Mode</p>
                  <p className="text-sm font-semibold text-slate-900 mb-1">Clinics</p>
                  <p className="text-xs text-slate-600">
                    Multi-tenant, secure cloud for high-volume OPD clinics with instant sync to patient apps.
                  </p>
                </div>
                <div className="rounded-xl glass-card-soft p-4 card-lift">
                  <p className="text-xs font-mono text-[#0c2f52] mb-1 uppercase tracking-[0.18em]">Edge Mode</p>
                  <p className="text-sm font-semibold text-slate-900 mb-1">Hospital Wards</p>
                  <p className="text-xs text-slate-600">
                    Per-bed Raspberry Pi units running fully offline; data encrypted and wiped at discharge.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                "AES-256 at Rest",
                "TLS 1.3 in Transit",
                "Local-First Sync",
                "Immutable Audit Logs",
                "DPDP-Ready",
                "Zero-Trust Access",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-[#d8cfbf] bg-white/78 px-3 py-2 text-[10px] sm:text-xs text-slate-600 font-mono uppercase tracking-[0.14em] text-center card-lift"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
