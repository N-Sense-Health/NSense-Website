import { usePublicMotion } from "../context/PublicMotion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import BrandCurrent from "./BrandCurrent";

export default function VisitHero() {
  const target = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [audience, setAudience] = useState<"patients" | "clinics">("patients");
  const patient = audience === "patients";
  const reduced = usePublicMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });
  const markY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -7]);
  return (
    <section
      className="visit-hero"
      ref={target}
      aria-labelledby="visit-hero-title"
      data-paused={paused || !!reduced}
    >
      <div className="vh-grid wrap">
        <div className="vh-copy">
          <p className="eyebrow">
            <span /> NSENSE / For patients and clinics
          </p>
          <div
            className="audience-switch"
            role="group"
            aria-label="Choose your NSENSE perspective"
          >
            <button
              type="button"
              aria-pressed={patient}
              onClick={() => setAudience("patients")}
            >
              For patients
            </button>
            <button
              type="button"
              aria-pressed={!patient}
              onClick={() => setAudience("clinics")}
            >
              For clinics
            </button>
          </div>
          <h1 id="visit-hero-title" key={audience}>
            <span>{patient ? "Your visit." : "Your next"}</span>
            <span>{patient ? "Your plan." : "patient."}</span>
            <span className="vh-outline">Your {patient ? "next" : "full"}</span>
            <span className="vh-last">
              {patient ? "step" : "attention"}
              <span className="vh-period">.</span>
            </span>
          </h1>
          <p className="vh-description">
            {patient
              ? "Care doesn’t end at the clinic door. NSENSE is building a place for your doctor-approved prescription, visit records, and optional WhatsApp reminders."
              : "A platform in development for the whole visit. From the day’s appointments to a conversation, a doctor-approved plan, and the patient’s next step."}
          </p>
          <div className="actions">
            <a
              className="button button-primary"
              href={patient ? "#for-patients" : "#clinic-day"}
            >
              {patient ? "Explore your side of care" : "Explore a clinic day"}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <Link
              className="vh-contact"
              to={patient ? "/patients" : "/contact"}
            >
              {patient ? "For patients" : "Talk to us"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <motion.div className="vh-art" style={{ y: markY, rotate }}>
          <div className="vh-orbit orbit-one" aria-hidden="true" />
          <div className="vh-orbit orbit-two" aria-hidden="true" />
          <BrandCurrent paused={paused} />
          <span className="vh-coordinate coordinate-a">01 / PREPARE</span>
          <span className="vh-coordinate coordinate-b">02 / CONSULT</span>
          <span className="vh-coordinate coordinate-c">
            03 / FOLLOW THROUGH
          </span>
          <div className="vh-art-foot">
            <span>
              A connected visit.
              <br />A consistent point of care.
            </span>
            {!reduced && (
              <button
                onClick={() => setPaused((value) => !value)}
                aria-label={
                  paused ? "Play brand animation" : "Pause brand animation"
                }
              >
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            )}
          </div>
        </motion.div>
      </div>
      <div className="vh-baseline wrap">
        <span>For the people on both sides of the visit.</span>
        <span>Appointments are optional. Recording needs consent.</span>
        <a href="#product-scope">
          Explore the planned scope <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}
