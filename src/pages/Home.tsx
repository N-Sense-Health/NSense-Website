import { Link } from "react-router-dom";
import { AudioLines, ClipboardCheck, LockKeyhole, MessageSquareText, UserRound, ChevronDown, ArrowUpRight, ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import ConsultationDemo from "../components/ConsultationDemo";

const visitViews = [
  {
    label: "In the room",
    context: "Sample consultation · Transcript",
    title: "Follow-up visit",
    lines: [
      ["00:04 · Doctor", "What would you like to discuss today?"],
      ["00:08 · Patient", "I’m here to review how things have been since my last visit."],
      ["00:15 · Doctor", "Let’s go over that together and confirm your follow-up plan."],
    ],
  },
  {
    label: "At the desk",
    context: "Sample consultation · Clinical draft",
    title: "Ready for doctor review",
    lines: [
      ["Reason for visit", "Follow-up to review progress since the previous appointment."],
      ["Plan", "Discuss how things have changed and confirm the follow-up plan."],
      ["Review status", "The doctor checks the draft against the conversation and can edit it."],
    ],
  },
  {
    label: "With the patient",
    context: "Sample consultation · Patient account",
    title: "What Alex receives",
    lines: [
      ["Prescriptions", "Follow-up visit"],
      ["Status", "Reviewed and released by the doctor."],
      ["Patient view", "The account shows the approved prescription after release."],
      ["WhatsApp reminders", "Planned medicine and follow-up visit reminders, with the patient’s opt-in."],
    ],
  },
];

function VisitPreview() {
  const [selected, setSelected] = useState(0);
  const view = visitViews[selected];

  return (
    <section className="visit-preview" aria-label="Explore a sample visit">
      <div className="visit-switcher" role="group" aria-label="Perspective">
        {visitViews.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index} aria-controls="visit-preview-content" onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
      <div id="visit-preview-content" className="visit-preview-content" aria-live="polite">
        <div className="stage-enter" key={view.label}>
          <p className="eyebrow">{view.context}</p>
          <h2>{view.title}</h2>
          <dl>
            {view.lines.map(([label, line]) => <div key={label}><dt>{label}</dt><dd>{line}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

const workflow = [
  { title: "Record with consent", description: "Confirm the patient’s consent before starting the visit recording.", icon: AudioLines },
  { title: "Separate the speakers", description: "Follow the conversation in a transcript that labels the doctor and patient.", icon: MessageSquareText },
  { title: "Prepare a clinical draft", description: "AI organizes the conversation into a note the doctor can review and edit.", icon: ClipboardCheck },
  { title: "Approve the prescription", description: "The doctor reviews and explicitly approves the prescription before release.", icon: LockKeyhole },
  { title: "Deliver to the patient", description: "The patient receives the approved prescription in their own account.", icon: UserRound },
  { title: "Remind on WhatsApp", description: "Planned reminders help patients keep track of medicines and follow-up visits. Patients opt in to reminders based on the doctor-approved plan.", icon: MessageSquareText },
];

export function Workflow() {
  return (
    <section className="workflow-section wrap" aria-labelledby="workflow-heading">
      <div>
        <p className="eyebrow">The consultation workflow</p>
        <h2 id="workflow-heading">From consent<br />to patient access.</h2>
        <p className="section-intro">The V1 workflow follows an outpatient visit from the first conversation through prescription delivery, with WhatsApp reminders planned for medicines and follow-up visits.</p>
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
      <section className="cover wrap" aria-labelledby="cover-heading">
        <div className="cover-copy">
          <p className="eyebrow">For outpatient clinics</p>
          <h1 id="cover-heading">The visit<br />comes <em>first.</em></h1>
          <p className="section-intro">NSENSE is building a workspace for Indian outpatient clinics. Record with consent, review the clinical draft, and send the doctor-approved prescription to the patient’s account.</p>
          <div className="actions">
            <a className="button button-dark" href="#sample-visit">Walk through a visit <ArrowDown size={17} aria-hidden="true" /></a>
            <Link className="text-link" to="/contact">Talk to us</Link>
          </div>
        </div>
        <VisitPreview />
      </section>
      <section className="sample-section" id="sample-visit" tabIndex={-1} aria-labelledby="sample-heading">
        <div className="wrap sample-grid">
          <div className="sample-copy">
            <p className="eyebrow">Interactive product preview</p>
            <h2 id="sample-heading">A follow-up, from start to finish.</h2>
            <p>Alex Morgan is back for a follow-up. Take the doctor’s seat. Ask for recording consent, check who said what, edit the draft, and see what Alex receives after you release the sample prescription.</p>
            <p className="sample-disclosure">Fictional data. Your microphone stays off.</p>
          </div>
          <ConsultationDemo />
        </div>
      </section>
      <Workflow />
      <ClinicBrief />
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
            <p>A planned fine-tuning experiment asks whether a model can turn a case description into a useful nursing care plan draft. Before clinical use, reviewers would need to check what the model omitted, what it added, and whether each proposed intervention follows from the case.</p>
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

const designQuestions = [
  ["A patient declines recording", "What happens to the appointment?", "The appointment continues. Recording depends on consent, so the doctor can carry on with the clinic’s usual documentation process.", "Consent is a choice the patient makes at the visit."],
  ["The transcript mixes up speakers", "Who actually said that?", "A statement attributed to the doctor can mean something entirely different when it came from the patient. In the proposed workflow, the doctor checks the conversation and corrects the draft before approving any prescription.", "Speaker labels help navigation. Clinical interpretation still belongs to the doctor."],
  ["Connectivity drops mid-visit", "What needs to survive an interruption?", "The V1 architecture calls for a local capture buffer and an upload queue. A clinic evaluation would need to test recovery after disconnects, including whether a retry duplicates or loses part of a visit.", "Reliable recovery is a design goal to verify during evaluation."],
  ["A patient opens their account", "Which version do they see?", "A working draft may contain shorthand, unresolved questions, or wording the doctor wants to change. The patient-facing handoff starts only after the doctor approves and releases the prescription.", "A draft and a released prescription have different audiences."],
];

function ClinicBrief() {
  const [index, setIndex] = useState(0);
  const [, question, answer, takeaway] = designQuestions[index];
  return (
    <section className="brief-section" aria-labelledby="brief-title">
      <div className="wrap">
        <p className="eyebrow">Inside the clinic</p>
        <h2 id="brief-title">When a visit takes a turn.</h2>
        <p className="section-intro">Explore four situations that shape how we’re designing NSENSE for outpatient care.</p>
        <div className="brief-layout">
          <div className="brief-options" role="group" aria-label="Choose a clinic situation">
            {designQuestions.map(([label], i) => <button type="button" key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>{label}<ArrowUpRight aria-hidden="true" size={18}/></button>)}
          </div>
          <article className="brief-answer" aria-live="polite">
            <div key={question} className="stage-enter"><h3>{question}</h3><p>{answer}</p><aside>{takeaway}</aside></div>
          </article>
        </div>
      </div>
    </section>
  );
}
