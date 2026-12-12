import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import PatientExperience from "../components/PatientExperience";
const questions = [
  [
    "Can I use NSENSE today?",
    "The patient experience is in development. You can explore the fictional sample here and contact us about availability. Access, pricing, and rollout details will be shared when confirmed.",
  ],
  [
    "What will I receive after my visit?",
    "The planned patient account receives the prescription only after the doctor explicitly approves and releases it. The account is also intended to provide access to your available visit records.",
  ],
  [
    "Do I have to agree to recording?",
    "No. Recording starts only with your consent. If you decline, the visit can continue without recording.",
  ],
  [
    "Will WhatsApp reminders be automatic?",
    "No. The planned medicine and follow-up reminders require your opt-in. They are based on the doctor-approved plan and visit details shared by the clinic. The switches above change only a fictional preview and send no messages.",
  ],
  [
    "Can I read the AI draft or ask it for treatment?",
    "The patient account is designed around what the doctor has approved and released. Raw audio, speaker transcripts, and working AI drafts stay in the clinical workflow. The sample does not provide diagnosis, medication, or treatment advice.",
  ],
  [
    "How can I find out about getting started?",
    "Use the patient inquiry link to reach our team about availability and access. We’ll share confirmed next steps as the patient experience develops. Keep personal medical details out of your email.",
  ],
];
export default function Patients() {
  return (
    <>
      <PatientExperience full />
      <section className="patient-faq wrap" aria-labelledby="patient-questions">
        <div>
          <p className="eyebrow">A few things to know</p>
          <h2 id="patient-questions">
            For the person
            <br />
            behind the patient.
          </h2>
          <p>Clear choices at the visit. A clear handoff afterward.</p>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="patient-route-close wrap">
        <p>Please keep personal medical details out of email inquiries.</p>
        <Link to="/platform" className="text-link">
          Providing care? Explore NSENSE for clinics.
        </Link>
      </section>
    </>
  );
}
