import { motion } from "motion/react";

const phases = [
  {
    phase: "Phase 1",
    time: "Months 1-18",
    title: "Foundation & Utility",
    items: ["AI Scribe with SOAP", "Digital Prescription Pad", "Patient CRM", "Pilot Deployments"],
    active: true
  },
  {
    phase: "Phase 2",
    time: "Months 19-30",
    title: "Hospital Integration",
    items: ["Bedside Interface Hardware", "Nurse Dashboard", "Offline-First Edge Mode", "Local Knowledge Base"],
    active: false
  },
  {
    phase: "Phase 3",
    time: "Months 31-42",
    title: "Emotional Intelligence",
    items: ["Emotion Recognition Models", "Empathetic Response Generation", "Prosody Synthesis", "Nurse-Guided Training"],
    active: false
  }
];

export default function Roadmap() {
  return (
    <section className="py-24 border-t border-slate-800/70">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold text-slate-50 mb-4">Development Roadmap</h2>
          <p className="text-slate-300">A phased approach transitioning from clinical utility to emotional intelligence.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 space-y-12">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 border-slate-950 ${phase.active ? 'bg-teal-400' : 'bg-slate-600'}`} />
                
                <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
                  <div className="md:w-32 pt-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">{phase.phase}</span>
                    <span className="text-sm text-slate-500 font-mono">{phase.time}</span>
                  </div>
                  
                  <div className="flex-1 bg-slate-950/70 p-6 rounded-2xl border border-slate-800 shadow-[0_18px_60px_rgba(15,23,42,0.8)] w-full">
                    <h3 className="text-lg font-medium text-slate-50 mb-4">{phase.title}</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {phase.items.map((item, i) => (
                        <li key={i} className="text-slate-300 text-sm flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-slate-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
