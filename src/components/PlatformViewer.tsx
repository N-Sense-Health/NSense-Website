import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, FileText, Smartphone, Activity, WifiOff, Database, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

const tabs = [
  {
    id: "doctor",
    label: "Doctor Platform",
    icon: FileText,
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
    label: "Patient App",
    icon: Smartphone,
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
    label: "Bedside Interface",
    icon: Activity,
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
    <section className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-slate-50 mb-4">Unified Clinical Architecture</h2>
          <p className="text-slate-300 max-w-2xl">Seamlessly integrated components for every stakeholder in the care continuum.</p>
        </div>

        <div className="flex flex-col lg:flex-row border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/50 backdrop-blur-xl">
          {/* Sidebar Navigation */}
          <div className="lg:w-80 bg-slate-950/70 border-r border-slate-800/80 flex flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center justify-between p-6 text-left transition-all border-b border-slate-900 last:border-0 hover:bg-slate-900/60",
                  activeTab.id === tab.id
                    ? "bg-slate-900/60 border-l-4 border-l-teal-500"
                    : "border-l-4 border-l-transparent"
                )}
              >
                <div className="flex items-center gap-4">
                  <tab.icon className={cn("w-5 h-5", activeTab.id === tab.id ? "text-teal-300" : "text-slate-500")} />
                  <span className={cn("font-medium", activeTab.id === tab.id ? "text-slate-50" : "text-slate-400")}>
                    {tab.label}
                  </span>
                </div>
                {activeTab.id === tab.id && <ChevronRight className="w-4 h-4 text-teal-300" />}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 p-8 lg:p-12 bg-slate-950/30">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-8 pb-8 border-b border-slate-800/80">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-50 mb-2">{activeTab.content.title}</h3>
                    <p className="text-slate-300">{activeTab.content.description}</p>
                  </div>
                  <div className="bg-slate-950/70 px-6 py-4 rounded-2xl border border-slate-800 shadow-[0_18px_60px_rgba(15,23,42,0.9)] min-w-[160px]">
                    <div className="text-3xl font-bold text-teal-300 mb-1">{activeTab.content.stat}</div>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{activeTab.content.statLabel}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeTab.content.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-slate-950/70 border border-slate-800 rounded-md">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                      <span className="text-slate-200 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-12 flex items-center gap-6 text-sm text-slate-400 font-mono pt-6 border-t border-slate-800 border-dashed">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4" />
                    <span>Local SQLite/FAISS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <WifiOff className="w-4 h-4" />
                    <span>Offline First Protocol</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
