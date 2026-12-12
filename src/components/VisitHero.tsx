import { usePublicMotion } from "../context/PublicMotion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import BrandCurrent from "./BrandCurrent";

export default function VisitHero() {
  const target = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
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
            <span /> NSENSE / Doctor–patient consultations
          </p>
          <h1 id="visit-hero-title">
            <span>Your next</span>
            <span>patient.</span>
            <span className="vh-outline">Your full</span>
            <span className="vh-last">
              attention<span className="vh-period">.</span>
            </span>
          </h1>
          <p className="vh-description">
            A platform in development for the whole visit. From the day’s
            appointments to a conversation, a doctor-approved plan, and the
            patient’s next step.
          </p>
          <div className="actions">
            <a className="button button-primary" href="#clinic-day">
              Explore a clinic day <ArrowDown size={16} />
            </a>
            <Link className="vh-contact" to="/contact">
              Talk to us <ArrowUpRight size={16} />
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
        <span>Built around the conversation.</span>
        <span>Appointments are optional. Recording needs consent.</span>
        <a href="#product-scope">
          Explore the planned scope <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}
