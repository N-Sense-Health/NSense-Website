import ConsultationDemo from "../components/ConsultationDemo";
import { Workflow } from "./Home";
import ClinicDay from "../components/ClinicDay";

export default function Platform() {
  return (
    <>
      <section className="hero" id="sample-visit">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal" /> V1 workflow preview</p>
            <h1>Walk through <em>a visit.</em></h1>
            <p className="hero-description">Explore the planned consultation flow: consent, a speaker-labeled transcript, clinical drafting, doctor approval, and patient delivery. Then try the sample schedule and daily queue, linked to existing patient profiles. Everything here runs with fictional browser data.</p>
          </div>
          <ConsultationDemo />
        </div>
      </section>
      <ClinicDay />
      <Workflow />
    </>
  );
}
