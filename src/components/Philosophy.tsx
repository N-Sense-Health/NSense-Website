import { motion } from "motion/react";
import { Shield, Users, Brain, Lock, Globe2 } from "lucide-react";

const principles = [
  {
    title: "Doctor-First Adoption",
    description: "Immediate value through time savings and error reduction before requiring participation in advanced features.",
    icon: Users,
  },
  {
    title: "Privacy by Architecture",
    description: "Data localization is fundamental. Fully offline operation in sensitive environments with strict data isolation.",
    icon: Lock,
  },
  {
    title: "Consent as Infrastructure",
    description: "Every data transaction includes explicit, revocable consent mechanisms with complete audit trails.",
    icon: Shield,
  },
  {
    title: "Cultural Grounding",
    description: "Interactions, from language to hierarchy, are designed for the lived reality of Indian hospitals and clinics.",
    icon: Globe2,
  },
  {
    title: "Utility First, Empathy Later",
    description: "Emotional intelligence is a learned layer added only after establishing trust and collecting culturally relevant data.",
    icon: Brain,
  }
];

export default function Philosophy() {
  return (
    <section className="py-24 border-y border-slate-800/70">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl font-semibold text-slate-50 mb-6">Core Design Principles</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            Our philosophy is grounded in the reality of the Indian healthcare ecosystem. 
            We prioritize utility, privacy, and cultural context above all else.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900/80 p-10 hover:bg-slate-900 transition-colors group"
            >
              <div className="mb-6 p-3 w-fit rounded bg-slate-800 text-slate-100 group-hover:bg-teal-500/20 group-hover:text-teal-300 transition-colors">
                <principle.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium text-slate-50 mb-3">
                {principle.title}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
