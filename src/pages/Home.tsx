import { Link } from "react-router-dom";
import { AudioLines, ClipboardCheck, LockKeyhole, MessageSquareText, UserRound, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import ConsultationDemo from "../components/ConsultationDemo";

const workflow = [
  { title: "Record with consent", description: "Confirm the patient’s consent before starting the visit recording.", icon: AudioLines },
  { title: "Separate the speakers", description: "Follow the conversation in a transcript that labels the doctor and patient.", icon: MessageSquareText },
  { title: "Prepare a clinical draft", description: "AI organizes the conversation into a note the doctor can review and edit.", icon: ClipboardCheck },
  { title: "Approve the prescription", description: "The doctor reviews and explicitly approves the prescription before release.", icon: LockKeyhole },
  { title: "Deliver to the patient", description: "The patient receives the approved prescription in their own account.", icon: UserRound },
];

export function Workflow() {
  return (
    <section className="workflow-section wrap" aria-labelledby="workflow-heading">
      <div>
        <p className="eyebrow">The consultation workflow</p>
        <h2 id="workflow-heading">From consent<br />to patient access.</h2>
        <p className="section-intro">The V1 workflow follows an outpatient visit from the first conversation through prescription delivery.</p>
      </div>
      <ol className="workflow-list">
        {workflow.map(({ title, description, icon: Icon }) => (
          <li key={title}><Icon aria-hidden="true" size={22} /><div><h3>{title}</h3><p>{description}</p></div></li>
        ))}
      </ol>
    </section>
  );
}

export default function Home() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal" /> Doctor–patient consultations</p>
            <h1>Stay with the <em>conversation.</em></h1>
            <p className="hero-description">NSENSE is building a consultation workspace that turns consented conversations into clinical drafts and brings doctor-approved prescriptions back to patients.</p>
            <div className="actions">
              <Link className="button button-primary" to="/platform">Try the sample consultation</Link>
              <Link className="text-link" to="/security">How consent works</Link>
            </div>
          </div>
          <ConsultationDemo />
        </div>
      </section>
      <section className="wrap clinic-section" aria-labelledby="clinic-heading">
        <p className="eyebrow">Built for outpatient care</p>
        <h2 id="clinic-heading">One visit. Two responsibilities.</h2>
        <p className="section-intro">Doctors need to verify the record. Patients need a clear place to find what was prescribed. NSENSE is designed around that handoff, informed by the pace and language of consultations in Indian clinics.</p>
        <div className="clinic-grid">
          <article>
            <ClipboardCheck aria-hidden="true" />
            <h3>For the doctor</h3>
            <p>Give the patient your attention during the visit. Afterward, read the conversation by speaker, correct the draft, and decide whether a prescription is ready to release.</p>
          </article>
          <article>
            <UserRound aria-hidden="true" />
            <h3>For the patient</h3>
            <p>Decide whether the visit can be recorded. After the consultation, find the approved prescription in your own account without sorting through the working notes.</p>
          </article>
        </div>
      </section>
      <Workflow />
      <motion.section
        className="trust-section"
        aria-labelledby="trust-heading"
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0 : 0.4 }}
      >
        <div className="wrap trust-inner">
          <div>
            <p className="eyebrow">Consent and clinical control</p>
            <h2 id="trust-heading">What stays with the clinic?</h2>
            <p>Explore the boundaries of the proposed V1 workflow.</p>
            <Link className="text-link" to="/technology">See how the system is designed <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="trust-questions">
            {[
              ["What if a patient declines recording?", "The visit can continue without recording. The V1 capture flow starts only after the patient gives permission."],
              ["How does the doctor check the AI draft?", "The planned workspace presents the transcript with speaker labels alongside an editable draft, so the doctor can trace wording back to the consultation and correct it."],
              ["What becomes visible to the patient?", "The planned patient account shows the prescription after the doctor explicitly approves and releases it. Audio, speaker transcripts, and the working draft stay in the clinical workflow."],
              ["How is the visit handed off between services?", "The V1 design separates capture, speech processing, and clinical review. Approval and release are distinct events, so the patient account only receives the released prescription."],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </motion.section>
      <section className="research-band">
        <div className="wrap research-inner">
          <div>
            <p className="eyebrow">Research · Planned</p>
            <h2>Nursing care plan generation</h2>
            <p>A separate experiment to explore fine-tuning for structured nursing care plan drafts.</p>
          </div>
          <Link className="button button-dark" to="/research">Explore the research</Link>
        </div>
      </section>
      <section className="wrap clinic-section closing-section">
        <div><p className="eyebrow">For clinics and partners</p><h2>How would this fit your clinic?</h2><p className="section-intro">Tell us how you document visits and share prescriptions today, or ask about consent and institutional review.</p></div>
        <Link className="button button-dark" to="/contact">Contact NSENSE</Link>
      </section>
    </>
  );
}
