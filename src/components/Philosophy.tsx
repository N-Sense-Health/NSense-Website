import { motion } from "motion/react";

const principles = [
  {
    id: "01",
    title: "Doctor-First Adoption",
    description: "Immediate value through time savings and error reduction before requiring participation in advanced features.",
  },
  {
    id: "02",
    title: "Privacy by Architecture",
    description: "Data localization is fundamental. Fully offline operation in sensitive environments with strict data isolation.",
  },
  {
    id: "03",
    title: "Consent as Infrastructure",
    description: "Every data transaction includes explicit, revocable consent mechanisms with complete audit trails.",
  },
  {
    id: "04",
    title: "Cultural Grounding",
    description: "Interactions, from language to hierarchy, are designed for the lived reality of Indian hospitals and clinics.",
  },
  {
    id: "05",
    title: "Utility First, Empathy Later",
    description: "Emotional intelligence is a learned layer added only after establishing trust and collecting culturally relevant data.",
  }
];

export default function Philosophy() {
  return (
    <section className="py-22 relative overflow-hidden">
      <div className="absolute left-1/3 top-14 h-44 w-44 rounded-full bg-[radial-gradient(circle,_rgba(14,122,111,0.24),_transparent_68%)] blur-2xl pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 max-w-3xl relative z-10">
          <p className="text-xs tracking-[0.18em] uppercase text-[#0e7a6f] font-semibold mb-3">Design Principles</p>
          <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 mb-4 leading-[1.02]">
            Built for <span className="font-display italic text-gradient-brand">clinical reality</span>, not stage demos.
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Our philosophy is grounded in the reality of the Indian healthcare ecosystem. 
            We prioritize utility, privacy, and cultural context above all else.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-soft soft-spotlight card-lift p-7 rounded-2xl group relative overflow-hidden"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[11px] font-mono tracking-[0.2em] text-[#0e7a6f]">{principle.id}</span>
                <span className="h-px w-14 bg-slate-300 group-hover:bg-[#0e7a6f]/50 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2 leading-tight">
                {principle.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
