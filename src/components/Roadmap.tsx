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
    <section className="py-22 relative overflow-hidden">
      <div className="absolute right-[-4rem] bottom-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,_rgba(59,117,188,0.24),_transparent_72%)] blur-2xl pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#0e7a6f] font-semibold mb-3">Roadmap</p>
          <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 mb-3 leading-[1.02]">
            Execution arc from <span className="font-display italic text-gradient-brand">utility to intelligence.</span>
          </h2>
          <p className="text-slate-700">Each phase is structured for measurable clinical value before introducing advanced capabilities.</p>
        </div>

        <div className="max-w-5xl">
          <div className="relative border-l-2 border-[#c8d8d6] ml-4 md:ml-0 space-y-8">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 6 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 md:pl-12"
              >
                <div className={`absolute left-[-9px] top-1 w-4 h-4 rounded-full border-2 border-white ${phase.active ? 'bg-[#0e7a6f]' : 'bg-slate-300'}`} />
                
                <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start">
                  <div className="md:w-32 pt-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">{phase.phase}</span>
                    <span className="text-sm text-slate-500 font-mono">{phase.time}</span>
                  </div>
                  
                  <div className={`flex-1 p-6 rounded-2xl w-full card-lift ${phase.active ? "glass-card border-[#b9d9d4]" : "glass-card-soft"}`}>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">{phase.title}</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {phase.items.map((item, i) => (
                        <li key={i} className="text-slate-700 text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#0e7a6f]" />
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
