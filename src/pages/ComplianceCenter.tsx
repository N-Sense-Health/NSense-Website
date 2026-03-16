import { motion } from "motion/react";

const controls = [
  ["Regulatory", "DPDP-aligned governance model, consent controls, and auditable processing boundaries."],
  ["Security", "Encryption at rest and in transit, access control enforcement, and defense-in-depth deployment design."],
  ["Auditability", "Immutable event logs, actor-level traceability, and administrative review workflows."],
  ["Infrastructure", "Regionalized hosting, segmentation controls, and monitored edge-to-cloud communication channels."],
  ["Operational", "Incident response workflow, vulnerability management process, and periodic security review cadence."],
  ["Vendor Governance", "Third-party assessments, contractual controls, and risk classification for integrated services."],
];

export default function ComplianceCenter() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Trust Center</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 tracking-tight">Compliance Center</h1>
            <p className="text-xl text-slate-700 leading-relaxed">
              Corporate controls, security posture, and legal governance practices used to support healthcare-grade operations.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
            {controls.map(([title, text], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="text-[11px] font-mono tracking-[0.16em] text-teal-700 mb-2">CTRL-{String(index + 1).padStart(2, "0")}</p>
                <h2 className="text-lg font-semibold text-slate-900 mb-2">{title}</h2>
                <p className="text-slate-700">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
