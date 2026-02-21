import { motion } from "motion/react";
import { Cpu, Network, Lock, Wifi, Zap } from "lucide-react";

export default function Technology() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-20 border-b border-slate-800/70 bg-slate-950/80 text-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-teal-900/50 border border-teal-800 text-teal-400 text-xs font-semibold tracking-wide uppercase mb-6">
              Engineering
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold mb-6 tracking-tight">
              Edge-First AI Architecture.
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
              We don't just wrap GPT-4. We build specialized, small language models (SLMs) optimized to run on commodity hardware at the edge.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-semibold text-slate-50 mb-6">The "Edge-Sync" Protocol</h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Indian internet is unreliable. Cloud-only AI fails in critical moments. NSense uses a proprietary "Edge-Sync" protocol that processes all critical clinical data locally on the device.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-teal-500/15 flex items-center justify-center shrink-0">
                    <Wifi className="w-5 h-5 text-teal-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-50">Zero-Latency Local Inference</h4>
                    <p className="text-sm text-slate-300 mt-1">Speech-to-text and summarization happen on the device (iPad/Laptop/Pi). No round-trip to the cloud means instant feedback.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-teal-500/15 flex items-center justify-center shrink-0">
                    <Network className="w-5 h-5 text-teal-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-50">Asynchronous Sync</h4>
                    <p className="text-sm text-slate-300 mt-1">Data is encrypted and queued. When connectivity is restored, the system intelligently syncs with the central cloud, resolving conflicts automatically.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-8 relative overflow-hidden shadow-[0_20px_60px_rgba(15,23,42,0.9)]">
              <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="p-4 bg-slate-950/80 border border-slate-800 rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-slate-300" />
                    <span className="font-mono text-sm font-medium text-slate-100">Local Inference</span>
                  </div>
                  <span className="text-xs font-mono text-teal-200 bg-teal-500/20 px-2 py-1 rounded">12ms</span>
                </div>
                <div className="h-8 border-l-2 border-dashed border-slate-700 ml-6" />
                <div className="p-4 bg-slate-950/80 border border-slate-800 rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-slate-300" />
                    <span className="font-mono text-sm font-medium text-slate-100">Local Encryption (AES-256)</span>
                  </div>
                  <span className="text-xs font-mono text-teal-200 bg-teal-500/20 px-2 py-1 rounded">SECURE</span>
                </div>
                <div className="h-8 border-l-2 border-dashed border-slate-700 ml-6" />
                <div className="p-4 bg-slate-900 border border-slate-800 rounded flex items-center justify-between opacity-85">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-slate-400" />
                    <span className="font-mono text-sm font-medium text-slate-300">Cloud Sync Queue</span>
                  </div>
                  <span className="text-xs font-mono text-slate-200 bg-slate-700 px-2 py-1 rounded">PENDING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
