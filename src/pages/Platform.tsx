import { motion } from "motion/react";

const modules = [
  {
    code: "M-01",
    title: "AI Scribe and Documentation",
    description: "Speech capture, SOAP formatting, and structured clinical notes built for busy OPD workflows.",
    points: ["Optimized for Indian accents", "Structured SOAP output", "Clinical coding support", "Low-latency on edge devices"],
  },
  {
    code: "M-02",
    title: "Prescription Intelligence",
    description: "Generate safer prescriptions with interaction checks and personalized medication history context.",
    points: ["Drug interaction alerts", "Formulary-aware suggestions", "Digital refill workflows", "Patient-friendly instructions"],
  },
  {
    code: "M-03",
    title: "Patient Continuity Layer",
    description: "Follow-up reminders, care instructions, and consent-aware communication over mobile channels.",
    points: ["Multilingual instructions", "Adherence reminders", "Consent revocation controls", "Timeline-based records"],
  },
];

export default function Platform() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Platform Overview</p>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-900 mb-6 tracking-tight">
              Clinical infrastructure designed for real hospitals.
            </h1>
            <p className="text-xl text-slate-700 max-w-3xl leading-relaxed">
              NSense combines documentation, prescription intelligence, patient communication, and operational controls in a single medtech platform.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="p-7 border border-slate-200 rounded-xl bg-white"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] font-mono tracking-[0.18em] text-teal-700">{module.code}</span>
                  <span className="h-px w-14 bg-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{module.title}</h3>
                <p className="text-slate-600 mb-5 text-sm leading-relaxed">{module.description}</p>
                <ul className="space-y-2.5">
                  {module.points.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-teal-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-6 md:px-12">
          <div className="rounded-xl border border-slate-200 bg-white p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-semibold text-slate-900 mb-4">Enterprise readiness, without complexity.</h2>
              <p className="text-slate-600 leading-relaxed">
                Deploy in a single clinic or scale across multi-site networks with governance, security, and interoperability built in.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900">Hybrid Cloud and Edge</p>
                  <p className="text-sm text-slate-600">Keeps care workflows active during connectivity drops.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900">Role-Based Access</p>
                  <p className="text-sm text-slate-600">Fine-grained controls for doctors, nurses, and admins.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900">Data Sovereignty</p>
                  <p className="text-sm text-slate-600">India-resident infrastructure with auditable data paths.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900">API-First Integration</p>
                  <p className="text-sm text-slate-600">Integrates with existing HMIS and EMR systems.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
