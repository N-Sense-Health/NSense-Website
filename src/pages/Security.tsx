import { motion } from "motion/react";
import securityTrustImage from "../../images/julia-taubitz-vN5s_G5SPkY-unsplash.jpg";

const controls = [
  {
    code: "S-01",
    title: "DPDP Act 2023 Alignment",
    text: "Consent workflows, principal rights, and storage governance mapped to current Indian privacy requirements.",
  },
  {
    code: "S-02",
    title: "End-to-End Encryption",
    text: "Data is encrypted at rest and in transit using modern cryptographic standards with strict key management.",
  },
  {
    code: "S-03",
    title: "Data Localization",
    text: "Deployment architecture ensures protected health data remains within approved infrastructure boundaries.",
  },
  {
    code: "S-04",
    title: "Immutable Audit Trails",
    text: "Every access and modification is logged with identity and timestamp traces for compliance operations.",
  },
];

export default function Security() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Security and Compliance</p>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-900 mb-6 tracking-tight">
              Privacy controls built into core architecture.
            </h1>
            <p className="text-xl text-slate-700 max-w-3xl leading-relaxed">
              NSense is engineered for sensitive clinical data environments with defense-in-depth controls across storage, transport, and access.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr,0.9fr] gap-6 mb-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-mono tracking-[0.16em] text-teal-700 mb-2">TRUST IN PRACTICE</p>
              <h2 className="text-2xl font-semibold text-slate-900 mb-3">Security controls should protect care, not slow it down.</h2>
              <p className="text-slate-700 leading-relaxed">
                From encrypted transport to auditable access events, NSense security workflows are designed to support clinicians and compliance teams simultaneously.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
              <img
                src={securityTrustImage}
                alt="Healthcare professional measuring patient blood pressure"
                className="h-full w-full object-cover min-h-56"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {controls.map((control, index) => (
              <motion.div
                key={control.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="p-7 border border-slate-200 rounded-xl bg-white"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] font-mono tracking-[0.18em] text-teal-700">{control.code}</span>
                  <span className="h-px w-14 bg-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{control.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{control.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
