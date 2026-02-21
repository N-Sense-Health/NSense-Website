import { motion } from "motion/react";
import { Check, Server, Shield, Zap, Database, Globe } from "lucide-react";

export default function Platform() {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <section className="py-20 border-b border-slate-800/70 bg-slate-950/60">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/60 text-teal-200 text-xs font-semibold tracking-wide uppercase mb-6">
              Platform Overview
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-50 mb-6 tracking-tight">
              A Unified Clinical Operating System.
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              NSense isn't just a scribe. It's a complete infrastructure layer for Indian healthcare, designed to handle the complexity of high-volume clinics and resource-constrained hospitals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Modules */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Module 1 */}
            <div className="lg:col-span-3 mb-12">
              <h2 className="text-3xl font-semibold text-slate-50 mb-12 border-b border-slate-800/70 pb-4">Core Modules</h2>
            </div>

            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-teal-400/70 transition-colors group shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <div className="w-12 h-12 bg-teal-500/15 rounded flex items-center justify-center mb-6 group-hover:bg-teal-400/25 transition-colors">
                <Zap className="w-6 h-6 text-teal-300" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-50 mb-4">AI Scribe & Documentation</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Our proprietary speech-to-text engine is fine-tuned on Indian accents and medical terminology. It works offline, ensuring zero latency and 100% privacy.
              </p>
              <ul className="space-y-3">
                {["98% Accuracy on Medical Terms", "Handles Hinglish & Regional Languages", "Automated SOAP Note Generation", "ICD-10 Coding Support"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-teal-300 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-sky-400/70 transition-colors group shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <div className="w-12 h-12 bg-sky-500/15 rounded flex items-center justify-center mb-6 group-hover:bg-sky-400/25 transition-colors">
                <Database className="w-6 h-6 text-sky-300" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-50 mb-4">Digital Prescription Pad</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Smart, error-free prescriptions generated in seconds. The system learns from your prescribing habits and warns about drug interactions in real-time.
              </p>
              <ul className="space-y-3">
                {["Brand & Generic Database", "Drug-Drug Interaction Alerts", "One-Click Refills", "WhatsApp/SMS Delivery"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-sky-300 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 border border-slate-800 rounded-2xl bg-slate-950/70 hover:border-rose-400/70 transition-colors group shadow-[0_18px_60px_rgba(15,23,42,0.9)]">
              <div className="w-12 h-12 bg-rose-500/15 rounded flex items-center justify-center mb-6 group-hover:bg-rose-400/25 transition-colors">
                <Globe className="w-6 h-6 text-rose-300" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-50 mb-4">Patient Engagement</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Close the loop with automated follow-ups and adherence tracking. Patients receive care instructions in their native language via WhatsApp or our lightweight app.
              </p>
              <ul className="space-y-3">
                {["Automated Follow-up Reminders", "Multilingual Care Instructions", "Vitals Monitoring Integration", "Telemedicine Ready"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-rose-300 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-24 border-y border-slate-800/70">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-3xl font-semibold text-slate-50 mb-6">Enterprise-Grade Infrastructure</h2>
              <p className="text-slate-300 leading-relaxed">
                Built for scale. Whether you run a single clinic or a chain of 50 hospitals, NSense adapts to your workflow without compromising on security or speed.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <Server className="w-6 h-6 text-slate-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-50 mb-2">Hybrid Cloud/Edge</h4>
                  <p className="text-sm text-slate-300">Seamless synchronization between local edge devices and the cloud. Works even when the internet is down.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Shield className="w-6 h-6 text-slate-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-50 mb-2">Role-Based Access</h4>
                  <p className="text-sm text-slate-300">Granular permission controls for doctors, nurses, and administrators.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Database className="w-6 h-6 text-slate-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-50 mb-2">Data Sovereignty</h4>
                  <p className="text-sm text-slate-300">All data is stored locally within India, fully compliant with the DPDP Act 2023.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Zap className="w-6 h-6 text-slate-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-50 mb-2">API First</h4>
                  <p className="text-sm text-slate-300">Easy integration with existing HMIS/EMR systems via our RESTful API.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
