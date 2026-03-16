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
    <section className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Design Principles</p>
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">Built for clinical realities, not demo environments.</h2>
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
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-7 border border-slate-200 rounded-xl hover:border-teal-300 transition-colors group"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[11px] font-mono tracking-[0.2em] text-teal-700">{principle.id}</span>
                <span className="h-px w-14 bg-slate-300 group-hover:bg-teal-300 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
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
