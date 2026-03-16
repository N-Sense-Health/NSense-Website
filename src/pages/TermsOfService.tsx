import { motion } from "motion/react";

export default function TermsOfService() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Legal</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-4 tracking-tight">Terms of Service</h1>
            <p className="text-slate-600">Effective date: March 16, 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl space-y-5">
            {[
              ["1. Service Use", "Customers may use NSense only for authorized healthcare operations under a valid subscription or enterprise agreement."],
              ["2. Account Security", "Customers are responsible for safeguarding user credentials, enforcing least privilege, and reporting incidents promptly."],
              ["3. Acceptable Conduct", "You may not attempt unauthorized access, misuse patient data, disrupt service operations, or reverse engineer protected components."],
              ["4. Clinical Responsibility", "NSense provides software tooling and does not replace clinician judgment, diagnosis authority, or institution policy controls."],
              ["5. Service Availability", "Availability commitments and support response windows are defined in customer-specific SLAs and signed commercial contracts."],
              ["6. Intellectual Property", "NSense retains rights to platform software and documentation; customers retain ownership of their institutional and clinical data."],
              ["7. Fees and Billing", "Commercial terms, billing cycles, renewals, and taxes are governed by your Order Form and Master Service Agreement."],
              ["8. Termination", "Either party may terminate according to contract terms. Data export and deletion follow agreed transition and legal retention clauses."],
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
