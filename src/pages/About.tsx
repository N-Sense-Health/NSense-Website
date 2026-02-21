import { motion } from "motion/react";
import { Users, Target, HeartHandshake } from "lucide-react";

export default function About() {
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
              Our Mission
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-slate-50 mb-6 tracking-tight">
              Building the future of Indian Healthcare.
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              We are a team of doctors, engineers, and designers committed to solving the unique challenges of the Indian medical ecosystem through technology.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 border border-slate-800 rounded-2xl hover:border-teal-400/70 transition-colors bg-slate-950/70">
              <div className="w-16 h-16 bg-teal-500/15 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-teal-300" />
              </div>
              <h3 className="text-xl font-semibold text-slate-50 mb-3">Doctor-Centric</h3>
              <p className="text-slate-300">We build tools that save time, not add clicks. Our design philosophy puts the clinician's workflow first.</p>
            </div>
            <div className="text-center p-8 border border-slate-800 rounded-2xl hover:border-sky-400/70 transition-colors bg-slate-950/70">
              <div className="w-16 h-16 bg-sky-500/15 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-sky-300" />
              </div>
              <h3 className="text-xl font-semibold text-slate-50 mb-3">Precision Engineering</h3>
              <p className="text-slate-300">Our AI models are fine-tuned on Indian medical data, ensuring high accuracy even with accents and mixed languages.</p>
            </div>
            <div className="text-center p-8 border border-slate-800 rounded-2xl hover:border-rose-400/70 transition-colors bg-slate-950/70">
              <div className="w-16 h-16 bg-rose-500/15 rounded-full flex items-center justify-center mx-auto mb-6">
                <HeartHandshake className="w-8 h-8 text-rose-300" />
              </div>
              <h3 className="text-xl font-semibold text-slate-50 mb-3">Empathy Driven</h3>
              <p className="text-slate-300">Technology should enhance the human connection, not replace it. We aim to bring empathy back to medicine.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
