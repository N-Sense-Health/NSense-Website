import { Link } from "react-router-dom";
import { AudioLines, ClipboardCheck, LockKeyhole, MessageSquareText, UserRound } from "lucide-react";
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
      <Workflow />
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
    </>
  );
}
