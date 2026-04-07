import { motion } from "motion/react";

const pillars = [
  {
    code: "P-01",
    title: "Clinician-Centered Design",
    text: "We prioritize practical workflow gains for doctors and nurses before layering additional complexity.",
  },
  {
    code: "P-02",
    title: "Applied Clinical AI",
    text: "Our models are tuned for local medical language patterns and high-throughput care environments.",
  },
  {
    code: "P-03",
    title: "Human Care Outcomes",
    text: "Technology should reduce administrative overhead so teams can spend more time with patients.",
  },
];

export default function About() {
  return (
    <div className="pt-28 pb-20 relative overflow-hidden">
      <div className="absolute left-[-5rem] top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(236,166,65,0.18),_transparent_70%)] blur-2xl pointer-events-none" />
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-[#0e7a6f] font-semibold mb-3">About NSense</p>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-900 mb-6 tracking-tight">
              A medtech company focused on clinical execution.
            </h1>
            <p className="text-xl text-slate-700 max-w-3xl leading-relaxed">
              We are a cross-functional team of clinicians, engineers, and operators building digital infrastructure for Indian healthcare systems.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="p-7 rounded-2xl glass-card-soft card-lift"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] font-mono tracking-[0.18em] text-[#0e7a6f]">{pillar.code}</span>
                  <span className="h-px w-14 bg-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{pillar.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{pillar.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
