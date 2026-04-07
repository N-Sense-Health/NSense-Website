import { motion } from "motion/react";

const sections = [
  {
    id: "executive-summary",
    title: "1. Executive Summary",
    content:
      "NSense is a unified clinical operations platform for Indian healthcare environments. It combines documentation automation, prescription intelligence, patient communication, and governance-ready security controls.",
  },
  {
    id: "design-principles",
    title: "2. Design Principles",
    content:
      "The product is built on five priorities: clinician productivity, privacy by default, explicit consent, local context adaptation, and phased introduction of advanced AI capabilities.",
  },
  {
    id: "deployment-models",
    title: "3. Deployment Models",
    content:
      "NSense supports both cloud-connected clinics and offline-capable ward deployments. Both run on a shared security model and synchronized data architecture.",
  },
  {
    id: "architecture",
    title: "4. Architecture",
    content:
      "The architecture includes presentation interfaces, sync services, core clinical services, AI processing, and encrypted data layers with immutable audit trails.",
  },
  {
    id: "roadmap",
    title: "5. Strategic Roadmap",
    content:
      "Phase 1 focuses on utility and adoption, Phase 2 on hospital integration, and Phase 3 on intelligence-assisted patient communication and coaching workflows.",
  },
];

export default function Documentation() {
  return (
    <div className="pt-28 pb-20 relative overflow-hidden">
      <div className="absolute right-[-6rem] top-14 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(66,122,185,0.22),_transparent_70%)] blur-2xl pointer-events-none" />
      <section className="py-14">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <p className="text-xs tracking-[0.16em] uppercase text-[#0e7a6f] font-semibold mb-3">Documentation</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 tracking-tight">
              Product whitepaper and technical overview.
            </h1>
            <p className="text-xl text-slate-700 max-w-3xl leading-relaxed">
              Access the master plan, architecture narrative, and phased execution strategy for the NSense platform.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/nnsense.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#111827] text-white text-sm font-semibold hover:bg-black transition-colors"
              >
                Download Full PDF
              </a>
              <a href="#executive-summary" className="text-sm font-medium text-slate-700 hover:text-[#0e7a6f]">
                Jump to summary
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-10">
            <aside className="lg:w-72 shrink-0">
              <div className="sticky top-32 rounded-2xl glass-card p-5">
                <h3 className="font-semibold text-slate-900 mb-4 uppercase text-xs tracking-wider">Contents</h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`} className="hover:text-[#0e7a6f] block">
                        {section.title.replace(/^\d+\.\s/, "")}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <article className="flex-1 space-y-6">
              {sections.map((section) => (
                <div key={section.id} id={section.id} className="rounded-2xl glass-card-soft p-6 card-lift">
                  <h2 className="text-2xl font-semibold text-slate-900 mb-3">{section.title}</h2>
                  <p className="text-slate-700 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
