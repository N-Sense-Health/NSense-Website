import ConsultationDemo from "../components/ConsultationDemo";
import { Workflow } from "./Home";

export default function Platform() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal" /> V1 workflow preview</p>
            <h1>Walk through <em>a visit.</em></h1>
            <p className="hero-description">Try consent, read a speaker-labeled transcript, edit the clinical draft, and approve and deliver a fictional prescription. The walkthrough runs in your browser with sample data.</p>
          </div>
          <ConsultationDemo />
        </div>
      </section>
      <Workflow />
    </>
  );
}
