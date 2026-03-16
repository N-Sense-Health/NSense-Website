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
    <section className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Platform Modules</p>
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">One platform, three clinical interfaces.</h2>
          <p className="text-slate-700 max-w-2xl">Connected capabilities for doctor workflows, patient continuity, and bedside care operations.</p>
        </div>

        <div className="flex flex-col lg:flex-row border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
          <div className="lg:w-80 bg-slate-50 border-r border-slate-200 flex flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center justify-between p-6 text-left transition-all border-b border-slate-200 last:border-0 hover:bg-white",
                  activeTab.id === tab.id
                    ? "bg-white border-l-4 border-l-teal-600"
                    : "border-l-4 border-l-transparent"
                )}
              >
                <div className="flex items-center gap-4">
                  <span className={cn("text-[11px] font-mono tracking-[0.16em]", activeTab.id === tab.id ? "text-teal-700" : "text-slate-500")}>
                    {tab.tag}
                  </span>
                  <span className={cn("font-medium", activeTab.id === tab.id ? "text-slate-900" : "text-slate-600")}>
                    {tab.label}
                  </span>
                </div>
                <span className={cn("h-px w-8", activeTab.id === tab.id ? "bg-teal-700" : "bg-slate-300")} />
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
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-8 pb-8 border-b border-slate-200">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-2">{activeTab.content.title}</h3>
                    <p className="text-slate-600">{activeTab.content.description}</p>
                  </div>
                  <div className="bg-slate-50 px-6 py-4 rounded-lg border border-slate-200 min-w-[180px]">
                    <div className="text-3xl font-bold text-slate-900 mb-1">{activeTab.content.stat}</div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{activeTab.content.statLabel}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeTab.content.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-md">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-700" />
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-mono pt-6 border-t border-slate-200 border-dashed">
                  <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">DATA LAYER: Local SQLite + FAISS</div>
                  <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">NETWORK: Offline First Protocol</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
