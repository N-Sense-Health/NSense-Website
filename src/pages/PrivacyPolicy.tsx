import { motion } from "motion/react";

export default function PrivacyPolicy() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Legal</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-4 tracking-tight">Privacy Policy</h1>
            <p className="text-slate-600">Effective date: March 16, 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-5">
            {[
              ["1. Scope", "This policy applies to NSense products, websites, APIs, and managed clinical deployments used by providers and partner institutions."],
              ["2. Data We Process", "We process account data, operational metadata, clinical content authorized by healthcare institutions, audit events, and security telemetry."],
              ["3. Lawful Basis and Purpose", "Data is processed only for service delivery, security, compliance, clinical workflow execution, and contract-backed support operations."],
              ["4. Security Controls", "NSense applies encryption in transit and at rest, role-based access controls, key management controls, and immutable audit trails."],
              ["5. Data Retention", "Retention periods are defined by customer contracts, clinical regulation obligations, and legal hold requirements where applicable."],
              ["6. User Rights", "Data principals may request access, correction, erasure, or consent updates through designated customer and NSense privacy channels."],
              ["7. International Transfer", "By default, sensitive workloads are hosted in approved regional infrastructure. Any transfer follows contractual and regulatory safeguards."],
              ["8. Contact", "For privacy requests, contact privacy@nsense.health with your institution name, request scope, and verification details."],
            ].map(([title, content]) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-2">{title}</h2>
                <p className="text-slate-700 leading-relaxed">{content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
