import { Link } from "react-router-dom";

const pages = {
  security: {
    label: "Privacy & consent",
    title: "Consent comes first.",
    intro: "The proposed consultation workflow begins with the patient’s permission and gives the doctor control over what reaches the patient account.",
    sections: [
      ["Before recording", "Confirm consent for the consultation before capture starts. If the patient declines, continue the visit without recording."],
      ["During clinical review", "The V1 design keeps audio, transcripts, and AI drafts within authorized clinical workflows. The doctor reviews the draft before approving a prescription."],
      ["After approval", "The patient account receives the approved prescription. Raw audio, transcripts, and working drafts stay on the clinical side."],
      ["WhatsApp reminders", "Patients will be able to opt in to planned WhatsApp reminders for medicines and follow-up visits, based on the doctor-approved plan."],
    ],
  },
  technology: {
    label: "Technology",
    title: "How the visit becomes a record.",
    intro: "The planned V1 architecture connects consented audio capture, speech processing, clinical review, and patient access.",
    sections: [
      ["Capture and transcription", "A recording client captures audio after consent. Speech recognition turns the audio into text, and speaker diarization groups the conversation by speaker."],
      ["Clinical workspace", "A drafting service organizes the transcript. The doctor can verify the transcript and edit the draft before making a prescribing decision."],
      ["Account delivery", "The planned release step links the approved prescription to the correct patient account and records the approval and release events."],
      ["Patient reminders", "Planned WhatsApp reminders will use the medicine schedule and follow-up visit details approved by the doctor, with the patient’s opt-in."],
    ],
  },
  documentation: {
    label: "Documentation",
    title: "Run a sample consultation.",
    intro: "Use the sample visit to explore the proposed V1 workflow with fictional data.",
    sections: [
      ["Start the visit", "Confirm sample consent, start the simulated recording, then end it to reveal the doctor and patient transcript."],
      ["Review the output", "Open the prewritten clinical draft and make edits before approving the prescription placeholder."],
      ["Check delivery", "Release the approved placeholder to the sample account. Use Start over to clear the interaction and run it again."],
    ],
  },
  research: {
    label: "Research · Planned experiment",
    title: "Nursing care plan generation.",
    intro: "NSENSE plans to explore whether a fine-tuned model can generate structured nursing care plan drafts for review.",
    sections: [
      ["What we want to learn", "Can a model organize a case into nursing priorities, goals, interventions, and review criteria while staying grounded in the input?"],
      ["How we would evaluate drafts", "Compare drafts with expert-reviewed examples for factual consistency, omissions, and usefulness. Review errors with nursing experts before considering clinical use."],
      ["Status", "The module is experimental and planned. It has no clinical validation or deployment and sits outside the V1 consultation workflow."],
    ],
  },
  about: {
    label: "About NSENSE",
    title: "Built around the visit.",
    intro: "NSENSE is building tools that help doctors stay with the patient during the conversation and give patients a clear place to find approved prescriptions afterward.",
    sections: [["Our V1 focus", "Consented recording, a speaker-labeled transcript, a reviewable clinical draft, patient access to doctor-approved prescriptions, and planned WhatsApp reminders for medicines and follow-up visits."]],
  },
  compliance: {
    label: "Compliance center",
    title: "Clinical deployment inquiries.",
    intro: "Discuss your institution’s privacy, security, and clinical governance requirements with NSENSE before any deployment.",
    sections: [["Institutional review", "Contact NSENSE for questions about consent, data handling, access, and the documentation your review team needs."]],
  },
} as const;

export default function ProductInfo({ page }: { page: keyof typeof pages }) {
  const content = pages[page];
  return (
    <article className="info-page wrap">
      <p className="eyebrow">{content.label}</p>
      <h1>{content.title}</h1>
      <p className="section-intro">{content.intro}</p>
      <div className="info-grid">
        {content.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      </div>
      <Link to={page === "compliance" ? "/contact" : "/platform"} className="button button-dark">{page === "compliance" ? "Contact NSENSE" : "Try the sample consultation"}</Link>
    </article>
  );
}

export function Contact() {
  return (
    <article className="info-page wrap">
      <p className="eyebrow">Contact</p>
      <h1>Talk to NSENSE.</h1>
      <p className="section-intro">Email us for general, clinic, partnership, privacy, or security inquiries. Keep patient details out of your email.</p>
      <p className="mt-6"><a className="text-link" href="mailto:contact@nsense.co.in">contact@nsense.co.in</a></p>
    </article>
  );
}
