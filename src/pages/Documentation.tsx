import { motion } from "motion/react";

export default function Documentation() {
  return (
    <div className="pt-24 pb-20 bg-white">
      <section className="bg-slate-50 py-20 border-b border-slate-200">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-200 border border-slate-300 text-slate-700 text-xs font-semibold tracking-wide uppercase mb-6">
              Whitepaper
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 tracking-tight">
              Master Plan & Technical Specification
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
              A comprehensive overview of the NSense vision, technical roadmap, and execution strategy.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/nnsense.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded bg-teal-700 text-white text-sm font-medium shadow-sm hover:bg-teal-800 transition-colors"
              >
                Download Full PDF
              </a>
              <a
                href="#executive-summary"
                className="text-sm font-medium text-slate-600 hover:text-teal-700"
              >
                Jump to Executive Summary
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar Table of Contents */}
            <div className="lg:w-64 shrink-0">
              <div className="sticky top-32">
                <h3 className="font-semibold text-slate-900 mb-4 uppercase text-xs tracking-wider">Contents</h3>
                <ul className="space-y-3 text-sm text-slate-600 border-l border-slate-200 pl-4">
                  <li><a href="#executive-summary" className="hover:text-teal-700 block">Executive Summary</a></li>
                  <li><a href="#platform-philosophy" className="hover:text-teal-700 block">Platform Philosophy</a></li>
                  <li><a href="#deployment-flexibility" className="hover:text-teal-700 block">Deployment Flexibility</a></li>
                  <li><a href="#problem-statement" className="hover:text-teal-700 block">Problem Statement</a></li>
                  <li><a href="#solution-architecture" className="hover:text-teal-700 block">Solution Architecture</a></li>
                  <li><a href="#roadmap" className="hover:text-teal-700 block">Strategic Roadmap</a></li>
                  <li><a href="#market-opportunity" className="hover:text-teal-700 block">Market Opportunity</a></li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 max-w-3xl prose prose-slate prose-lg">
              
              <div id="executive-summary" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">1. Executive Summary</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  NSense is a unified AI-powered clinical assistant platform designed specifically for the Indian healthcare ecosystem. It integrates practical clinical automation with a long-term roadmap toward emotionally intelligent patient interactions.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  The platform serves two primary deployment contextscloud-connected clinics and fully offline hospital wardswhile maintaining a consistent core architecture and user experience across both.
                </p>
                <p className="text-slate-600 leading-relaxed mt-4">
                  NSense delivers immediate value through AI-powered scribing, digital prescriptions, and patient engagement tools, while architecturally preparing for advanced emotional intelligence capabilities through phased, research-backed development.
                </p>
              </div>

              <div id="platform-philosophy" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">2. Platform Philosophy &amp; Design Principles</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  The platform is guided by a set of design principles grounded in the realities of Indian healthcare:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-600">
                  <li><strong>Doctor-First Adoption:</strong> Deliver immediate, measurable value to clinicians through time savings and error reduction before requiring participation in advanced features.</li>
                  <li><strong>Privacy by Architecture:</strong> Treat data localization and offline capability as foundational, enabling fully offline operation in sensitive environments with strict data isolation.</li>
                  <li><strong>Consent as Infrastructure:</strong> Make explicit, revocable consent and complete audit trails a core part of every data transaction.</li>
                  <li><strong>Cultural Grounding:</strong> Design interactionsfrom language to hierarchyfor the Indian healthcare context rather than importing western UX patterns.</li>
                  <li><strong>Utility First, Empathy Later:</strong> Build emotional intelligence as a learned layer only after establishing trust and collecting culturally relevant data through controlled scenarios.</li>
                </ul>
              </div>

              <div id="deployment-flexibility" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">2.2 Deployment Flexibility</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  NSense supports two primary deployment modes with identical core functionality, tuned for different operational realities:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-600">
                  <li><strong>Cloud Mode (Clinics):</strong> Tablets or laptops connect to a secure, multi-tenant cloud backend with strict data isolation, ideal for small to mid-sized clinics.</li>
                  <li><strong>Edge Mode (Hospital Wards):</strong> Per-bed Raspberry Pi-based hardware units operate fully offline; all data stays on-device and is encrypted and wiped at discharge for maximum privacy.</li>
                </ul>
              </div>

              <div id="problem-statement" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">2. The Problem</h2>
                <ul className="list-disc pl-6 space-y-2 text-slate-600">
                  <li><strong>Doctor Burnout:</strong> Indian doctors see 50-100 patients a day. Documentation is often skipped or done poorly due to time constraints.</li>
                  <li><strong>Data Fragmentation:</strong> Patient history is lost in paper files or siloed in incompatible hospital systems.</li>
                  <li><strong>Lack of Empathy:</strong> Overburdened staff cannot provide the emotional support patients need for better outcomes.</li>
                  <li><strong>Connectivity Issues:</strong> Western AI solutions require always-on high-speed internet, which is not guaranteed in Tier-2/3 cities.</li>
                </ul>
              </div>

              <div id="solution-architecture" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">3. Solution Architecture</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  NSense is implemented as a modular, service-oriented system with a shared data and security model. We employ a hybrid edge-cloud architecture where core AI inference (Whisper.cpp + Llama-3-8B-Quantized) runs locally on the edge device.
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  At a high level, the platform can be viewed as five interconnected layers:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6">
                  <li><strong>Presentation Layer:</strong> Doctor web/tablet app, patient mobile app, and bedside touch interface.</li>
                  <li><strong>API Gateway &amp; Sync Layer:</strong> Cloud sync services paired with offline-first local storage.</li>
                  <li><strong>Core Services Layer:</strong> Clinical engine, patient CRM, consent manager, and verification services.</li>
                  <li><strong>AI Processing Layer:</strong> Speech-to-text, clinical summarization, prescription parsing, and (in later phases) emotion models.</li>
                  <li><strong>Data Layer:</strong> Local SQLite/FAISS paired with encrypted cloud storage and immutable audit logs.</li>
                </ul>
                <div className="bg-slate-50 p-6 rounded border border-slate-200 font-mono text-sm text-slate-700 mb-6">
                  <strong>Tech Stack:</strong><br/>
                  - Frontend: React, Tailwind, Framer Motion<br/>
                  - Backend: Node.js, Python (FastAPI for AI)<br/>
                  - Edge: Raspberry Pi 5 / NVIDIA Jetson Nano<br/>
                  - Database: SQLite (Local) + PostgreSQL (Cloud)<br/>
                  - AI Models: Whisper (ASR), Llama 3 (NLP), BioBERT (NER)
                </div>
              </div>

              <div id="roadmap" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">4. Strategic Roadmap</h2>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-slate-900">Phase 1: Utility (Months 1-18)</h4>
                    <p className="text-slate-600">Focus on the "AI Scribe". Get into clinics. Save doctors time. Build the data moat.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Phase 2: Integration (Months 19-30)</h4>
                    <p className="text-slate-600">Deploy hardware to hospital wards. Integrate with nurse stations. Offline-first edge mode.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Phase 3: Empathy (Months 31+)</h4>
                    <p className="text-slate-600">Deploy emotion recognition models. Enable empathetic AI responses for patient support.</p>
                  </div>
                </div>
              </div>

              <div id="market-opportunity" className="mb-16">
                <h2 className="text-3xl font-semibold text-slate-900 mb-6">5. Market Opportunity</h2>
                <p className="text-slate-600 leading-relaxed">
                  India has over 1.3 million registered doctors and 70,000 hospitals. The digital health market is projected to reach $37B by 2030. NSense is positioned to be the operating system for this transformation.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
