import { motion } from "motion/react";

export default function Contact() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Contact</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 tracking-tight">Talk to NSense</h1>
            <p className="text-xl text-slate-700 leading-relaxed">
              For enterprise onboarding, partnerships, compliance documentation, and deployment support.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-mono tracking-[0.16em] text-teal-700 mb-2">GENERAL</p>
              <p className="font-semibold text-slate-900 mb-1">Corporate Enquiries</p>
              <p className="text-slate-700">hello@nsense.health</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-mono tracking-[0.16em] text-teal-700 mb-2">SALES</p>
              <p className="font-semibold text-slate-900 mb-1">Enterprise Sales</p>
              <p className="text-slate-700">sales@nsense.health</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-mono tracking-[0.16em] text-teal-700 mb-2">SECURITY</p>
              <p className="font-semibold text-slate-900 mb-1">Trust and Privacy</p>
              <p className="text-slate-700">security@nsense.health</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
