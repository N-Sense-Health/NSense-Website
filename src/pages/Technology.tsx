import { motion } from "motion/react";

export default function Technology() {
  return (
    <div className="pt-28 pb-20">
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-teal-700 font-semibold mb-3">Engineering</p>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-900 mb-6 tracking-tight">
              Edge-first architecture for clinical continuity.
            </h1>
            <p className="text-xl text-slate-700 max-w-3xl leading-relaxed">
              Critical workflows run locally for resilience, then pass through a hardened Rust control plane and inference grid for scalable hospital operations.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-6 md:px-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <p className="text-[11px] font-mono tracking-[0.16em] text-teal-700 mb-4">REFERENCE STACK FLOW</p>
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 items-stretch">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-mono text-slate-500 mb-3">EDGE DEVICE</p>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">.NET MAUI Client</h3>
                <p className="text-sm text-slate-600">Tablet/handheld interface with local capture of visit events and user-authenticated sessions.</p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
                <p className="text-xs font-mono text-emerald-700 mb-3">INGRESS GATEWAY</p>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">Pingora (Rust)</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>Terminates incoming connections and enforces mTLS</li>
                  <li>Rejects invalid certificates at TCP boundary</li>
                  <li>Routes authenticated Protobuf payloads to control plane</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-mono text-slate-500 mb-3">CONTROL PLANE</p>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Rust Backend</h3>
                <p className="text-sm text-slate-600 mb-3">Tokio (async), Tonic (gRPC), SQLx (compile-time checked DB driver).</p>
                <ol className="text-sm text-slate-700 space-y-1">
                  <li>1. Receives Protobuf request</li>
                  <li>2. Authenticates against patient consent profile</li>
                  <li>3. Fetches context from Postgres and Qdrant</li>
                  <li>4. Pushes task to inference queue</li>
                </ol>
              </div>

              <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-5">
                <p className="text-xs font-mono text-sky-700 mb-3">INFERENCE GRID</p>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">C++ Runtime + Lightweight Kubernetes</h3>
                <p className="text-sm text-slate-700">Worker replicas run `llama.cpp` models (e.g., Phi-3/Qwen). Orchestrator scales replicas based on queue depth and available memory.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Operational behavior at hospital scale</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                During shift changes, large bursts from edge kits are absorbed by queue-based orchestration. The control plane dynamically spins inference replicas and downscales after load normalizes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-mono tracking-[0.12em] text-slate-500 mb-1">SCALE EVENT</p>
                  <p className="text-lg font-semibold text-slate-900">30+ concurrent nurses</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-mono tracking-[0.12em] text-slate-500 mb-1">AUTO SCALE</p>
                  <p className="text-lg font-semibold text-slate-900">3 to 5 worker replicas</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-mono tracking-[0.12em] text-slate-500 mb-1">PERSISTENCE</p>
                  <p className="text-lg font-semibold text-slate-900">Postgres + Qdrant</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500 mb-4">Pipeline Health</p>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-xs font-mono text-slate-500">A1</span>
                    <span className="font-mono text-sm font-medium text-slate-800">Local Inference Runtime</span>
                  </div>
                  <span className="text-xs font-mono text-slate-700 bg-white px-2 py-1 rounded border border-slate-200">12ms</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-xs font-mono text-slate-500">A2</span>
                    <span className="font-mono text-sm font-medium text-slate-800">AES-256 Encryption Service</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded">SECURE</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-xs font-mono text-slate-500">A3</span>
                    <span className="font-mono text-sm font-medium text-slate-800">Cloud Replication Queue</span>
                  </div>
                  <span className="text-xs font-mono text-amber-700 bg-amber-50 border border-amber-200 px-2 py-1 rounded">BUFFERING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
