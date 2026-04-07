import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const tabs = [
  {
    id: "doctor",
    tag: "01",
    label: "Doctor Platform",
    content: {
      title: "AI Scribe & Digital Rx",
      description: "Real-time transcription and structured clinical documentation.",
      features: [
        "Offline-capable Whisper.cpp engine",
        "SOAP Note Generation",
        "Drug Interaction Warnings",
        "Regional Language Support"
      ],
      stat: "< 500ms",
      statLabel: "Transcription Latency"
    }
  },
  {
    id: "patient",
    tag: "02",
    label: "Patient App",
    content: {
      title: "Engagement & Adherence",
      description: "Comprehensive health management with consent-based sharing.",
      features: [
        "Medical Timeline View",
        "Intelligent Medication Reminders",
        "One-Tap Consent Revocation",
        "Offline-First Architecture"
      ],
      stat: "100%",
      statLabel: "Data Encryption"
    }
  },
  {
    id: "bedside",
    tag: "03",
    label: "Bedside Interface",
    content: {
      title: "Edge-Based Care",
      description: "Dedicated hardware for admitted patients with voice interaction.",
      features: [
        "Raspberry Pi 5 Based Unit",
        "Voice Query Handling",
        "Nurse Dashboard Integration",
        "Automatic Data Wipe on Discharge"
      ],
      stat: "Zero",
      statLabel: "Cloud Dependency"
    }
  }
];

export default function PlatformViewer() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="py-22 relative overflow-hidden">
      <div className="absolute right-10 top-6 h-44 w-44 rounded-full bg-[radial-gradient(circle,_rgba(58,106,167,0.24),_transparent_68%)] blur-2xl pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#0e7a6f] font-semibold mb-3">Platform Modules</p>
          <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 mb-4 leading-[1.02]">
            One platform, <span className="font-display italic text-gradient-brand">three living interfaces.</span>
          </h2>
          <p className="text-slate-700 max-w-2xl">Connected capabilities for doctor workflows, patient continuity, and bedside care operations.</p>
        </div>

        <div className="glass-card rounded-[1.7rem] overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-80 border-b lg:border-b-0 lg:border-r border-[#d8cfbf] bg-white/40 flex flex-col p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center justify-between p-5 text-left transition-all rounded-xl mb-1.5 last:mb-0 border border-transparent hover:bg-white/55",
                  activeTab.id === tab.id
                    ? "bg-white/80 border-[#d8cfbf] shadow-[0_18px_40px_-28px_rgba(15,23,42,0.65)]"
                    : ""
                )}
              >
                <div className="flex items-center gap-4">
                  <span className={cn("text-[11px] font-mono tracking-[0.16em]", activeTab.id === tab.id ? "text-[#0e7a6f]" : "text-slate-500")}>
                    {tab.tag}
                  </span>
                  <span className={cn("font-semibold", activeTab.id === tab.id ? "text-slate-900" : "text-slate-600")}>
                    {tab.label}
                  </span>
                </div>
                <span className={cn("h-px w-8", activeTab.id === tab.id ? "bg-[#0e7a6f]" : "bg-slate-300")} />
              </button>
            ))}
          </div>

            <div className="flex-1 p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-8 pb-8 border-b border-[#d8cfbf]">
                  <div>
                    <h3 className="text-3xl font-semibold text-slate-900 mb-2 leading-tight">{activeTab.content.title}</h3>
                    <p className="text-slate-600">{activeTab.content.description}</p>
                  </div>
                  <div className="glass-card-soft px-6 py-4 rounded-2xl min-w-[180px]">
                    <div className="text-3xl font-bold text-slate-900 mb-1">{activeTab.content.stat}</div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{activeTab.content.statLabel}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeTab.content.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -4 }}
                      className="flex items-center gap-3 p-4 glass-card-soft rounded-xl card-lift"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0e7a6f]" />
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-mono pt-6 border-t border-[#d8cfbf] border-dashed">
                  <div className="rounded-full border border-[#d8cfbf] bg-white/70 px-4 py-2 text-slate-600">DATA LAYER: Local SQLite + FAISS</div>
                  <div className="rounded-full border border-[#d8cfbf] bg-white/70 px-4 py-2 text-slate-600">NETWORK: Offline First Protocol</div>
                </div>
              </motion.div>
            </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
