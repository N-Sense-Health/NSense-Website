import { motion } from "motion/react";
import { ShieldCheck, Lock, FileKey, Server } from "lucide-react";

export default function Security() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-20 border-b border-slate-800/70 bg-slate-950/70">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/60 text-teal-200 text-xs font-semibold tracking-wide uppercase mb-6">
              Trust & Compliance
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-50 mb-6 tracking-tight">
              Security is our primary feature.
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              We deal with the most sensitive data a person has. Our architecture is built on a "Zero Trust" model, ensuring patient privacy is never compromised.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-teal-400/70 transition-shadow shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <ShieldCheck className="w-10 h-10 text-teal-300 mb-6" />
              <h3 className="text-xl font-semibold text-slate-50 mb-3">DPDP Act 2023 Compliant</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Fully aligned with India's Digital Personal Data Protection Act. We implement strict consent management and data principal rights.
              </p>
            </div>

            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-teal-400/70 transition-shadow shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <Lock className="w-10 h-10 text-teal-300 mb-6" />
              <h3 className="text-xl font-semibold text-slate-50 mb-3">End-to-End Encryption</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Data is encrypted at rest (AES-256) and in transit (TLS 1.3). Even our engineers cannot access patient clinical records.
              </p>
            </div>

            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-teal-400/70 transition-shadow shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <Server className="w-10 h-10 text-teal-300 mb-6" />
              <h3 className="text-xl font-semibold text-slate-50 mb-3">Data Localization</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                All data resides on servers physically located within India. We do not cross-border transfer sensitive health information.
              </p>
            </div>

            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-teal-400/70 transition-shadow shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <FileKey className="w-10 h-10 text-teal-300 mb-6" />
              <h3 className="text-xl font-semibold text-slate-50 mb-3">Audit Trails</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Every access, view, and edit is logged immutably. Administrators have full visibility into who accessed what data and when.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
